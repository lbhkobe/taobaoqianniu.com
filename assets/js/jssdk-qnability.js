


(function (debug, test) {
    var Util = {
        isFunction: function (fn) {
            return typeof fn === 'function';
        },
        removeElement: function(list, index) {
            return list.slice(0, index).concat(list.slice(index + 1, list.length));
        },
       
        extend: function(obj) {
            if (arguments.length < 2 || !obj) return obj;
            var sources = [].slice.call(arguments, 1);
            for (var i = 0; i < sources.length; i++) {
                var source = sources[i];
                for (var key in source) {
                    if (!source.hasOwnProperty(key)) continue;
                    obj[key] = source[key];
                }
            }
            return obj;
        }
    };

    window.QNAbilityCenterUtil = Util;
})(false, false);





(function (test) {
    var waitingTasks = {};
    var timers={}
    test && (window.QNAbilityCenterWaitingTasks = waitingTasks);

    var TaskHalper =  {
        clearTask: function (sid) {
            delete waitingTasks[sid];
            if(timers[sid] != null)
            {
                clearTimeout(timers[sid]);
            }
        },
        bindCallback: function (name, callback, task) {
            task['on' + name.substring(0, 1).toUpperCase() + name.substring(1)] = function (rsp, raw) {
                if (QNAbilityCenterUtil.isFunction(callback)) {
                    callback(rsp, task.cmd, task.param, raw);
                }
                if(name=="finish")
                {
                    TaskHalper.clearTask(task.id);
                }
                
            };

            return task;
        }
    };

    var workBenchProxy = {
        invoke: function (task) {
            switch (task.SDKGroup) {
                case 'ability':
                    abilitycenter.ability.invoke(task.id,  task.cmd || '', JSON.stringify(task.param));
                    break;
                default:
                    abilitycenter.ability.invoke(task.id, task.cmd || '', JSON.stringify(task.param));

            }
        }
       };

 
	function Task(SDKGroup, config) {
        this.id = abilitycenter.createSequenceId();
        this.SDKGroup = SDKGroup;
        this.cmd = config.cmd || '';
        this.param = config.param || {};
        this.bindCallback = TaskHalper.bindCallback;
    }

    Task.prototype = {
        clearTask: function (sid) {
            waitingTasks[sid] = null;
            if(timers[sid] != null)
            {
                clearTimeout(timers[sid]);
            }
        },
        bindCallback: TaskHalper.bindCallback,
        success: function (callback) {
            this.bindCallback('success', callback, this);
            return this;
        },
        error: function (callback) {
            this.bindCallback('error', callback, this);
            return this;
        },
        data: function (callback) {
            this.bindCallback('data', callback, this);
            return this;
        },
        finish: function (callback) {
            this.bindCallback('finish', callback, this);
            return this;
        },
        timeout: function (callback, time) {
            if (time) {
                this.bindCallback('timeout', callback, this);
                var timer = setTimeout(this.onTimeout,time);
                timers[this.id] = timer;
            }
            return this;
        },
        run: function () {
            workBenchProxy.invoke(this);
        }
       
    }

    function ApplicationTask(SDKGroup, config) {
        Task.apply(this, arguments);
    }

    ApplicationTask.prototype = Task.prototype;

    var TaskFactory = {
        getTask: function (SDKGroup, config) {
            var newTask = null;
            switch (SDKGroup) {
                case 'abilitycenter':
                    newTask = new ApplicationTask(SDKGroup,config);
                    break;
                default:
                    newTask = new Task(SDKGroup,config);
                    break;
            }
            waitingTasks[newTask.id] = newTask;
            return newTask;
        }
    };
	
	

    
    function onNotify(sid, success, rawRsp) {
        var task = waitingTasks[sid];
        if (typeof task !== 'undefined') {
            var rsp;
            try {
                rsp = JSON.parse(rawRsp);
            } catch(ex) {
                rsp = rawRsp;
            }
            task[success === 0 ? 'onSuccess' : 'onError'](rsp, rawRsp);
        }
    }

    function onAbilityNewNotify(sid, type, rawRsp) {
        var task = waitingTasks[sid];
        if (typeof task !== 'undefined') {
            var rsp;
            try {
                rsp = JSON.parse(rawRsp);
            } catch(ex) {
                rsp = rawRsp;
            }
            if(type === 0){
                task["onData"](rsp, rawRsp);
            }
            if(type === 1){
                task["onFinish"](rsp, rawRsp);
            }
           
        }
    }

    window.QNAbilityCenterTaskFactory = TaskFactory;
    window.onAbilityInvokeNotify = onNotify;
    window.onAbilityNewInvokeNotify = onAbilityNewNotify;
    if(test) {
        window.AbilityCenterTaskHalper = TaskHalper
        window.AbilityCenterTask = Task;
    }
})(false);






(function (test) {
    function invokeHelper(SDKGroup, config) {
        var task = QNAbilityCenterTaskFactory.getTask(SDKGroup, config)
            .success(config.success)
            .error(config.error)
            .data(config.data)
            .finish(config.finish)
            .timeout(config.timeout, config.limitTime);
        return task.run();
    }
   

   
    var eventChains = {},
        regConfigs = {},
        unregConfigs = {};

    if (test) {
        window.QNAbilityCentertest = {
            eventChains: eventChains,
            regConfigs: regConfigs,
            unregConfigs: unregConfigs
        };
    }

    var QNAbilityCenter = {
        page: {
            
            isMain: 1,
            
            needUac: false,
           
            needTopUac: false
        },
        invokeHelper: invokeHelper,
        ability: {
            invoke: function (config) {
                invokeHelper('ability', config);
            }
        },

        isSupportAbility: function () {
            if (window.abilitycenter) {
                return true;
            }
            return false;
        },

        isSupportAbilityApi: function (config) {
            if (window.abilitycenter) {
                config.param = {apiName:config.cmd};
                config.cmd = 'isSupportApi';  
                invokeHelper('ability', config);
            }
            else{
                config.error("no support jsbridge");
            }
    
        },

       
        event: {
            regEvent: function(config) {
                var eventId = config.eventId || '',
                    eventHolder = eventChains[eventId];

                if(!eventHolder) {
                    eventHolder = {
                        prepared: false,
                        callbackList: []
                    }
                    eventChains[eventId] = eventHolder;
                }
                eventHolder.callbackList.push(config.notify);
                if (!eventHolder.prepared) {
                    regConfigs[eventId] = regConfigs[eventId] || [];
                    regConfigs[eventId].push(config);
                    params = {eventName: eventId,instanceId:abilitycenter.createSequenceId()};
                    config.cmd ="regEvent";
                    config.param = params;
                    QNAbilityCenter.ability.invoke(config);
                   
                } else  if (QNAbilityCenterUtil.isFunction(config.success)) {
                    config.success(eventId);
                }
            },
            regAccsEvent: function(config) {
                var eventId = config.eventId || '',
                    eventHolder = eventChains[eventId];

                if(!eventHolder) {
                    eventHolder = {
                        prepared: false,
                        callbackList: []
                    }
                    eventChains[eventId] = eventHolder;
                }
                eventHolder.callbackList.push(config.notify);
                if (!eventHolder.prepared) {
                    regConfigs[eventId] = regConfigs[eventId] || [];
                    regConfigs[eventId].push(config);
                    params = {downCmdType: Number(eventId)};
                    config.cmd ="regAccsEvent";
                    config.param = params;
                    QNAbilityCenter.ability.invoke(config);
                   
                } else  if (QNAbilityCenterUtil.isFunction(config.success)) {
                    config.success(eventId);
                }
            },
            unregEvent: function(config) {
                var eventId = config.eventId || '',
                    eventHolder = eventChains[eventId];
                if (!eventHolder) {
                    return QNAbilityCenterUtil.isFunction(config.error) && config.error('事件未注册', eventId);
                }

                var callbackList = eventHolder.callbackList,
                    notify = config.notify,
                    index = callbackList.indexOf(notify);

                if (!QNAbilityCenterUtil.isFunction(notify)){
                    eventHolder.callbackList = [];
                } else if (index !== -1) {
                    eventHolder.callbackList = QNAbilityCenterUtil.removeElement(callbackList, index);
                } else {
                    QNAbilityCenterUtil.isFunction(config.error) && config.error('事件回调函数不存在', eventId);
                }

                if (eventHolder.callbackList.length === 0) {
                    unregConfigs[eventId] = unregConfigs[eventId] || [];

                    unregConfigs[eventId].push(config);
                    params = { eventName: eventId };
                    config.cmd ="unregEvent";
                    config.param = params;
                    QNAbilityCenter.ability.invoke(config);
                   
                } else {
                    QNAbilityCenterUtil.isFunction(config.success) && config.success(eventId);
                }
            },
            postEvent: function(config) {
                var eventId = config.eventId || '',
                    msgData = config.param || {};
                params = { eventName: eventId,data: msgData};            
                abilitycenter.ability.invoke(abilitycenter.createSequenceId(), 'postEvent', JSON.stringify(params));
            }
           
        }
          };

    var implementedAPI = {};
    QNAbilityCenter.implement = {
        api: function(config) {
            if (!config || !config.cmd || !config.onInvoke || typeof config.cmd !== 'string' || typeof config.onInvoke !== 'function') {
                throw '参数错误';
            }
            if (implementedAPI[config.cmd]) {
                console.log('Implementation of ' + config.cmd + ' is overrided.');
            }
            implementedAPI[config.cmd] = config.onInvoke;
        }
    }

    var readyCallbacks = []; 
    var isReady = false; 

    
    QNAbilityCenter.ready = function(callback) {
        if (!QNAbilityCenterUtil.isFunction(callback)) {
            throw '调用QNAbilityCenter.ready参数类型错误，必须为函数';
            return false;
        }
        if (isReady) {
            callback.apply(window);
            return true;
        }
        readyCallbacks.push(callback);
        return true;
    };

   
    window.addEventListener('DOMContentLoaded', function() {
        
        var exeCallbacks = function() {
            if (readyCallbacks.length === 0) return;
            readyCallbacks.shift().apply(window);
            arguments.callee();
        };
        
        if (window.abilitycenter) {
            isReady = true;
            exeCallbacks();
            return;
        }
       
        window.addEventListener('load', function() {
            isReady = true;
            exeCallbacks();
        });
    });


    
    function onAbilityEventNotify(sid, eventId, status, rsp) {
        var regConfig = regConfigs[eventId],
            unregConfig = unregConfigs[eventId];
        switch (status) {

            case 0: 
                regConfig && regConfig.forEach(function(e){
                    QNAbilityCenterUtil.isFunction(e.success) && e.success(eventId);
                });
                delete regConfigs[eventId];
                eventChains[eventId].prepared = true;
                break;
            case 1: 
                regConfig && regConfig.forEach(function(e){
                    QNAbilityCenterUtil.isFunction(e.error) && e.error(rsp, eventId);
                });
                delete regConfigs[eventId];
                break;
            case 2: 
                var callbacks = eventChains[eventId] && eventChains[eventId].callbackList;
                callbacks && callbacks.forEach(function(fn){
                    QNAbilityCenterUtil.isFunction(fn) && fn(rsp, eventId);
                });
                break;
            case 3: 
                unregConfig && unregConfig.forEach(function(e){
                    QNAbilityCenterUtil.isFunction(e.success) && e.success(eventId);
                });
                delete unregConfigs[eventId];
                delete eventChains[eventId];
                break;
            case 4: 
                unregConfig && unregConfig.forEach(function(e){
                    QNAbilityCenterUtil.isFunction(e.error) && e.error(rsp, eventId);
                });
                delete unregConfigs[eventId];
                break;
        }
    }
    
      
      function onInvokeAPI(cmd, param, seqid) {
        if (implementedAPI[cmd]) {
            implementedAPI[cmd].call(window, param, seqid);
            return true;
        }
        return false;
    }


    window.onAbilityInvokeAPI = onInvokeAPI;
    window.QNAbilityCenter = QNAbilityCenter;
    window.onAbilityEventNotify = onAbilityEventNotify;
   
})(false);

