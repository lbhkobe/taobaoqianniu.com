"use strict";
var _typeof =
  "function" == typeof Symbol && "symbol" == typeof Symbol.iterator
    ? function (e) {
        return typeof e;
      }
    : function (e) {
        return e &&
          "function" == typeof Symbol &&
          e.constructor === Symbol &&
          e !== Symbol.prototype
          ? "symbol"
          : typeof e;
      };
!(function () {
  function e(e, t, n, i) {
    var o =
      '<a class="aw-item' +
      (i ? " " + i : "") +
      '" href="#" data-type="' +
      e.type +
      '" data-idx="' +
      t +
      '" data-src="' +
      n +
      '">' +
      e.name;
    return (
      e.iconUri &&
        (o += '<img class="aw-itemicon" src="' + e.iconUri + '" alt="icon">'),
      (o += "</a>")
    );
  }
  function t(e, t) {
    var n = "";
    if (t.need) {
      n +=
        e === x.feedback.name
          ? '<li class="aw-lineitem tool-plugin tool-' + e + '">'
          : '<li class="aw-lineitem tool-plugin tool-' +
            e +
            '" data-url="' +
            t.url +
            '">';
      var i = t.icon
        ? "&#" + t.icon
        : e === x.feedback.name
          ? "&#xe62b;"
          : "&#xe629;";
      n +=
        '<a class="aw-tool-item" href="#" ><i class="anywhere-iconfont toolicon">' +
        i +
        '</i><span class="toolwording">' +
        t.name +
        '</span></a><div class="aw-hover-tip" data-name="tool-' +
        e +
        '">' +
        t.name +
        " </div></li>";
    }
    return n;
  }
  function n(e) {
    var t =
        window.innerHeight ||
        document.documentElement.clientHeight ||
        document.body.clientHeight,
      n = 550,
      i = 740,
      o = 60,
      a = 130,
      r = N.getDifferentResolutionClass(),
      s = r ? n : i,
      c = r ? o : a,
      l = Math.floor(t / 2) - Math.floor(s / 2) + c,
      d = 5;
    return ((l = 0 > l ? 63 : l), { top: l, right: d });
  }
  function i(e, t, n) {
    var i;
    return (
      n[e] && n[e][t]
        ? ((i = n[e][t]), (i.awId = e + "_" + t))
        : C.error("could not found data via " + e + ", " + t),
      i
    );
  }
  function o(e, t) {
    var n,
      i = {},
      o = {};
    e = e || {};
    for (n in e)
      if (e.hasOwnProperty(n))
        switch (n) {
          case "container":
          case "sourceId":
          case "bizCode":
          case "from":
          case "theme":
          case "position":
          case "autoRefresh":
          case "instanceId":
          case "routeId":
            i[n] = e[n];
            break;
          default:
            o[n] = e[n];
        }
    return (void 0 !== t && (i.autoRefresh = !!t), (i.params = o), i);
  }
  function a(e) {
    return {
      from: e.from,
      sourceId: e.sourceId,
      sourceUrl: e.sourceUrl,
      requestId: e.requestId,
      bizCode: e.bizCode,
    };
  }
  function r(e) {
    var t = { anyconditions: {} };
    return (
      "object" === ("undefined" == typeof e ? "undefined" : _typeof(e)) &&
        (t.anyconditions = e),
      t
    );
  }
  function s(e, t, n) {
    var i = JSON.stringify({ action: t, value: n || null });
    if (e.dialog)
      try {
        e.dialogInner.contentWindow.postMessage(i, "*");
      } catch (o) {
        C.error("failed to post message, caused by " + o);
      }
    else C.error("dialog is null, could not post message with " + i);
  }
  function c(e) {
    ((e && e.container) ||
      C.error("must provide container to init service window"),
      (e.drag = void 0 === e.drag ? !0 : e.drag),
      (e.drag =
        e.drag === !0
          ? { window: !0, widget: !0 }
          : "window" === e.drag
            ? { window: !0 }
            : "widget" === e.drag
              ? { widget: !0 }
              : {}),
      (this.isHidden = e.isHidden ? !0 : !1),
      (this.onRendered =
        "function" == typeof e.onRendered ? e.onRendered : void 0),
      (this.drag = e.drag),
      (this.from = e.from || "anywhere"),
      (this.bizCode = (e.bizCode || "") + ""),
      (this.bizCode = this.bizCode
        ? this.bizCode
        : "anywhere" === this.from
          ? "PCAnyWhereWindow"
          : ""),
      (this.sourceId = (e.sourceId || "") + ""),
      (this.sourceUrl = location.href),
      (this.container = e.container),
      (this.triggerNode = []),
      (this.requestId = ""),
      (this.data = void 0),
      (this.params = void 0),
      (this.dialogUrl = e.dialogUrl || f.dialogUrl),
      (this.dialogId = ""),
      (this.dialog = void 0),
      (this.mode = "normal"),
      (this.isOpenDialog = !1),
      (this.unreadedOcsCount = 0),
      (this.activeNotifyCount = 0),
      (this.currentActiveService = void 0),
      (this.isStrongActvieNotifyShow = !1),
      (this.imInteractMode = X.ROBOT),
      this.setTheme(e.theme || E));
    var t = 50,
      n = 30;
    if (
      ((this.logoWidth = "number" == typeof e.logoWidth ? e.logoWidth : t),
      (this.logoWidth = this.logoWidth > t ? t : this.logoWidth),
      (this.logoWidth = this.logoWidth < n ? n : this.logoWidth),
      (this.isLogoAnim = this.logoWidth === t ? !0 : !1),
      e.autoRefresh !== !1)
    ) {
      var i = C.mixin(e.params, { isInit: !0 });
      this.refresh(i);
    }
    (e.draggable !== !1 && _.init(this.container, this),
      e.position && e.position.length
        ? this.moveTo.apply(this, e.position)
        : this.moveTo("auto"),
      S.push(this));
  }
  function l(e) {
    return m.supports
      ? !0
      : (C.error("do not supports this browser. skip action: " + e), !1);
  }
  function d() {
    O.attached || O.init();
  }
  function u(e) {
    return function () {
      if (l(e)) {
        if (!c.hasDefault())
          return void ("refresh" === e
            ? m.init(c.formatInitArgs(arguments[0], !0))
            : C.error('must call init before call "' + e + '"'));
        if ("refresh" !== e) {
          var t = c.getDefault();
          return t[e].apply(t, arguments);
        }
        var t = c.getDefault(),
          n = arguments[0];
        (n.bizCode || (n.bizCode = t.bizCode), m.init(n));
      }
    };
  }
  window.__EVERYWHERE_MODE__ = "anywhere";
  {
    var m = {};
    !(function () {
      var e = window.location.hostname.indexOf(".daily.") > -1,
        t = window.location.href.indexOf("__mock__") > -1;
      return t
        ? { content: "//dip.alibaba-inc.com/api/v2/services/schema/mock/5725" }
        : e
          ? {
              content:
                "//service.daily.taobao.net/support/anywhere/GetAnywhereContent.do",
            }
          : {
              content:
                "//service.taobao.com/support/anywhere/GetAnywhereContent.do",
            };
    })();
  }
  ((m.supports = (function () {
    var e,
      t = window.navigator.userAgent,
      n = t.indexOf("MSIE ");
    return n > 0 &&
      ((e = parseInt(t.substring(n + 5, t.indexOf(".", n)), 10)), e && 8 >= e)
      ? !1
      : !0;
  })()),
    (m.config = {
      pageWidth: 1190,
      entryWidth: 120,
      entryHeight: 300,
      entrySmallWidth: 50,
      entrySmallHeight: 150,
    }));
  var g, f;
  g = {
    dev: {
      getAnywhereContent: "//any.daily.taobao.net/window/getAnywhereContent.do",
      getAnywhereContentCenter:
        "//anyunit.daily.taobao.net/window/getAnywhereContent.do",
      getKnowledgeById: "//anyunit.daily.taobao.net/window/getKnowledgeById.do",
      dialogUrl: "//anyunit.daily.taobao.net/window/dialog.htm",
      closeImBubble: "//anyunit.daily.taobao.net/window/closeImBubble.do",
      getUserStateInfo: "//any.daily.taobao.net/window/getUserStateInfo.do",
      closeRemind: "//any.daily.taobao.net/remind/closeRemind.do",
      FeedbackReceiver: "//pre.air.taobao.com/lab/feedback/receive",
      getProblemKnowledge:
        "//any.daily.taobao.net/window/getProblemKnowledge.do",
      getAISurveyCardCount:
        "//any.daily.taobao.net/survey/getAISurveyCardCount.do",
      newWanXiangGray: "//any.daily.taobao.net/window/newWanXiangGray.do",
      reconnTimeoutRemindClose:
        "//any.daily.taobao.net/remind/reconnTimeoutRemindClose.do",
    },
    pre: {
      getAnywhereContent:
        "//anyservice.taobao.com/window/getAnywhereContent.do",
      getAnywhereContentCenter:
        "//anyservice.taobao.com/window/getAnywhereContent.do",
      getKnowledgeById: "//anyservice.taobao.com/window/getKnowledgeById.do",
      dialogUrl: "//anyservice.taobao.com/window/dialog.htm",
      closeImBubble: "//anyservice.taobao.com/window/closeImBubble.do",
      getUserStateInfo: "//anyservice.taobao.com/window/getUserStateInfo.do",
      closeRemind: "//anyservice.taobao.com/remind/closeRemind.do",
      FeedbackReceiver: "//airunit.taobao.com/lab/feedback/receive",
      getProblemKnowledge:
        "//anyservice.taobao.com/window/getProblemKnowledge.do",
      getAISurveyCardCount:
        "//anyhelp.taobao.com/survey/getAISurveyCardCount.do",
      newWanXiangGray: "//anyhelp.taobao.com/window/newWanXiangGray.do",
      reconnTimeoutRemindClose:
        "//anyservice.taobao.com/remind/reconnTimeoutRemindClose.do",
      getInstMappingRule:
        "//pre-everyhelp.taobao.com/transfer/getInstMappingRule",
    },
    prod: {
      getAnywhereContent:
        "//anyservice.taobao.com/window/getAnywhereContent.do",
      getAnywhereContentCenter:
        "//anyhelp.taobao.com/window/getAnywhereContent.do",
      getKnowledgeById: "//anyhelp.taobao.com/window/getKnowledgeById.do",
      dialogUrl: "//anyhelp.taobao.com/window/dialog.htm",
      closeImBubble: "//anyhelp.taobao.com/window/closeImBubble.do",
      getUserStateInfo: "//anyhelp.taobao.com/window/getUserStateInfo.do",
      closeRemind: "//anyservice.taobao.com/remind/closeRemind.do",
      FeedbackReceiver: "//airunit.taobao.com/lab/feedback/receive",
      getProblemKnowledge: "//anyhelp.taobao.com/window/getProblemKnowledge.do",
      getAISurveyCardCount:
        "//anyhelp.taobao.com/survey/getAISurveyCardCount.do",
      newWanXiangGray: "//anyhelp.taobao.com/window/newWanXiangGray.do",
      reconnTimeoutRemindClose:
        "//anyservice.taobao.com/remind/reconnTimeoutRemindClose.do",
      getInstMappingRule:
        "//everyservice.cdn.taobao.com/transfer/getInstMappingRule",
    },
  };
  var h = window.location.hostname.indexOf(".daily.") > -1,
    p = window.location.search.indexOf("dev=pre") > -1;
  f = h ? g.dev : p ? g.pre : g.prod;
  var y = {
    largeLogoD11: "assets/img/TB1eDXOm6ihSKJjy0FfXXbGzFXa-125-80.png",
    largeLogo: "assets/img/TB1HxcCMpXXXXbfaXXXXXXXXXXX-102-83.png",
    largeMoveLogo: "assets/img/TB1g43RMpXXXXbkXFXXXXXXXXXX-102-83.png",
    smallLogoD11: "assets/img/TB1lLshNVXXXXXqXXXXXXXXXXXX-124-139.png",
    smallLogo: "assets/img/TB1zXnCKVXXXXc5XVXXXXXXXXXX-50-50.png",
    dialogLogo: "assets/img/TB1bC80LVXXXXcNXVXXXXXXXXXX-47-30.png",
    largeAutoAnim: "assets/img/TB1DJg7MpXXXXazXXXXXXXXXXXX-102-1992.png",
    smallAutoAnim: "assets/img/TB1Xe45MXXXXXbUaXXXXXXXXXXX-50-500.png",
    bubbleWrapper: "assets/img/TB1molpLVXXXXaGXFXXXXXXXXXX-97-63.png",
    bubbleWrapperD11: "assets/img/TB1K9ghNVXXXXa.XpXXXXXXXXXX-97-63.png",
  };
  for (var w in y)
    if (y.hasOwnProperty(w)) {
      var v = new Image();
      v.src = y[w];
    }
  var b = (function () {
      var e =
          Object.assign ||
          function (e) {
            for (var t = 1; t < arguments.length; t++) {
              var n = arguments[t];
              for (var i in n)
                Object.prototype.hasOwnProperty.call(n, i) && (e[i] = n[i]);
            }
            return e;
          },
        t = "airunit.taobao.com",
        n = { a: "wanxiang", b: "wanxiangPC" },
        i = {
          clickOcsToolbarBtn: { c: "ocs", d: "addon", logType: "event" },
          clickOcsDialogBtn: { c: "ocs", d: "link", logType: "event" },
          knowledgeEval: { c: "knowledge", d: "good", logType: "event" },
          openExternalLink: { c: "entry", d: "externalLink", logType: "event" },
          sendQuestion: { c: "dialog", d: "sendButton", logType: "event" },
          getKnowledgeById: { c: "dialog", d: "getKnowledge", logType: "biz" },
          getRobotAnswer: { c: "dialog", d: "getRobotAnswer", logType: "biz" },
          clickWensnsCard: { c: "dialog", d: "wensns", logType: "event" },
          showXiaomiCard: { c: "dialog", d: "xiaomiCard", logType: "exposure" },
          clickXiaomiCard: { c: "diaolog", d: "xiaomiCard", logType: "event" },
          clickXiaoZhaoLink: {
            c: "dialog",
            d: "xiaozhaoLink",
            logType: "event",
          },
          clickSubKnowledgeItem: {
            c: "dialog",
            d: "subKnowledgeItem",
            logType: "event",
          },
          getServiceHallContent: {
            c: "serviceHallContent",
            d: "show",
            logType: "exposure",
          },
          getQianniuContent: {
            c: "qianniuHallContent",
            d: "show",
            logType: "exposure",
          },
          clickStrongNotifyDetail: {
            c: "dialog",
            d: "strongNotifyDetail",
            logType: "event",
          },
          clickConnect: { c: "diaolog", d: "connent", logType: "event" },
          unclickedQuestion: {
            c: "diaolog",
            d: "unclickedQuestion",
            logType: "biz",
          },
          showCommandRengong: {
            c: "diaolog",
            d: "commandRengong",
            logType: "exposure",
          },
          clickCommandRengong: {
            c: "dialog",
            d: "commandRengong",
            logType: "event",
          },
          clickToolActiveNotify: {
            c: "entry",
            d: "activeNotify",
            logType: "event",
          },
          activeNotifyShow: {
            c: "activeNotify",
            d: "show",
            logType: "exposure",
          },
          clickActiveNotifyItemBtn: {
            c: "activeNotify",
            d: "item",
            logType: "event",
          },
          showActiveNotify: {
            c: "activeNotifyDialog",
            d: "show",
            logType: "exposure",
          },
          clickToolServiceHistory: {
            c: "dialog",
            d: "serviceHistory",
            logType: "event",
          },
          showServiceHistory: {
            c: "serviceHistory",
            d: "show",
            logType: "exposure",
          },
          clickExpandHotLink: {
            c: "dialog",
            d: "expandHotLink",
            logType: "event",
          },
          openLinkUrl: { c: "dialog", d: "linkUrl", logType: "event" },
          openKnowledgeUrl: {
            c: "dialog",
            d: "knowledgeUrl",
            logType: "event",
          },
          clickRhetorical: { c: "dialog", d: "rhetorical", logType: "event" },
        },
        o = function (e) {
          console.log(e);
          var n = new Image(),
            i = "img_" + Math.random(),
            o =
              "//" +
              (t +
                "/tracker.1.0.gif?param=" +
                encodeURIComponent(JSON.stringify(e)) +
                "&biz=" +
                e.biz);
          ((window[i] = n), n.setAttribute("src", o));
          var a = function () {
            window[i] = null;
          };
          ((n.onload = a), (n.onerror = a));
        };
      return {
        isAlimeTrackerSupport: function (e) {
          return i[e] ? !0 : !1;
        },
        log: function (t, a) {
          var r = t.actionType;
          if (window._WX_USE_ALIME_TRACKER && i[r]) {
            var s = i[r];
            return (
              "function" == typeof s && (s = s(t)),
              t.extradata && (t.extradata.wangxiangVersion = "2.0"),
              o(
                e({}, n, s, {
                  ts: new Date().getTime(),
                  from: t.extraData && t.extraData.from,
                  ext: JSON.stringify(t),
                  sid: t.extraData && t.extraData.requestId,
                  biz: "alxmPC",
                }),
              )
            );
          }
          if (
            window.XLogTracker &&
            a &&
            window.XLogTracker.record &&
            "function" == typeof window.XLogTracker.record
          ) {
            t.extradata && (t.extradata.wangxiangVersion = "1.0");
            try {
              window.XLogTracker.record(a, t);
            } catch (c) {}
          }
        },
      };
    })(),
    I = document.head || document.documentElement,
    A = function () {},
    T = 1,
    C = {
      isDebug: window.location.search.indexOf("&debug") > -1,
      loggerInstance: null,
      find: function (e, t, n) {
        var i,
          o,
          a,
          r,
          s = "function" == typeof t;
        if (e.childNodes)
          for (
            o = 0, a = e.childNodes.length;
            a > o &&
            ((i = e.childNodes[o]),
            C.find(i, t, n),
            (s && !t(i)) || ((r = n(i)), r !== !1));
            o += 1
          );
      },
      findChildByClass: function (e, t) {
        for (var n = e.childNodes, i = void 0, o = 0; o < n.length; o++)
          if (-1 !== n[o].getAttribute("class").indexOf(t)) {
            i = n[o];
            break;
          }
        return i;
      },
      bind: function (e, t, n) {
        e.addEventListener
          ? e.addEventListener(t, n, !1)
          : e.attachEvent && e.attachEvent("on" + t, n);
      },
      unbind: function (e, t, n) {
        e.removeEventListener
          ? e.removeEventListener(t, n, !1)
          : e.attachEvent && e.attachEvent("on" + t, n);
      },
      halt: function (e) {
        ((e = e || window.event),
          e.preventDefault ? e.preventDefault() : (e.returnValue = !1),
          e.stopPropagation
            ? e.stopPropagation()
            : e.cancelBubble && (e.cancelBubble = !0));
      },
      hasClass: function (e, t) {
        return !!e.className.match(new RegExp("(\\s|^)" + t + "(\\s|$)"));
      },
      addClass: function (e, t) {
        C.hasClass(e, t) || (e.className += " " + t);
      },
      removeClass: function (e, t) {
        if (C.hasClass(e, t)) {
          var n = new RegExp("(\\s|^)" + t + "(\\s|$)");
          e.className = e.className.replace(n, " ");
        }
      },
      openWindow: function (e, t) {
        window.open(
          e,
          t || "",
          "menubar=yes,location=yes,resizable=yes,scrollbars=yes,status=yes",
        );
      },
      error: function (e, t, n) {
        if (
          ("undefined" != typeof window.console &&
            window.console.error("[anywhere entry] " + e),
          window.JSTracker2 && e)
        ) {
          var i = "anywhere",
            o = window.location.hostname.indexOf(".daily.") > -1,
            a = o ? "http://fgt.daily.taobao.net/" : "http://fgt.taobao.net/";
          ((a += a + i + "/error"),
            this.loggerInstance ||
              (this.loggerInstance = new JSTracker2.constructor({ url: a })));
          var r = {
            msg: "[" + i + "]" + e,
            subType: t ? t : "entry",
            extraData:
              "object" === ("undefined" == typeof n ? "undefined" : _typeof(n))
                ? n
                : {},
          };
          this.loggerInstance.push({ msg: JSON.stringify(r) });
        }
      },
      stringifyParams: function (e) {
        var t,
          n,
          i = [];
        if (e)
          for (t in e)
            if (e.hasOwnProperty(t)) {
              if (
                ((n = e[t]),
                void 0 === ("undefined" == typeof n ? "undefined" : _typeof(n)))
              )
                return;
              ("object" ===
                ("undefined" == typeof n ? "undefined" : _typeof(n)) &&
                (n = JSON.stringify(n)),
                i.push(t + "=" + encodeURIComponent(n)));
            }
        return i.join("&");
      },
      makeUrl: function (e, t, n) {
        var i = e.lastIndexOf("?");
        return (
          -1 === i ? (e += "?") : i !== e.length - 1 && (e += "&"),
          n === !0 || t._input_charset || (t._input_charset = "UTF-8"),
          e + C.stringifyParams(t)
        );
      },
      jsonp: function (e, t, n, i) {
        var o,
          a,
          r,
          s,
          c = document.createElement("script");
        ((i = i || A),
          (o = t.callback || "anywhere_jsonp_" + T),
          (T += 1),
          (window[o] = function (e) {
            r = e;
          }),
          t || (t = {}),
          t.callback || (t.callback = o),
          (a = C.makeUrl(e, t)),
          (s = setTimeout(function () {
            i("request time out");
          }, t.timeout || 5e3)),
          (c.async = !0),
          (c.src = a),
          (c.onload = c.onreadystatechange =
            function () {
              if (!c.readyState || /loaded|complete/.test(c.readyState)) {
                (clearTimeout(s),
                  (s = null),
                  (c.onload = c.onreadystatechange = null),
                  c.parentNode && c.parentNode.removeChild(c),
                  r ? n && n(r) : i("jsonp callback was not called"),
                  (c = null),
                  (window[o] = null));
                try {
                  delete window[o];
                } catch (e) {}
              }
            }),
          I.insertBefore(c, I.firstChild));
      },
      mixin: function () {
        var e,
          t,
          n,
          i,
          o = {};
        for (e = 0, t = arguments.length; t > e; e += 1)
          if (
            ((i = arguments[e]),
            "object" === ("undefined" == typeof i ? "undefined" : _typeof(i)))
          )
            for (n in i) i.hasOwnProperty(n) && (o[n] = i[n]);
        return o;
      },
      getWindowSize: function () {
        var e = window,
          t = document.documentElement,
          n = document.getElementsByTagName("body")[0];
        return {
          width:
            e.innerWidth ||
            t.clientWidth ||
            n.clientWidth ||
            t.documentElement.clientWidth,
          height:
            e.innerHeight ||
            t.clientHeight ||
            n.clientHeigh ||
            t.documentElement.clientHeight,
        };
      },
      getElementSize: function (e) {
        return { width: e.offsetWidth, height: e.offsetHeight };
      },
      initActionTracker: function (e) {
        var t = this,
          n = window.XLogTracker;
        if (n)
          (n.initConfig({ appname: "anywhere" }),
            (t.trackerToken = n.startSession()),
            "function" == typeof e && e());
        else {
          {
            var i,
              o = document.getElementsByTagName("script")[0],
              a = document.createElement("script"),
              r = window.location.hostname.indexOf(".daily.") > -1,
              s = !1;
            document.getElementsByTagName("head")[0] ||
              document.documentElement;
          }
        //   ((a.src = r
        //     ? "//g-assets.daily.taobao.net/xtracker/logger/3.0.3/index.js"
        //     : "//g.alicdn.com/xtracker/logger/3.0.3/index.js"),
        //     (a.id = "femTrackerSdk"),
        //     (i = setTimeout(function () {
        //       "function" == typeof e && e();
        //     }, 3e3)),
        //     (a.onload = a.onreadystatechange =
        //       function () {
        //         s ||
        //           (this.readyState &&
        //             "loaded" !== this.readyState &&
        //             "complete" !== this.readyState) ||
        //           ((s = !0),
        //           clearTimeout(i),
        //           (i = null),
        //           t.initActionTracker(e),
        //           (a.onload = a.onreadystatechange = null));
        //       }),
        //     o.parentNode.insertBefore(a, o));
        }
      },
      initApush: function (e, t) {
        var n = this,
          i = window.Apush,
          o = window.location.hostname.indexOf(".daily.") > -1,
          a = window.location.search.indexOf("dev=pre") > -1;
        // if (i) {
        //   var r = o
        //       ? "http://10.125.8.90:6080"
        //       : a
        //         ? "assets/img/TB1PaHgMpXXXXbvXpXXXXXXXXXX-62-62.png//hz-apush-fb.aliexpress.com"
        //         : "assets/img/TB1PaHgMpXXXXbvXpXXXXXXXXXX-62-62.png//hzapush.aliexpress.com",
        //     s = r + e,
        //     c = i.createClient(s, function (e) {
        //       t && t(e);
        //     });
        //   n.apushClient = c;
        // } else {
        //   {
        //     var l,
        //       d = document.getElementsByTagName("script")[0],
        //       u = document.createElement("script"),
        //       m = !1;
        //     document.getElementsByTagName("head")[0] ||
        //       document.documentElement;
        //   }
        // //   ((u.src = o
        // //     ? "//g-assets.daily.taobao.net/tb/apush/0.0.8/??socketio.js,apush.js"
        // //     : "//g.alicdn.com/tb/apush/0.0.8/??socketio.js,apush.js"),
        // //     (u.id = "femTrackerSdk"),
        // //     (l = setTimeout(function () {
        // //       C.error("fetch apush lib res error .... ");
        // //     }, 3e3)),
        // //     (u.onload = u.onreadystatechange =
        // //       function () {
        // //         m ||
        // //           (this.readyState &&
        // //             "loaded" !== this.readyState &&
        // //             "complete" !== this.readyState) ||
        // //           ((m = !0),
        // //           clearTimeout(l),
        // //           (l = null),
        // //           n.initApush(e, t),
        // //           (u.onload = u.onreadystatechange = null));
        // //       }),
        // //     d.parentNode.insertBefore(u, d));
        // }
      },
      _formatRecordActionExtraData: function (e) {
        if ("object" !== ("undefined" == typeof e ? "undefined" : _typeof(e)))
          return {};
        for (
          var t = {
              fromflag: e.fromflag || "",
              wanxiangFlag: e.wanxiangFlag,
              subUserId: e.subUserId,
              bizCode: e.bizCode,
              sourceId: e.sourceId,
              from: e.from,
              requestUrl: e.requestUrl,
              requestId: e.requestId,
              sourceUrl: location.href,
            },
            n = 2;
          6 >= n;
          n++
        ) {
          var i = "actionAttrValue" + n,
            o = "actionAttrDescription" + n;
          void 0 !== e[i] &&
            null !== e[i] &&
            ((t[i] = e[i]), (t[o] = e[o] || ""));
        }
        return (
          e.screen && (t.avlscreen = e.screen),
          e.pos && (t.pos = e.pos),
          t
        );
      },
      recordAction: function (e) {
        var t = this._formatRecordActionExtraData(e.extraData);
        if (((e.extraData = t), b.log(e, this.trackerToken), e.realtime)) {
          var n = {
            actionType: e.actionType,
            actionDescription: e.actionDescription,
            actionAttrValue: e.actionAttrValue,
            actionAttrDescription: e.actionAttrDescription,
            from: e.realtimeData.from,
            requestId: e.realtimeData.requestId,
            bizCode: e.realtimeData.bizCode,
            sourceId: e.realtimeData.sourceId,
            sourceUrl: e.realtimeData.sourceUrl,
            user_id: e.realtimeData.userId,
            msg_id: e.realtimeData.msgId,
            template_id: e.realtimeData.templateId,
          };
          this.jsonp(
            f.FeedbackReceiver,
            {
              channel: "dataHub",
              bizType: "wanxiang",
              feedback: JSON.stringify({
                userid: e.realtimeData.userId,
                ext: JSON.stringify(n),
              }),
            },
            function (e) {
              console.log("success:", e);
            },
            function (e) {
              console.log("error:", e);
            },
          );
        }
      },
      supportIframePreload: function () {
        var e = window.navigator.userAgent.toLocaleLowerCase(),
          t = (e.indexOf("msie "), !1);
        return (
          (-1 !== e.indexOf("chrome") ||
            -1 !== e.indexOf("firefox") ||
            (-1 !== e.indexOf("safari") && -1 === e.indexOf("360"))) &&
            (t = !0),
          t
        );
      },
      isLowerAndEqualIE8: function () {
        var e = window.navigator.userAgent.toLocaleLowerCase(),
          t = e.indexOf("msie "),
          n = !1;
        if (t > 0) {
          var i = parseInt(e.substring(t + 5, e.indexOf(".", t)), 10);
          8 >= i && (n = !0);
        }
        return n;
      },
      setMiniDialog: function (e) {
        var t = new Date(),
          n = 15;
        (t.setTime(t.getTime() + 24 * n * 60 * 60 * 1e3),
          (document.cookie =
            "miniDialog=" + e + ";expires=" + t.toGMTString()));
      },
      getMiniDialog: function () {
        var e,
          t = new RegExp("(^| )miniDialog=([^;]*)(;|$)");
        return (e = document.cookie.match(t)) ? unescape(e[2]) : null;
      },
      applyMiniDialog: function (e) {
        var t = this,
          n = t.getMiniDialog(),
          i = 1366;
        try {
          n = JSON.parse(n);
        } catch (o) {
          n = null;
        }
        if (null == n) {
          var a = N.getScreenWidthHeight().h;
          ((n = i >= a ? !0 : !1), n || (n = e ? !0 : !1));
        }
        return n;
      },
    },
    D = {
      frameDuration: 20,
      opacityUnit: 0.1,
      positionUnit: 20,
      defaultTimes: 7,
      showActiveNotifyTooltip: function (e) {
        var t = this,
          n = "activeTootipShowItemId",
          i = "activeTootipShowItemId2",
          o = 0,
          a = -180,
          r = -310,
          s = a,
          c = o,
          l = Math.ceil(Math.abs(r - a) / 30),
          d = 1 / 26;
        (clearInterval(t[n]),
          clearInterval(t[i]),
          (e.style.display = "block"),
          (t[n] = setInterval(function () {
            if (((s -= l), (c += d), r > s)) {
              (clearInterval(t[n]), (e.style.opacity = 1));
              var o = -310,
                a = -300,
                u = o,
                m = Math.ceil(Math.abs(a - o) / 14);
              return void (t[i] = setInterval(function () {
                return (
                  (u += m),
                  u > -300
                    ? void clearInterval(t[i])
                    : void (e.style.left = u + "px")
                );
              }, t.frameDuration));
            }
            ((e.style.left = s + "px"), (e.style.opacity = c));
          }, t.frameDuration)));
      },
      hideActiveNotifyTooltip: function (e) {
        var t = this,
          n = "activeTootipHideItemId",
          i = "activeTootipHideItemId2",
          o = 1,
          a = -300,
          r = -150,
          s = a,
          c = o,
          l = Math.ceil(Math.abs(r - a) / 20),
          d = 0.05;
        (clearInterval(t[n]),
          clearInterval(t[i]),
          (e.style.display = "block"),
          (t[n] = setInterval(function () {
            return (
              (s += l),
              (c -= d),
              s > r
                ? (clearInterval(t[n]), void (e.style.display = "none"))
                : ((e.style.left = s + "px"), void (e.style.opacity = c))
            );
          }, t.frameDuration)));
      },
      setupAutoAnim: function (e, t) {
        var n = this;
        C.find(
          e,
          function (e) {
            return !!(e && e.className && e.className.match(/aw-logo/));
          },
          function (i) {
            C.find(
              e,
              function (e) {
                return !!(
                  e &&
                  e.className &&
                  e.className.match(/aw-anim-lge-logo/)
                );
              },
              function (o) {
                C.find(
                  e,
                  function (e) {
                    return !!(
                      e &&
                      e.className &&
                      e.className.match(/aw-anim-small-logo/)
                    );
                  },
                  function (e) {
                    ("normal" === t.mode
                      ? ((o.style.display = "none"),
                        (i.style.display = "block"))
                      : ((e.style.display = "none"),
                        (i.style.display = "block")),
                      clearInterval(n.largeAutoAnimId),
                      clearInterval(n.smallAutoAnimId),
                      clearInterval(n.logoAutoAnimId),
                      (n.logoAutoAnimId = setInterval(function () {
                        t.isOpenDialog ||
                          _.isDragging ||
                          ("normal" === t.mode
                            ? n.largeAutoAnim(o, i)
                            : t.isLogoAnim && n.smallAutoAnim(e, i));
                      }, 2e4)));
                  },
                );
              },
            );
          },
        );
      },
      largeAutoAnim: function (e, t) {
        var n = this,
          i = 0,
          o = "0px ",
          a = 0,
          r = 83;
        ((e.style.display = "block"),
          (t.style.display = "none"),
          (e.style.backgroundPosition = "0px 0px"),
          clearInterval(n.largeAutoAnimId),
          (n.largeAutoAnimId = setInterval(function () {
            ((a -= r),
              (e.style.backgroundPosition = o + a + "px"),
              -1407 >= a &&
                (i++,
                i >= 2 &&
                  (clearInterval(n.largeAutoAnimId),
                  (e.style.display = "none"),
                  (t.style.display = "block")),
                (e.style.backgroundPosition = "0px 0px"),
                (a = 0)));
          }, 59)));
      },
      smallAutoAnim: function (e, t) {
        var n = this,
          i = 0,
          o = "0px ",
          a = 0,
          r = 50;
        ((e.style.display = "block"),
          (t.style.display = "none"),
          (e.style.backgroundPosition = "0px 0px"),
          clearInterval(n.smallAutoAnimId),
          (n.smallAutoAnimId = setInterval(function () {
            ((a -= r),
              (e.style.backgroundPosition = o + a + "px"),
              -500 >= a &&
                (i++,
                i >= 2 &&
                  (clearInterval(n.smallAutoAnimId),
                  (e.style.display = "none"),
                  (t.style.display = "block")),
                (e.style.backgroundPosition = "0px 0px"),
                (a = 0)));
          }, 59)));
      },
      showTooltip: function (e, t, n) {
        var i = this,
          o = i.defaultTimes - 2,
          a = t.logoWidth + 20,
          r = 80,
          s = a,
          c = Math.ceil(Math.abs(r - a) / o),
          l = e.getAttribute("data-name"),
          d = "showTooltipId" + l;
        i[d] = setInterval(function () {
          ((s = s + c > r ? r : s + c),
            (e.style.width = s + "px"),
            s >= 15 && (e.style.display = "block"),
            s >= r && (clearInterval(i[d]), "function" == typeof n && n()));
        }, i.frameDuration);
      },
      hideTooltip: function (e, t) {
        var n = this,
          i = n.defaultTimes - 2,
          o = 80,
          a = 0,
          r = o,
          s = Math.ceil(Math.abs(a - o) / i),
          c = e.getAttribute("data-name"),
          l = "hideTooltipId" + c;
        n[l] = setInterval(function () {
          ((r = a >= r - s ? a : r - s),
            (e.style.width = r + "px"),
            a >= r && (clearInterval(n[l]), "function" == typeof t && t()));
        }, n.frameDuration);
      },
      showDialog: function (e, t, n) {
        var i = this,
          o = i.defaultTimes,
          a = 0.1,
          r = -80,
          s = 1,
          c = 7;
        ((e.parentNode.style.opacity = 1),
          (e.style.display = "block"),
          clearInterval(i.showDialogId));
        var l = a,
          d = r,
          u = Math.ceil(Math.abs(s - a) / o),
          m = Math.ceil(Math.abs(c - r) / o);
        ((i.showDialogId = setInterval(function () {
          ((l = l + u > s ? s : l + u),
            (d = d + m > c ? c : d + m),
            (e.style.opacity = l),
            (e.style.right = d + "px"),
            d >= c &&
              (clearInterval(i.showDialogId), "function" == typeof t && t()));
        }, i.frameDuration)),
          n.dialog &&
            (n.dialog.style.right =
              "small" === n.mode ? n.logoWidth - 7 + "px" : "110px"));
      },
      closeDialog: function (e, t) {
        var n = this,
          i = n.defaultTimes,
          o = 1,
          a = 7,
          r = 0.1,
          s = -80;
        ((e.style.display = "block"), clearInterval(n.closeDialogId));
        var c = o,
          l = a,
          d = Math.ceil(Math.abs(r - o) / i),
          u = Math.ceil(Math.abs(s - a) / i);
        n.closeDialogId = setInterval(function () {
          ((c = r >= c - d ? r : c - d),
            (l = s >= l - u ? s : l - u),
            (e.style.opacity = c),
            (e.style.right = l + "px"),
            s >= l &&
              (clearInterval(n.closeDialogId), "function" == typeof t && t()));
        }, n.frameDuration);
      },
      showResumeBtn: function (e, t, n) {
        var i = this,
          o = i.defaultTimes,
          a = 0,
          r = 37;
        ((e.style.width = a), clearInterval(i.showResumeBtnId));
        var s = a,
          c = Math.ceil(Math.abs(r - a) / o);
        (clearTimeout(i.showResumeBtnDelayId),
          (i.showResumeBtnDelayId = setTimeout(function () {
            i.showResumeBtnId = setInterval(function () {
              ((s = s + c >= r ? r : s + c),
                (e.style.width = s + "px"),
                s >= r &&
                  (clearInterval(i.showResumeBtnId),
                  "function" == typeof n && n()));
            }, i.frameDuration);
          }, i.frameDuration * t)));
      },
      hideResumeBtn: function (e, t) {
        var n = this,
          i = n.defaultTimes,
          o = 37,
          a = 0;
        ((e.style.width = o), clearInterval(n.showResumeBtnId));
        var r = o,
          s = Math.ceil(Math.abs(a - o) / i);
        (clearTimeout(n.showResumeBtnDelayId),
          (n.showResumeBtnId = setInterval(function () {
            ((r = a >= r - s ? a : r - s),
              (e.style.width = r + "px"),
              a >= r &&
                (clearInterval(n.showResumeBtnId),
                "function" == typeof t && t()));
          }, n.frameDuration)));
      },
      switchMode: function (e, t, n, i, o) {
        var a,
          r = this,
          s = i ? 5 : r.frameDuration,
          c = e.childNodes[0],
          l = void 0,
          d = void 0,
          u = void 0,
          m = void 0,
          g = void 0,
          f = void 0;
        for (a = 0; a < c.childNodes.length; a++) {
          var h = c.childNodes[a],
            p = h.getAttribute("class");
          -1 !== p.indexOf("aw-title")
            ? (d = h)
            : -1 !== p.indexOf("aw-content")
              ? (u = h)
              : -1 !== p.indexOf("aw-footer")
                ? (m = h)
                : -1 !== p.indexOf("aw-default-tool")
                  ? (g = h)
                  : -1 !== p.indexOf("aw-logo")
                    ? (l = h)
                    : -1 !== p.indexOf("aw-bubble-wrapper") && (f = h);
        }
        var w = 120,
          v = o.logoWidth,
          b = "aw-double11" === o.theme ? 125 : 102,
          I = o.logoWidth,
          A = o.logoWidth,
          T = 7;
        if (
          (o.resumeBtn &&
            (o.resumeBtn.style.right =
              "small" === t ? o.logoWidth - 2 + "px" : "118px"),
          o.dialog &&
            (o.dialog.style.right =
              "small" === t ? o.logoWidth - 7 + "px" : "110px"),
          "small" === t)
        ) {
          if (f) {
            var D = 0,
              x = -125,
              N = 110 - (50 - I),
              _ = 15,
              k = Math.ceil(_ / 7),
              S = Math.ceil(Math.abs(x + N) / 7);
            (clearInterval(r.awDefaultBubblelId),
              (r.awDefaultBubblelId = setInterval(function () {
                ((D = -_ >= D - k ? -_ : D - k),
                  (x = x + S >= -N ? -N : x + S),
                  (f.style.right = D + "px"),
                  (f.style.top = x + "px"),
                  x >= -N && clearInterval(r.awDefaultBubblelId));
              }, s)));
          }
          var E = w,
            R = Math.ceil((E - v) / 7);
          (clearInterval(r.awDefaultToolId),
            (r.awDefaultToolId = setInterval(function () {
              ((E = v >= E - R ? v : E - R),
                (g.style.width = E + "px"),
                v >= E && clearInterval(r.awDefaultToolId));
            }, s)),
            C.find(
              g,
              function (e) {
                return !!(e && e.className && e.className.match("toolwording"));
              },
              function (e) {
                e.style.display = "none";
              },
            ),
            C.find(
              g,
              function (e) {
                return !!(e && e.className && e.className.match("toolicon"));
              },
              function (e) {
                e.style.marginRight = "0px";
              },
            ));
          var X = 0.7;
          (clearInterval(r.awContentId),
            clearInterval(r.awContentMoveId),
            clearInterval(r.awLogoMoveId),
            (r.awContentId = setInterval(function () {
              if (
                ((X = 0 >= X - 0.1 ? 0 : X - 0.1),
                (u.style.opacity = X),
                (d.style.opacity = X),
                0 >= X)
              ) {
                clearInterval(r.awContentId);
                var e = (r.originalContentHeight = u.offsetHeight
                    ? u.offsetHeight
                    : o.dodgeAWContentHeight),
                  t = (r.originalTitleHeight = d.offsetHeight
                    ? d.offsetHeight
                    : 30),
                  i = Math.ceil(e / T),
                  a = Math.ceil(t / T),
                  c = setInterval(function () {
                    ((e = 0 >= e - i ? 0 : e - i),
                      (t = 0 >= t - a ? 0 : t - a),
                      (u.style.height = e + "px"),
                      (d.style.height = t + "px"),
                      0 >= e &&
                        (clearInterval(c),
                        (u.style.display = "none"),
                        "function" == typeof n && n()));
                  }, s);
                ((d.style.paddingTop = "0px"), (d.style.display = "none"));
              }
            }, s)));
          var W = (l.getAttribute("class"), b),
            O = -60,
            B = "aw-double11" === o.theme ? A + 2 : A - 4,
            M = Math.ceil((W - I) / 14),
            L = Math.ceil(Math.abs(O + B) / 14);
          ((l.style.right = "0px"),
            clearInterval(r.awLogoWidthId),
            (r.awLogoWidthId = setInterval(function () {
              if (
                ((W = I >= W - M ? I : W - M),
                (O = O + L >= -B ? -B : O + L),
                (l.style.width = W + "px"),
                (l.style.top = O + "px"),
                I >= W)
              ) {
                clearInterval(r.awLogoWidthId);
                var e =
                  "aw-double11" === o.theme ? y.smallLogoD11 : y.smallLogo;
                l.setAttribute("src", e);
              }
            }, s)));
        } else {
          var X = 0.3;
          (clearInterval(r.awContentId),
            clearInterval(r.awContentMoveId),
            clearInterval(r.awLogoMoveId));
          var H = 0,
            U = 0,
            P = Math.ceil(r.originalContentHeight / T),
            z = Math.ceil(r.originalTitleHeight / T),
            K = 8;
          ((d.style.display = "block"),
            (d.style.paddingTop = K + "px"),
            (u.style.display = "block"));
          var Y = setInterval(function () {
            ((H =
              H + P >= r.originalContentHeight
                ? r.originalContentHeight
                : H + P),
              (U = U + z >= 20 ? 30 : U + z),
              (u.style.height = H + "px"),
              (d.style.height = U + "px"),
              H >= r.originalContentHeight &&
                (clearInterval(Y),
                (r.awContentId = setInterval(function () {
                  ((X = X + 0.1 >= 1 ? 1 : X + 0.1),
                    (u.style.opacity = X),
                    (d.style.opacity = X),
                    X >= 1 && clearInterval(r.awContentId));
                }, s))));
          }, s);
          ("aw-double11" === o.theme
            ? l.setAttribute("src", y.largeLogoD11)
            : o.isOpenDialog
              ? l.setAttribute("src", y.largeMoveLogo)
              : l.setAttribute("src", y.largeLogo),
            (l.style.right = "aw-double11" === o.theme ? "0px" : "9px"));
          var W = (l.getAttribute("class"), I),
            O = -42,
            B = "aw-double11" === o.theme ? -70 : -71,
            M = Math.ceil((b - W) / T),
            L = Math.ceil(Math.abs(O + 71) / 14),
            q = setInterval(function () {
              ((W = W + M >= b ? b : W + M),
                (O = B >= O - L ? B : O - L),
                (l.style.width = W + "px"),
                (l.style.top = O + "px"),
                B >= O && clearInterval(q));
            }, s),
            F = v,
            R = Math.ceil((w - F) / T);
          if (
            (clearInterval(r.awDefaultToolId),
            (r.awDefaultToolId = setInterval(function () {
              ((F = F + R >= w ? w : F + R),
                (g.style.width = F + "px"),
                F >= w &&
                  (clearInterval(r.awDefaultToolId),
                  C.find(
                    g,
                    function (e) {
                      return !!(
                        e &&
                        e.className &&
                        e.className.match("toolwording")
                      );
                    },
                    function (e) {
                      e.style.display = "";
                    },
                  ),
                  C.find(
                    g,
                    function (e) {
                      return !!(
                        e &&
                        e.className &&
                        e.className.match("toolicon")
                      );
                    },
                    function (e) {
                      e.style.marginRight = "13px";
                    },
                  ),
                  "function" == typeof n && n()));
            }, s)),
            f)
          ) {
            var D = -15,
              x = -110,
              k = Math.ceil(15 / T),
              S = Math.ceil(Math.abs(x + 125) / T),
              V = "aw-double11" === o.theme ? -134 : -125;
            (clearInterval(r.awDefaultBubbleHideId),
              (r.awDefaultBubbleHideId = setInterval(function () {
                ((D = D + k >= 0 ? 0 : D + k),
                  (x = -V >= x - S ? V : x - S),
                  (f.style.right = D + "px"),
                  (f.style.top = x + "px"),
                  -V >= x && clearInterval(r.awDefaultBubbleHideId));
              }, s)));
          }
        }
      },
    },
    x = {
      recordAction: function (e, t) {
        var n = {
          actionType: "clickTool",
          actionDescription: "\u70B9\u51FB\u5DE5\u5177",
          actionAttrValue: e,
          actionAttrDescription: "\u5DE5\u5177\u540D\u79F0",
        };
        ((n.extraData = C.mixin({}, t)), C.recordAction(n));
      },
      backtop: {
        name: "backtop",
        handler: function (e, t, n) {
          ((window.scrolllTop = "75px"), x.recordAction(x.backtop.name, n));
        },
      },
      feedback: {
        name: "feedback",
        handler: function (e, t, n) {
          var i = e.getAttribute("data-url");
          (window.open(i, "_blank"), x.recordAction(x.feedback.name, n));
        },
      },
    },
    N = {
      WRAPPER_CLASS: "aw-wrapper",
      ITEM_CLASS: "aw-item",
      DIALOG_WRAPPER_CLASS: "aw-dialog-wrapper",
      DIALOG_WRAPPER_LOWRESO_CLASS: "lowreso-dialog",
      DIALOG_WRAPPER_SMALL_CLASS: "aw-dialog-wrapper small",
      DIALOG_CLASS: "aw-dialog",
      DRAGGER_CLASS: "aw-dragger",
      RESUME_BTN_CLASS: "aw-dialog-resume",
      INNER_LOGO_CLASS: "aw-inner-logo",
      getScreenWidthHeight: function () {
        return {
          w:
            window.innerHeight ||
            document.documentElement.clientHeight ||
            document.body.clientHeight,
          h:
            window.innerWidth ||
            document.documentElement.clientWidth ||
            document.body.clientWidth,
        };
      },
      getDifferentResolutionClass: function () {
        var e =
            window.innerHeight ||
            document.documentElement.clientHeight ||
            document.body.clientHeight,
          t = 850;
        return t > e ? this.DIALOG_WRAPPER_LOWRESO_CLASS : "";
      },
      content: function (n, i) {
        var o,
          a,
          r,
          s = "";
        if (
          ((s += '<div class="aw-window">'),
          (s +=
            '<h3 class="aw-title aw-dragger">' +
            ((n.im && n.im.title) || "\u39B1\u731C\u4F60\u60F3\u95EE\uFF1A") +
            "</h3>"),
          (s += '<ul class="aw-content">'),
          n.contents)
        )
          for (o = 0, a = n.contents.length; a > o; o += 1)
            ((r = n.contents[o]),
              (s +=
                '<li class="aw-lineitem">' +
                e(r, o, "contents", o === a - 1 ? "last" : "") +
                "</li>"));
        ((s += "</ul>"), (s += '<ul class="aw-default-tool">'));
        var c = "\u4E07\u8C61\u63D0\u9192";
        ((s +=
          '<li class="aw-lineitem stress tool-active-notify"><a class="aw-tool-item" href="#"><i class="anywhere-iconfont toolicon ring-icon">&#xe62e;</i><span class="toolwording">' +
          c +
          '</span><span class="activeNotifyCount">10</span><span class="actived-corner" data-service="activeNotify"></span></a><div class="aw-hover-tip stress" data-name="tool-active-notify">' +
          c +
          "</div>"),
          (s +=
            '<div class="active-notify-tooltip"><div class="active-notify-logo-wrapper"><i class="anywhere-iconfont active-notify-logo">&#xe62f;</i></div><i class="anywhere-iconfont active-notify-close">&#xe61e;</i><div class="active-notify-anchor"></div><div class="active-notify-content"><div class="active-notify-content-header"></div><div class="active-notify-content-detail"></div><a href="#" class="active-notify-content-check">\u67E5\u770B\u8BE6\u60C5</a></div></div></li>'));
        var l = "\u81EA\u52A9\u670D\u52A1",
          d = n.im.open ? "block" : "none";
        s +=
          '<li class="aw-lineitem stress tool-connect" style="display: ' +
          d +
          ';"><a class="aw-tool-item" href="#"><i class="anywhere-iconfont toolicon">&#xe628;</i><span class="toolwording">' +
          l +
          '</span><span class="msgCount"></span>' +
          (n.evaluation ? '<span class="evaluation-reminder">1</span>' : "") +
          '<span class="actived-corner" data-service="imDialogService"></span></a><div class="aw-hover-tip stress" data-name="tool-connect">' +
          l +
          "</div></li>";
        var u = "\u670D\u52A1\u8FFD\u8E2A",
          m = n.showServiceHistory ? "block" : "none";
        if (
          ((s +=
            '<li class="aw-lineitem stress tool-ser-history" style="display:' +
            m +
            ';"><a class="aw-tool-item" href="#"><i class="anywhere-iconfont toolicon">&#xe61a;</i><span class="toolwording">' +
            u +
            '</span><span class="red-point"></span><span class="actived-corner" data-service="serviceHistory"></span></a><div class="aw-hover-tip stress" data-name="tool-ser-history">' +
            u +
            "</div></li>"),
          n.toolbar)
        )
          for (var g in n.toolbar) s += t(g, n.toolbar[g]);
        ((s += "</ul>"),
          (s +=
            "aw-double11" === i
              ? '<img class="aw-logo aw-double11 aw-dragger" src="' +
                y.largeLogoD11 +
                '" alt="\u4E07\u8C61LOGO"/>'
              : '<img class="aw-logo aw-dragger" src="' +
                y.largeLogo +
                '" alt="\u4E07\u8C61LOGO"/>'),
          (s += '<div class="aw-anim-lge-logo"></div>'),
          (s += '<div class="aw-anim-small-logo"></div>'));
        var f = n.im && n.im.bubbleClose ? "none" : "block",
          h = "aw-double11" === i ? y.bubbleWrapperD11 : y.bubbleWrapper;
        return (s +=
          '<div class="aw-bubble-wrapper" style="display:' +
          f +
          ';"><div class="aw-bubble-text">' +
          ((n.im && n.im.bubble) || "\u731C\u4F60\u60F3\u95EE\uFF1A") +
          '</div><img class="aw-bubble-close"  src="assets/img/TB1OE0BLVXXXXaVXXXXXXXXXXXX-18-18.png" alt="\u4E07\u8C61\u53C9\u53C9" style="display:' +
          f +
          ';"/><img class="aw-bubble" src="' +
          h +
          '" alt="\u4E07\u8C61\u6C14\u6CE1" /></div>');
      },
    },
    _ = {
      isDragReady: !1,
      hasDragged: !1,
      dragoffset: { x: 0, y: 0 },
      checkPosMousedown: { x: 0, y: 0 },
      computePosition: function (e) {
        e = e || window.event;
        var t =
            (e.screenX || e.pageX || e.clientX) +
            (document.documentElement.scrollLeft
              ? document.documentElement.scrollLeft
              : document.body.scrollLeft),
          n =
            (e.screenY || e.pageY || e.clientY) +
            (document.documentElement.scrollTop
              ? document.documentElement.scrollTop
              : document.body.scrollTop);
        return { pageX: t, pageY: n };
      },
      getScreenWidthAndHeight: function () {
        return {
          width:
            window.innerWidth ||
            document.documentElement.clientWidth ||
            document.body.clientWidth,
          height:
            window.innerWidth ||
            document.documentElement.clientWidth ||
            document.body.clientWidth,
        };
      },
      mouseDownHandler: function (e, t, n, i) {
        var o = this;
        e = e || window.event;
        var a = e.srcElement || e.target;
        if ((m._trigger("dragStart"), i));
        else if (
          !a ||
          (!C.hasClass(a, N.DRAGGER_CLASS) &&
            a &&
            !C.hasClass(a.parentNode, N.DRAGGER_CLASS))
        )
          return;
        (C.halt(e), (o.isDragReady = !0));
        var r = o.computePosition(e);
        ((o.dragoffset.x =
          r.pageX - (i ? n.container.offsetLeft : t.offsetLeft)),
          (o.dragoffset.y =
            r.pageY - (i ? n.container.offsetTop : t.offsetTop)),
          (o.checkPosMousedown.x = e.clientX),
          (o.checkPosMousedown.y = e.clientY));
      },
      mouseMoveHandler: function (e, t, n, i) {
        var o = this;
        e = e || window.event;
        var a = { x: e.clientX, y: e.clientY },
          r =
            o.checkPosMousedown.x &&
            a.x &&
            Math.abs(o.checkPosMousedown.x - a.x) <= 1
              ? !1
              : !0,
          s =
            o.checkPosMousedown.y &&
            a.y &&
            Math.abs(o.checkPosMousedown.y - a.y) <= 1
              ? !1
              : !0;
        if ((r || s) && o.isDragReady) {
          var c = o.getScreenWidthAndHeight(),
            l = o.computePosition(e),
            d = i ? -30 : "small" === n.mode ? 50 : 120,
            u = l.pageY - o.dragoffset.y + (i ? -25 : 0),
            g = c.width - l.pageX + o.dragoffset.x - d,
            f = C.getWindowSize(),
            h = m.config,
            p = "small" === n.mode,
            y = {
              width: p ? h.entrySmallWidth : h.entryWidth,
              height: p ? h.entrySmallHeight : h.entryHeight,
            },
            w = f.width - y.width - 5,
            v = f.height - y.height + 100;
          (30 > u ? (u = 30) : u > v && (u = v),
            5 > g ? (g = 5) : g > w && (g = w));
          var b = i ? n.container : t;
          ((b.style.top = u + "px"),
            b.style.bottom && (b.style.bottom = ""),
            (b.style.right = g + "px"),
            (o.hasDragged = !0),
            C.find(
              t,
              function (e) {
                return !!(e && e.className && e.className.match(/aw-logo/));
              },
              function (e) {
                e.style.cursor = "move";
              },
            ),
            (_.isDragging = !0));
        }
      },
      mouseUpHandler: function (e, t, n, i) {
        var o = this;
        if (((o.isDragReady = !1), m._trigger("dragStop"), o.hasDragged)) {
          ((_.hasDraged = !0),
            setTimeout(function () {
              _.hasDraged = !1;
            }, 60));
          var r = { pos: {} };
          ((r.pos.x = e && e.clientX ? e.clientX : ""),
            (r.pos.y = e && e.clientY ? e.clientY : ""),
            C.recordAction({
              actionType: "dragAnywhere",
              actionDescription: "\u62D6\u52A8\u670D\u52A1\u7A97",
              extraData: C.mixin(a(n), r),
            }),
            (o.hasDragged = !1));
          var s = i ? n.container : t;
          (C.find(
            s,
            function (e) {
              return !!(e && e.className && e.className.match(/aw-logo/));
            },
            function (e) {
              e.style.cursor = "pointer";
            },
          ),
            (_.isDragging = !1));
        }
      },
    };
  _.init = function (e, t, n) {
    var i = this;
    C.bind(e, "mousedown", function (o) {
      i.mouseDownHandler(o, e, t, n);
    });
    var o = n ? e : document;
    (C.bind(o, "mouseup", function (o) {
      i.mouseUpHandler(o, e, t, n);
    }),
      C.bind(o, "mousemove", function (o) {
        i.mouseMoveHandler(o, e, t, n);
      }));
  };
  var k,
    S = [],
    E = "bluegirl",
    R = 0,
    X = { ROBOT: "robot", OCS: "ocs" },
    W = new RegExp("(\\s|^)" + N.ITEM_CLASS + "(\\s|$)");
  ((c.prototype = {
    _isSpecialUrl: function (e) {
      if (!e) return !1;
      var t = /help-.*\.htm/i,
        n = e.match(t),
        i = !1,
        o = this;
      if (n && n.length > 0) {
        var a = n[0];
        try {
          var r,
            s = a.substring(a.indexOf("help-") + 5, a.indexOf(".htm")),
            c = o.data.helpIds,
            l = !1;
          for (r in c) {
            var d = c[r];
            if (s.toString() === d.toString()) {
              l = !0;
              break;
            }
          }
          l && (i = !0);
        } catch (u) {
          C.error("invalid url of open idalog " + u.message);
        }
      }
      return i;
    },
    _renderDialog: function (e, t) {
      var n = this;
      ((n.dialog = document.createElement("div")),
        (n.dialogInner = document.createElement("iframe")),
        n.dialogInner.setAttribute("src", C.makeUrl(n.dialogUrl, e)),
        t &&
          (n.dialogInner.setAttribute("onload", "anywhereDialogload();"),
          (window.anywhereDialogload = function () {
            n.isDialogInnerLoading &&
              ((n.dialog.style.display = "none"),
              (n.isDialogInnerLoading = !1));
          })));
      var i = N.getDifferentResolutionClass();
      ("small" === n.mode
        ? C.addClass(n.dialog, N.DIALOG_WRAPPER_SMALL_CLASS + " " + i)
        : C.addClass(n.dialog, N.DIALOG_WRAPPER_CLASS + " " + i),
        C.addClass(n.dialogInner, N.DIALOG_CLASS + " " + i),
        n.dialog.appendChild(n.dialogInner),
        n.container.appendChild(n.dialog),
        t && (n.isDialogInnerLoading = !0));
    },
    updateMsgCount: function (e) {
      var t = this;
      C.find(
        this.container,
        function (e) {
          return !!(e && e.className && e.className.match("msgCount"));
        },
        function (n) {
          e
            ? ((n.innerText = t.unreadedOcsCount = 0),
              (n.style.display = "none"))
            : (t.unreadedOcsCount++,
              (n.style.display = "block"),
              (n.innerText = t.unreadedOcsCount));
        },
      );
    },
    trigger: function (e, t) {
      var n = this,
        i = function (e, t) {
          ("more" === e.type && (e = C.mixin(e, { name: "" })),
            n.showDialog(e, t));
        },
        o = function (e) {
          if (!e.options || !e.options.linkUri)
            return void C.error("could not found link uri on " + e.name);
          var t = e.options,
            i = C.makeUrl(t.linkUri, a(n), !0);
          C.openWindow(i, t.windowTitle || "");
        },
        r = { global: i, more: i, link: o, knowledge: i, selfService: i };
      e
        ? r[e.type]
          ? r[e.type](e, t)
          : C.error("could not found action type: " + e.type)
        : C.error("item is empty");
    },
    switchMode: function (e, t, n) {
      var i = this;
      i.mode != e && ((i.mode = e), D.switchMode(i.container, e, t, n, i));
    },
    switchLogo: function () {
      var e = this;
      C.find(
        e.container,
        function (e) {
          return !!(e && e.className && e.className.match("aw-logo"));
        },
        function (t) {
          "small" !== e.mode &&
            ("aw-double11" === e.theme
              ? t.setAttribute("src", y.largeLogoD11)
              : e.isOpenDialog
                ? t.setAttribute("src", y.largeMoveLogo)
                : t.setAttribute("src", y.largeLogo));
        },
      );
    },
    openDialog: function (e, t) {
      var n,
        i =
          this.data.abtest && "link" === this.data.abtest.openOutKnowledge
            ? !0
            : !1,
        o = "",
        r = "",
        c = {},
        l = this,
        d = "firstAnswer",
        u = "serviceHistory",
        m = "activeNotify",
        g = "knowledge",
        f = e.isFromToolBtn;
      if ("object" !== ("undefined" == typeof e ? "undefined" : _typeof(e)))
        return void C.error("open dialog params is not json format");
      if (
        !(
          e.kid ||
          e.url ||
          e.isFirstAnswer ||
          e.isServiceHistory ||
          e.isActiveNotify
        )
      )
        return void C.error("question params kid or url is empty");
      if (i || l._isSpecialUrl(e.url)) {
        var h = e.url,
          p = /(http|https)/i;
        return (
          (h = p.test(h) ? h : location.protocol + h),
          window.open(h, "_blank"),
          void C.recordAction({
            actionType: "openExternalLink",
            actionDescription: "\u6253\u5F00\u5916\u94FE",
            actionAttrValue: "link",
            actionAttrDescription: "\u5916\u94FE\u7C7B\u578B",
            extraData: C.mixin(a(l), this.data),
          })
        );
      }
      if (
        ((l.isOpenDialog = !0),
        l.switchLogo(),
        (o = e.isFirstAnswer
          ? d
          : e.isServiceHistory
            ? u
            : e.isActiveNotify
              ? m
              : g),
        (r =
          o === d
            ? e.isBubbleTrigger
              ? this.data.im.bubbleContent
              : this.data.im.imFirstAnswer
            : o === u
              ? "serviceHistory"
              : o === m
                ? "activeNotify"
                : "delayShow"),
        (c =
          o === d
            ? { name: r }
            : { name: r, kid: e.kid, mappingUrl: e.url, isExternal: 1 }),
        (c.resoClass =
          "lowreso-dialog" === N.getDifferentResolutionClass()
            ? ""
            : "highreso-dialog"),
        !f)
      ) {
        var y = o === d && e.isBubbleTrigger ? "bubble" : o;
        C.recordAction({
          actionType: "openExternalLink",
          actionDescription: "\u6253\u5F00\u5916\u94FE",
          actionAttrValue: y,
          actionAttrDescription: "\u5916\u94FE\u7C7B\u578B",
          extraData: C.mixin(a(l), this.data),
        });
      }
      var w =
          this.currentActiveService === d || this.currentActiveService === g
            ? "imDialogService"
            : this.currentActiveService,
        v = o === d || o === g ? "imDialogService" : o;
      if (
        (o === m && "all" !== e.msgId && (v = "imDialogService"),
        "imDialogService" === v && l.updateMsgCount(!0),
        C.find(
          l.container,
          function (e) {
            return !!(e && e.className && e.className.match(/actived-corner/));
          },
          function (e) {
            setTimeout(function () {
              e.style.display =
                e.getAttribute("data-service") !== v ? "none" : "block";
            }, 300);
          },
        ),
        v !== w && w)
      )
        return (
          this.closeDialog({}, function () {
            l.openDialog(e);
          }),
          void (this.currentActiveService = v)
        );
      this.currentActiveService = v;
      var b = C.mixin(a(this), {
        type: o,
        name: r,
        theme: this.getTheme(),
        options: C.mixin(c, this.params),
        trackerToken: C.trackerToken,
        isMappingId: o === g ? 1 : 0,
        userId: this.data.userId || "",
        notice: this.data.notice || {},
        bu: (this.data.im && this.data.im.robotKnowledgeBu) || "",
        wanxiangFlag: this.data.wanxiangFlag || "",
        showServiceHistory: this.data.showServiceHistory || !1,
        sayno: this.data.sayno || !1,
        subUserId: this.data.subUserId || "",
        mode: this.mode || "",
        msgId: (e && e.msgId) || "all",
        templateId: (e && e.templateId) || "",
        remindSubType: (e && e.remindSubType) || "",
        evaluation: this.data.evaluation,
      });
      if (
        (o === d &&
          C.find(
            l.container,
            function (e) {
              return !!(
                e &&
                e.className &&
                e.className.match(/evaluation-reminder/)
              );
            },
            function (e) {
              ((e.style.display = "none"), (l.data.evaluation = !1));
            },
          ),
        l.isDialogInnerLoading &&
          ((l.isDialogInnerLoading = !1), l.destroyPreloadDialog()),
        this.dialog)
      ) {
        if (
          ((b.im = this.data.im || ""),
          (b.anywhereContents = this.data.contents || "[]"),
          "firstAnswer" === o)
        ) {
          if (
            ((n = l.dialog.style.display),
            this.resumeBtn &&
              "none" === n &&
              D.hideResumeBtn(l.resumeBtn, function () {
                l.resumeBtn.style.display = "none";
              }),
            this.dialogId)
          ) {
            var n = l.dialog.style.display;
            return void (
              this.resumeBtn &&
              "none" === n &&
              ((this.dialog.style.display = "block"),
              D.showDialog(l.dialogInner, null, l))
            );
          }
          return (
            (this.dialog.style.display = "block"),
            D.showDialog(l.dialogInner, null, l),
            (this.dialogId = d),
            void s(this, "refreshAWDialog", b)
          );
        }
        var I = "open_" + (e.kid || "");
        (this.dialogId !== "open_" + I && s(this, "refreshAWDialog", b),
          this.dialogId ||
            ((this.dialog.style.display = "block"),
            D.showDialog(l.dialogInner, null, l)),
          this.resetTriggerNode());
      } else
        (C.isDebug && (b.debug = 1),
          l._renderDialog(b, !1),
          setTimeout(function () {
            D.showDialog(l.dialogInner, null, l);
          }, 250));
      ((this.dialogId = "firstAnswer" === o ? "firstAnswer" : "open_" + e.kid),
        (n = l.dialog.style.display),
        this.dialog && (this.dialog.style.display = "block"),
        this.resumeBtn &&
          "none" === n &&
          D.hideResumeBtn(l.resumeBtn, function () {
            ((l.resumeBtn.style.display = "none"),
              D.showDialog(l.dialogInner, null, l));
          }));
    },
    showDialog: function (e, t) {
      var n = this;
      ((n.isOpenDialog = !0),
        n.updateMsgCount(!0),
        n.switchLogo(),
        n.isDialogInnerLoading &&
          ((n.isDialogInnerLoading = !1), n.destroyPreloadDialog()));
      var i = "imDialogService";
      if (
        (C.find(
          n.container,
          function (e) {
            return !!(e && e.className && e.className.match(/actived-corner/));
          },
          function (e) {
            setTimeout(function () {
              e.style.display =
                e.getAttribute("data-service") !== i ? "none" : "block";
            }, 300);
          },
        ),
        "serviceHistory" === this.currentActiveService)
      )
        return (
          this.closeDialog({}, function () {
            n.showDialog(e, t);
          }),
          void (this.currentActiveService = i)
        );
      if (((this.currentActiveService = i), e)) {
        var o = C.mixin(a(this), {
          type: "knowledge" === e.type ? "knowledge-to-robot" : e.type,
          name: e.name,
          theme: this.getTheme(),
          options: C.mixin(e.options, this.params),
          trackerToken: C.trackerToken,
          isMappingId: 0,
          userId: this.data.userId || "",
          notice: this.data.notice || {},
          bu: (this.data.im && this.data.im.robotKnowledgeBu) || "",
          wanxiangFlag: this.data.wanxiangFlag || "",
          showServiceHistory: this.data.showServiceHistory || !1,
          sayno: this.data.sayno || !1,
          subUserId: this.data.subUserId || "",
          mode: this.mode || "",
        });
        ((o.options.resoClass =
          "lowreso-dialog" === N.getDifferentResolutionClass()
            ? ""
            : "highreso-dialog"),
          (o.options.isExternal = 0),
          this.dialog
            ? ((o.im = this.data.im || ""),
              (o.anywhereContents = this.data.contents || "[]"),
              this.dialogId !== e.awId && s(this, "refreshAWDialog", o),
              this.dialogId ||
                ((this.dialog.style.display = "block"),
                D.showDialog(n.dialogInner, null, n)))
            : (C.isDebug && (o.debug = 1),
              n._renderDialog(o, !1),
              setTimeout(function () {
                D.showDialog(n.dialogInner, null, n);
              }, 250)),
          (this.dialogId = e.awId));
      }
      var r = this.dialog.style.display;
      if (
        (this.dialog && (this.dialog.style.display = "block"),
        this.resumeBtn && "none" === r)
      ) {
        if ("small" === n.mode) {
          var c = n.resumeBtn.getAttribute("class");
          -1 === c.indexOf("small") &&
            (n.resumeBtn.setAttribute("class", c + " small"),
            (n.resumeBtn.style.right = n.logoWidth - 10 + "px"));
        }
        D.hideResumeBtn(n.resumeBtn, function () {
          ((n.resumeBtn.style.display = "none"),
            D.showDialog(n.dialogInner, null, n));
        });
      }
      t && this.activeTriggerNode(t.parentNode);
    },
    createDialog: function () {
      var e = this,
        t = C.mixin(a(this), {
          type: "preload",
          name: "",
          theme: this.getTheme(),
          options: C.mixin(
            {
              resoClass:
                "lowreso-dialog" === N.getDifferentResolutionClass()
                  ? ""
                  : "highreso-dialog",
            },
            this.params,
          ),
          trackerToken: C.trackerToken,
          isMappingId: 0,
          userId: this.data.userId || "",
          notice: this.data.notice || {},
          bu: (this.data.im && this.data.im.robotKnowledgeBu) || "",
          wanxiangFlag: this.data.wanxiangFlag || "",
          showServiceHistory: this.data.showServiceHistory || !1,
          sayno: this.data.sayno || !1,
          subUserId: this.data.subUserId || "",
          mode: this.mode || "",
        });
      e._renderDialog(t, !0);
    },
    activeTriggerNode: function (e) {
      e && C.addClass(e, "active");
    },
    resetTriggerNode: function () {
      var e,
        t,
        n = this.triggerNode;
      for (e = 0, t = n.length; t > e; e += 1)
        C.removeClass(n[e].parentNode, "active");
    },
    closeDialog: function (e, t) {
      var n = this;
      if (
        ((this.isOpenDialog = !1),
        (this.currentActiveService = void 0),
        n.switchLogo(),
        C.find(
          n.container,
          function (e) {
            return !!(e && e.className && e.className.match(/actived-corner/));
          },
          function (e) {
            e.style.display = "none";
          },
        ),
        this.dialog &&
          D.closeDialog(n.dialogInner, function () {
            n.dialog && ((n.dialog.style.display = "none"), t && t());
          }),
        e && e.options && e.options.resumeBtn)
      ) {
        if (this.resumeBtn) this.resumeBtn.style.display = "block";
        else {
          this.resumeBtn = document.createElement("div");
          var i = "small" === n.mode ? "small" : "";
          (C.addClass(this.resumeBtn, N.RESUME_BTN_CLASS + " " + i),
            C.addClass(this.resumeBtn, N.getDifferentResolutionClass()),
            (this.resumeBtn.innerHTML =
              '<i class="anywhere-iconfont">&#xe626;</i>'),
            this.container.appendChild(this.resumeBtn),
            C.bind(this.resumeBtn, "click", function () {
              (n.showDialog(),
                C.recordAction({
                  actionType: "expandDialog",
                  actionDescription:
                    "\u5C55\u5F00\u7A97\u53E3(\u70B9\u51FB\u5C55\u5F00\u6309\u94AE)",
                  extraData: C.mixin(a(n), n.data),
                }));
            }));
        }
        ((this.resumeBtn.style.right =
          "small" === n.mode ? n.logoWidth - 2 + "px" : "118px"),
          D.showResumeBtn(n.resumeBtn, D.defaultTimes));
      } else
        (this.resumeBtn && (this.resumeBtn.style.display = "none"),
          this.resetTriggerNode(),
          (this.dialogId = ""));
    },
    destroyPreloadDialog: function () {
      (this.dialog && this.dialog.parentNode.removeChild(this.dialog),
        (this.dialog = null),
        (this.dialogInner = null));
    },
    destroyDialog: function () {
      (this.closeDialog(),
        this.dialog && this.dialog.parentNode.removeChild(this.dialog),
        this.resumeBtn && this.resumeBtn.parentNode.removeChild(this.resumeBtn),
        (this.dialog = null),
        (this.dialogInner = null),
        (this.resumeBtn = null));
    },
    setTheme: function (e) {
      return (
        this.theme && C.removeClass(this.container, this.theme),
        C.hasClass(this.container, N.WRAPPER_CLASS) ||
          C.addClass(this.container, N.WRAPPER_CLASS),
        (this.theme = e),
        C.addClass(this.container, this.theme),
        this
      );
    },
    getTheme: function () {
      return this.theme;
    },
    moveTo: function (e, t) {
      var i;
      return (
        "auto" === e && ((i = n(this)), (e = i.top), (t = i.right)),
        e && (this.container.style.top = e + "px"),
        t && (this.container.style.right = t + "px"),
        this
      );
    },
    refresh: function (e, t) {
      function n(e, t) {
        var n = C.mixin({ target: 1 }, a(w));
        C.jsonp(
          f.getUserStateInfo,
          n,
          function (n) {
            if (n && n.success && n.data) {
              var i = t;
              ((i.data.requestId = n.data.requestId || ""),
                (i.data.userId = n.data.userId || ""),
                (i.data.sayno = n.data.sayno || !1),
                (i.data.showServiceHistory = n.data.showServiceHistory),
                (i.data.apushConfig = n.data.apushConfig),
                (i.data.unreadMessageDTO = n.data.unreadMessageDTO),
                o(e, i));
            } else o(e, t);
          },
          function () {
            (C.error("fail to fetch user state info ....."), o(e, t));
          },
        );
      }
      function o(e, t) {
        C.jsonp(
          f.getProblemKnowledge,
          v,
          function (n) {
            var i = n.data.contents || [];
            t.data.contents = i;
            var o = t.data.webSwitch;
            o && o.surveyCardOpen ? s(e, t) : l(e, t);
          },
          function () {
            s(e, t);
          },
        );
      }
      function s(e, t) {
        var n = v,
          i = n.bizCode,
          o = n.sourceId,
          a = n.from;
        C.jsonp(
          f.getAISurveyCardCount,
          { bizCode: i, sourceId: o, from: a },
          function (n) {
            (n.success && n.data > 0 && (t.data.evaluation = !0), l(e, t));
          },
          function () {
            l(e, t);
          },
        );
      }
      function c(e) {
        C.jsonp(
          f.getAnywhereContentCenter,
          e,
          function (t) {
            t.success && t.data
              ? n(e, t)
              : (g(
                  "response backup anywhere content data has error or wrnog format",
                ),
                h());
          },
          function (e) {
            (g("failed to fetch backup anywhere content data, caused by " + e),
              h());
          },
        );
      }
      function l(e, t) {
        (d(t.data), u(t.data), t.data.theme && w.setTheme(t.data.theme));
        var n = {
          actionType: "getAnywhereContent",
          actionDescription: "\u670D\u52A1\u7A97\u66DD\u5149",
        };
        ((n.extraData = C.mixin(e, t.data)),
          (n.extraData.requestUrl = f.getAnywhereContent),
          (n.extraData.screen = N.getScreenWidthHeight()),
          C.recordAction(n),
          h());
        for (
          var i = (t.data && t.data.contents) || [], o = !1, r = "", s = 0;
          s < i.length;
          s++
        ) {
          var c = i[s].type;
          if ("global" === c) {
            ((o = !0), (r = i[s].options.kid));
            break;
          }
        }
        if (t.data && t.data.apushConfig && t.data.apushConfig.connect) {
          var l = t.data.apushConfig.url;
          l &&
            (C.isLowerAndEqualIE8() || p(l),
            C.recordAction({
              actionType: "initApushConnect",
              actionDescription: "\u5EFA\u7ACBApush\u8FDE\u63A5",
              extraData: a(w),
            }));
        }
        var m = t.data.unreadMessageDTO;
        if (m && m.unreadMsgCount > 0) {
          var g = {},
            y = m.strongRemindInfo;
          (y && y.strongTitle
            ? ((g.msgId = y.msgId),
              (g.templateId = y.templateId),
              (g.strongTitle = y.strongTitle),
              (g.strongContent = y.strongContent),
              (g.remindType = 2))
            : (g.remindType = 1),
            (g.unreadCount = m.unreadMsgCount),
            (g.unreadMsgIds = m.msgIds),
            w.showActiveNotifyTip(g, !0));
        }
        o &&
          C.recordAction({
            actionType: "globalContentShow",
            actionDescription: "\u5168\u5C40\u5185\u5BB9\u66DD\u5149",
            actionAttrValue: r,
            actionAttrDescription: "\u5BF9\u5E94ID",
            extraData: n.extraData,
          });
      }
      function d(e) {
        ((w.data = e),
          w.isHidden && (w.container.style.display = "none"),
          (w.container.innerHTML = N.content(e, w.theme)),
          (w.triggerNode = []),
          (w.requestId = e.requestId || "N/A"));
      }
      function u(e) {
        var t = e.im.bubble,
          n = e.im.bubbleClose,
          i = "\u70B9\u6211\u5C55\u5F00\u5594\uFF5E",
          o = "\u70B9\u6211\u6536\u8D77\u5594\uFF5E",
          r = w.data.im.miniDialog,
          s = !1,
          c = n,
          l = N.getDifferentResolutionClass();
        ((w.mode = "normal"), (w.dodgeAWContentHeight = 0));
        for (var d in e.contents) {
          w.dodgeAWContentHeight ||
            (w.dodgeAWContentHeight = e.contents.length);
          var u = e.contents[d].name,
            g = u ? u.length : 0,
            h = 20,
            p = g > 0 ? Math.ceil(g / 8) : 1;
          ((h += 18 * p), (w.dodgeAWContentHeight += h));
        }
        var y = C.findChildByClass(w.container, "aw-window");
        (C.applyMiniDialog(r) &&
          ((w.container.style.opacity = 0),
          w.switchMode(
            "small",
            function () {
              ((s = !1),
                (w.mode = "small"),
                C.addClass(y, "small"),
                C.addClass(w.container, "small"),
                w.resumeBtn && C.addClass(w.resumeBtn, l),
                (w.container.style.opacity = 1));
            },
            !0,
          )),
          C.addClass(y, l),
          C.find(
            w.container,
            function (e) {
              return !!(e && e.className && e.className.match(W));
            },
            m,
          ),
          C.find(
            w.container,
            function (e) {
              return !!(
                e &&
                e.className &&
                e.className.match(/active-notify-tooltip/)
              );
            },
            function (e) {
              C.bind(e, "click", function (e) {
                C.halt(e);
              });
            },
          ),
          C.find(
            w.container,
            function (e) {
              return !!(
                e &&
                e.className &&
                e.className.match(/active-notify-close/)
              );
            },
            function (e) {
              C.bind(e, "click", function (t) {
                (C.halt(t), w.clearActiveNotifyTip(!0));
                var n = e.parentNode,
                  i = n.getAttribute("data-msgId"),
                  o = n.getAttribute("data-templateId"),
                  r = n.getAttribute("data-remindSubType"),
                  s = n.getAttribute("data-sourcerequestId");
                (C.jsonp(
                  f.closeRemind,
                  C.mixin({ msgId: i }, a(w)),
                  function () {},
                ),
                  1 == r &&
                    (C.jsonp(f.reconnTimeoutRemindClose, {
                      bizCode: w.bizCode,
                      closeType: "clickClose",
                      requestId: w.requestId,
                    }),
                    C.recordAction({
                      actionType: "clearFcrActivity",
                      actionDescription:
                        "\u6E05\u9664\u65AD\u7EBF\u91CD\u8FDE\u63D0\u9192\u6D6E\u7A97",
                      actionAttrValue: "clickClose",
                      actionAttrDescription: "\b\u89E6\u53D1\u539F\u56E0",
                      extraData: C.mixin(
                        {
                          actionAttrValue2: s,
                          actionAttrDescription2: "\b\u5C55\u73B0\u6765\u6E90",
                          actionAttrValue3: w.requestId,
                          actionAttrDescription3: "\b\u5173\u95ED\u6765\u6E90",
                        },
                        a(w),
                      ),
                    })),
                  C.recordAction({
                    actionType: "clickStrongNotifyClose",
                    actionDescription:
                      "\u70B9\u51FB\u5F3A\u63D0\u9192\u5173\u95ED",
                    actionAttrValue: o,
                    actionAttrDescription: "templateId",
                    extraData: a(w),
                    realtime: !0,
                    realtimeData: C.mixin(
                      { userId: w.data.userId || "", msgId: i, templateId: o },
                      a(w),
                    ),
                  }));
              });
            },
          ),
          C.find(
            w.container,
            function (e) {
              return !!(
                e &&
                e.className &&
                e.className.match(/active-notify-content-check/)
              );
            },
            function (e) {
              C.bind(e, "click", function (t) {
                if ((C.halt(t), "activeNotify" !== w.currentActiveService)) {
                  w.clearActiveNotifyTip();
                  var n = e.parentNode.parentNode,
                    i = n.getAttribute("data-msgId"),
                    o = n.getAttribute("data-templateId"),
                    r = n.getAttribute("data-remindSubType"),
                    s = n.getAttribute("data-sourcerequestId");
                  (w.openDialog({
                    isFirstAnswer: !1,
                    isActiveNotify: !0,
                    isFromToolBtn: !0,
                    msgId: i,
                    templateId: o,
                    remindSubType: r,
                  }),
                    C.recordAction({
                      actionType: "clickStrongNotifyDetail",
                      actionDescription:
                        "\u70B9\u51FB\u5F3A\u63D0\u9192\u67E5\u770B\u8BE6\u60C5",
                      actionAttrValue: o,
                      actionAttrDescription: "templateId",
                      extraData: a(w),
                      realtime: !0,
                      realtimeData: C.mixin(
                        {
                          userId: w.data.userId || "",
                          msgId: i,
                          templateId: o,
                          remindSubType: r,
                        },
                        a(w),
                      ),
                    }),
                    1 == r &&
                      C.recordAction({
                        actionType: "clickFcrActivity",
                        actionDescription:
                          "\u70B9\u51FB\u65AD\u7EBF\u91CD\u8FDE\u63D0\u9192\u6D6E\u7A97",
                        actionAttrValue: s,
                        actionAttrDescription: "\b\u5C55\u73B0\u6765\u6E90",
                        extraData: C.mixin(
                          {
                            actionAttrValue2: s === w.requestId,
                            actionAttrDescription2:
                              "\u662F\u5426\u5F53\u524D\u9875\u9762\u8FDB\u5165",
                          },
                          a(w),
                        ),
                      }));
                }
              });
            },
          ),
          C.find(
            w.container,
            function (e) {
              return !!(
                e &&
                e.className &&
                e.className.match(/aw-bubble-wrapper/)
              );
            },
            function (t) {
              if (c) return void (t.style.display = "none");
              C.bind(t, "click", function (n) {
                n = n || window.event;
                var i = n.srcElement || n.target;
                if (
                  (!i || !C.hasClass(i, "aw-bubble-close")) &&
                  e.im &&
                  e.im.bubbleContent
                ) {
                  (w.openDialog({ isFirstAnswer: !0, isBubbleTrigger: !0 }),
                    (t.style.display = "none"));
                  var o = C.mixin(
                    {
                      bubble: e.im.bubble,
                      bubbleContent: e.im.bubbleContent || "",
                    },
                    a(w),
                  );
                  C.jsonp(f.closeImBubble, o, function () {});
                  var r = {
                    actionType: "clickBubbleOpen",
                    actionDescription:
                      "\u70B9\u51FB\u6C14\u6CE1\u6253\u5F00\u7A97\uFF0C\u5173\u95ED\u6CE1",
                    actionAttrValue:
                      e.abtest && e.abtest.bubbleType
                        ? e.abtest.bubbleType
                        : -1,
                    actionAttrDescription: "abtest.bubbleType",
                  };
                  ((r.extraData = C.mixin(a(w), e)),
                    (r.extraData.requestUrl = f.closeImBubble),
                    C.recordAction(r));
                }
              });
              var n = C.findChildByClass(t, "aw-bubble-close");
              C.bind(n, "click", function (i) {
                ((t.style.display = "none"),
                  (n.style.display = "none"),
                  (c = !0));
                var o = C.mixin(
                  {
                    bubble: e.im.bubble,
                    bubbleContent: e.im.bubbleContent || "",
                  },
                  a(w),
                );
                C.jsonp(f.closeImBubble, o, function () {});
                var r = {
                  actionType: "closeImBubble",
                  actionDescription: "\u5173\u95ED\u6C14\u6CE1",
                };
                ((r.extraData = C.mixin(a(w), e)),
                  (r.extraData.requestUrl = f.closeImBubble),
                  C.recordAction(r));
              });
            },
          ),
          C.find(
            w.container,
            function (e) {
              return !!(e && e.className && e.className.match(/aw-logo/));
            },
            function (n) {
              function r() {
                if (!s && !_.hasDraged) {
                  if (((s = !0), "normal" === w.mode)) {
                    (w.switchMode("small", function () {
                      s = !1;
                    }),
                      (w.mode = "small"),
                      C.addClass(y, "small"),
                      C.addClass(w.container, "small"));
                    var t = n.parentNode,
                      r = t.nextSibling;
                    if (r) {
                      var c = r.getAttribute("class");
                      -1 === c.indexOf("small") &&
                        r.setAttribute("class", c + " small");
                    }
                    if (w.resumeBtn) {
                      var u = w.resumeBtn.getAttribute("class");
                      -1 === u.indexOf("small") &&
                        w.resumeBtn.setAttribute("class", u + " small");
                    }
                    (l && (d.innerHTML = i), C.setMiniDialog(!0));
                  } else {
                    (w.switchMode("normal", function () {
                      s = !1;
                    }),
                      (w.mode = "normal"),
                      C.removeClass(y, "small"),
                      C.removeClass(w.container, "small"));
                    var t = n.parentNode,
                      r = t.nextSibling;
                    if (r) {
                      var c = r.getAttribute("class");
                      -1 !== c.indexOf("small") &&
                        r.setAttribute("class", c.replace("small", ""));
                    }
                    if (w.resumeBtn) {
                      var u = w.resumeBtn.getAttribute("class");
                      -1 !== u.indexOf("small") &&
                        w.resumeBtn.setAttribute(
                          "class",
                          u.replace("small", ""),
                        );
                    }
                    (l && (d.innerHTML = o), C.setMiniDialog(!1));
                  }
                  var m = {
                    actionType: "clickLogo",
                    actionDescription: "\u70B9\u51FBlogo",
                    actionAttrValue: w.mode,
                    actionAttrDescription:
                      "\u5207\u6362\u7ED3\u679C\u72B6\u6001",
                  };
                  ((m.extraData = C.mixin(a(w), e)), C.recordAction(m));
                }
              }
              (C.find(
                w.container,
                function (e) {
                  return !!(
                    e &&
                    e.className &&
                    e.className.match("aw-anim-lge-logo")
                  );
                },
                function (e) {
                  C.find(
                    w.container,
                    function (e) {
                      return !!(
                        e &&
                        e.className &&
                        e.className.match("aw-anim-small-logo")
                      );
                    },
                    function (t) {
                      (C.bind(e, "click", function (e) {
                        ("aw-double11" !== w.theme &&
                          D.setupAutoAnim(w.container, w),
                          r());
                      }),
                        C.bind(t, "click", function (e) {
                          ("aw-double11" !== w.theme &&
                            D.setupAutoAnim(w.container, w),
                            r());
                        }),
                        "aw-double11" !== w.theme &&
                          D.setupAutoAnim(w.container, w));
                    },
                  );
                },
              ),
                C.bind(n, "click", function (e) {
                  r();
                }));
              var l = C.findChildByClass(n.parentNode, "aw-bubble-wrapper"),
                d = l ? C.findChildByClass(l, "aw-bubble-text") : null;
              (C.bind(n, "mouseenter", function (e) {
                ("none" === l.style.display && (l.style.display = "block"),
                  (d.innerHTML = "small" === w.mode ? i : o));
              }),
                C.bind(n, "mouseleave", function (e) {
                  l &&
                    ("block" === l.style.display &&
                      c &&
                      (l.style.display = "none"),
                    (d.innerText = t));
                }));
            },
          ),
          C.find(
            w.container,
            function (e) {
              return !!(
                e &&
                e.className &&
                e.className.match(
                  /tool-connect|tool-ser-history|tool-active-notify/,
                )
              );
            },
            function (t) {
              var n = t.getAttribute("class"),
                i = !1,
                o = !1;
              (C.bind(t, "click", function (i) {
                if (
                  (C.halt(i),
                  !(
                    ("imDialogService" === w.currentActiveService &&
                      -1 !== n.indexOf("tool-connect")) ||
                    ("activeNotify" === w.currentActiveService &&
                      -1 !== n.indexOf("tool-active-notify")) ||
                    ("serviceHistory" === w.currentActiveService &&
                      -1 !== n.indexOf("tool-ser-history"))
                  ))
                ) {
                  var r = { actionType: "", actionDescription: "" };
                  if (
                    (-1 !== n.indexOf("tool-connect")
                      ? (w.openDialog({ isFirstAnswer: !0, isFromToolBtn: !0 }),
                        (r = {
                          actionType: "clickConnect",
                          actionDescription:
                            "\u70B9\u51FB\u53EC\u5524\u5BA2\u670D",
                        }))
                      : -1 !== n.indexOf("tool-active-notify")
                        ? (w.clearActiveNotifyTip(),
                          w.openDialog({
                            isFirstAnswer: !1,
                            isActiveNotify: !0,
                            isFromToolBtn: !0,
                            msgId: "all",
                          }),
                          (r = {
                            actionType: "clickToolActiveNotify",
                            actionDescription:
                              "\u70B9\u51FB\u4E3B\u52A8\u63D0\u9192\u5DE5\u5177",
                          }))
                        : -1 !== n.indexOf("tool-ser-history") &&
                          (w.openDialog({
                            isFirstAnswer: !1,
                            isServiceHistory: !0,
                            isFromToolBtn: !0,
                          }),
                          (r = {
                            actionType: "clickToolServiceHistory",
                            actionDescription:
                              "\u70B9\u51FB\u670D\u52A1\u8BB0\u5F55\u5DE5\u5177",
                          })),
                    (r.extraData = C.mixin(a(w), e)),
                    C.recordAction(r),
                    "small" === w.mode && !o)
                  ) {
                    var s = C.findChildByClass(t, "aw-hover-tip");
                    ((o = !0),
                      D.hideTooltip(s, function () {
                        ((s.style.display = "none"), (o = !1));
                      }));
                  }
                }
              }),
                C.bind(t, "mouseenter", function () {
                  if ("small" === w.mode && !i) {
                    if (
                      -1 !== n.indexOf("tool-active-notify") &&
                      w.isStrongActvieNotifyShow
                    )
                      return;
                    var e = C.findChildByClass(t, "aw-hover-tip"),
                      o = t.getAttribute("class");
                    if (
                      (-1 === o.indexOf("small") &&
                        (t.setAttribute("class", o + " small"),
                        (e.style.right = w.logoWidth - 8 + "px")),
                      (e.style.display = "block"),
                      (i = !0),
                      (w.resumeBtn && "none" !== w.resumeBtn.style.display) ||
                        w.isOpenDialog)
                    )
                      return void (i = !1);
                    var a = "connectToolHideTipId" + n,
                      r = "connectToolHideTipId" + n;
                    (clearTimeout(w[a]),
                      clearTimeout(w[r]),
                      (w[a] = setTimeout(function () {
                        D.showTooltip(e, w, function () {
                          i = !1;
                        });
                      }, R)));
                  }
                }),
                C.bind(t, "mouseleave", function () {
                  if ("small" === w.mode && !o) {
                    var e = C.findChildByClass(t, "aw-hover-tip"),
                      i = t.getAttribute("class");
                    if (
                      (-1 !== i.indexOf("small") &&
                        t.setAttribute("class", i.replace("small", "")),
                      (o = !0),
                      (w.resumeBtn && "none" !== w.resumeBtn.style.display) ||
                        w.isOpenDialog)
                    )
                      return ((e.style.display = "none"), void (o = !1));
                    var a = "connectToolHideTipId" + n,
                      r = "connectToolHideTipId" + n;
                    (clearTimeout(w[a]),
                      clearTimeout(w[r]),
                      (w[r] = setTimeout(function () {
                        D.hideTooltip(e, function () {
                          ((e.style.display = "none"), (o = !1));
                        });
                      }, R)));
                  }
                }));
            },
          ),
          C.find(
            w.container,
            function (e) {
              return !!(e && e.className && e.className.match(/tool-plugin/));
            },
            function (t) {
              var n = function () {};
              for (var i in x)
                if (-1 !== t.getAttribute("class").indexOf("tool-" + i)) {
                  n = x[i].handler;
                  break;
                }
              C.bind(t, "click", function (i) {
                n(t, i, e);
              });
              var o = !1,
                a = !1;
              (C.bind(t, "mouseenter", function () {
                if ("small" === w.mode && !o) {
                  var e = t.getAttribute("class");
                  if (
                    w.isOpenDialog &&
                    "small" === w.mode &&
                    -1 !== e.indexOf("tool-ser-history")
                  )
                    return;
                  var n = C.findChildByClass(t, "aw-hover-tip");
                  (-1 === e.indexOf("small") &&
                    (t.setAttribute("class", e + " small"),
                    (n.style.right = w.logoWidth - 8 + "px")),
                    (o = !0));
                  var i = "show-" + n.getAttribute("data-name") + "-id",
                    a = "hide-" + n.getAttribute("data-name") + "-id";
                  (clearTimeout(w[i]),
                    clearTimeout(w[a]),
                    (w[i] = setTimeout(function () {
                      D.showTooltip(n, w, function () {
                        o = !1;
                      });
                    }, R)));
                }
              }),
                C.bind(t, "mouseleave", function () {
                  if ("small" === w.mode && !a) {
                    var e = C.findChildByClass(t, "aw-hover-tip"),
                      n = t.getAttribute("class");
                    (-1 !== n.indexOf("small") &&
                      t.setAttribute("class", n.replace("small", "")),
                      (a = !0));
                    var i = "hide-" + e.getAttribute("data-name") + "-id",
                      o = "show-" + e.getAttribute("data-name") + "-id";
                    (clearTimeout(w[i]),
                      clearTimeout(w[o]),
                      (w[i] = setTimeout(function () {
                        D.hideTooltip(e, function () {
                          ((e.style.display = "none"), (a = !1));
                        });
                      }, R)));
                  }
                }));
            },
          ));
      }
      function m(e) {
        (w.triggerNode.push(e),
          C.bind(e, "click", function (t) {
            C.halt(t);
            var n, o, a;
            for (
              a = i(
                e.getAttribute("data-src"),
                e.getAttribute("data-idx"),
                w.data,
              ),
                n = 0,
                o = w.triggerNode.length;
              o > n;
              n += 1
            )
              C.removeClass(w.triggerNode[n].parentNode, "active");
            w.trigger(a, e);
          }));
      }
      function g(e) {
        (C.error(e), (w.data = null), (w.triggerNode = []), (w.requestId = ""));
      }
      function h() {
        w.isRunning = !1;
        var t = w.nextRefresh;
        ("function" == typeof t && ((w.nextRefresh = null), t()),
          e && "function" == typeof e.onRendered
            ? e.onRendered()
            : w.onRendered && w.onRendered());
      }
      function p(e) {
        C.initApush(e, function (e) {
          if ("tokenExpired" === e.msgType) {
            if (!b) {
              var t = C.mixin({ target: 1, tokenExpired: !0 }, a(w));
              (C.jsonp(f.getUserStateInfo, t, function (e) {
                if (
                  e &&
                  e.success &&
                  e.data &&
                  e.data.apushConfig &&
                  e.data.apushConfig.app &&
                  e.data.apushConfig.token &&
                  C.apushClient
                ) {
                  var t = e.data.apushConfig;
                  C.apushClient.subscribeUserMsg(t.app, t.token, y);
                }
              }),
                (b = !0));
            }
            C.recordAction({
              actionType: "initApushConnectFail",
              actionDescription: "\u5EFA\u7ACBApush\u8FDE\u63A5\u5931\u8D25",
              extraData: a(w),
            });
          } else y(e);
        });
      }
      function y(e) {
        if (e && e.arg) {
          var t = {};
          try {
            t = JSON.parse(e.arg);
          } catch (n) {
            t = {};
          }
          if (t.remindType) {
            if (1 === t.remindSubType || 0 === t.remindSubType) {
              if (0 === t.remindSubType)
                return (
                  w.clearActiveNotifyTip(),
                  void C.recordAction({
                    actionType: "clearFcrActivity",
                    actionDescription:
                      "\u6E05\u9664\u65AD\u7EBF\u91CD\u8FDE\u63D0\u9192\u6D6E\u7A97",
                    actionAttrValue: "message/" + t.closeType,
                    actionAttrDescription: "\b\u89E6\u53D1\u539F\u56E0",
                    extraData: C.mixin(
                      {
                        actionAttrValue3: t.requestId,
                        actionAttrDescription3: "\b\u5173\u95ED\u6765\u6E90",
                      },
                      a(w),
                    ),
                  })
                );
              if (1 === t.remindSubType) {
                if (
                  w.isOpenDialog &&
                  "imDialogService" === w.currentActiveService &&
                  "ocs" === w.imInteractMode
                )
                  return;
                C.recordAction({
                  actionType: "showFcrActivity",
                  actionDescription:
                    "\u5C55\u73B0\u65AD\u7EBF\u91CD\u8FDE\u63D0\u9192\u6D6E\u7A97",
                  actionAttrValue: t.requestId,
                  actionAttrDescription: "\u5C55\u73B0\u6765\u6E90",
                  extraData: a(w),
                });
              }
            } else "ocs" === w.imInteractMode && (t.remindType = 1);
            w.showActiveNotifyTip(t);
          }
        }
      }
      var w = this,
        v = {};
      if (this.isRunning)
        return void (this.nextRefresh = function () {
          w.refresh(e, !0);
        });
      (e && e.sourceId && ((this.sourceId = e.sourceId), delete e.sourceId),
        e && e.bizCode && ((this.bizCode = e.bizCode), delete e.bizCode),
        (this.params = e),
        (this.isRunning = !0),
        this.destroyPreloadDialog(),
        this.destroyDialog());
      var b = !1,
        I = r(e);
      return (
        (v = C.mixin(I, a(this))),
        delete v.requestId,
        (v.sourceUrl =
          v.sourceUrl && -1 !== v.sourceUrl.indexOf("?")
            ? v.sourceUrl.substring(0, v.sourceUrl.indexOf("?"))
            : v.sourceUrl),
        t || (v.callback = "anywhere_jsonp_getAnywhereContent"),
        C.initActionTracker(function () {
          C.jsonp(
            f.getAnywhereContent,
            v,
            function (e) {
              e.success && e.data
                ? (e.data &&
                    e.data.webSwitch &&
                    e.data.webSwitch.alimeAnswerOpen &&
                    (window._WX_USE_ALIME_TRACKER = !0),
                  n(v, e))
                : (g(
                    "response anywhere content data has error or wrnog format",
                  ),
                  c(v));
            },
            function (e) {
              (g("failed to fetch anywhere content data, caused by " + e),
                c(v));
            },
          );
        }),
        this
      );
    },
    fallback: function (e) {
      return (C.error("refresh window error, " + e), this);
    },
    show: function () {
      this.container.style.display = "block";
    },
    showActiveNotifyTip: function (e, t) {
      var n = this;
      (n.isOpenDialog &&
        "activeNotify" === n.currentActiveService &&
        s(this, "receiveActiveNotify", e),
        C.find(
          this.container,
          function (e) {
            return !!(
              e &&
              e.className &&
              e.className.match("tool-active-notify")
            );
          },
          function (i) {
            var o = i.getAttribute("class");
            (-1 === o.indexOf("emphasize") &&
              1 != e.remindSubType &&
              i.setAttribute("class", o + " emphasize"),
              C.find(
                i,
                function (e) {
                  return !!(
                    e &&
                    e.className &&
                    e.className.match("aw-hover-tip")
                  );
                },
                function (t) {
                  var n = t.getAttribute("class");
                  1 != e.remindSubType &&
                    -1 === n.indexOf("emphasize") &&
                    t.setAttribute("class", n + " emphasize");
                },
              ),
              C.find(
                i,
                function (e) {
                  return !!(
                    e &&
                    e.className &&
                    e.className.match("activeNotifyCount")
                  );
                },
                function (i) {
                  if (t) n.activeNotifyCount = e.unreadCount;
                  else {
                    if (1 === e.remindSubType) return;
                    n.activeNotifyCount++;
                  }
                  ((i.style.display = "block"),
                    (i.innerText = n.activeNotifyCount));
                },
              ),
              2 != e.remindType ||
                (n.isOpenDialog && "activeNotify" === n.currentActiveService) ||
                C.find(
                  i,
                  function (e) {
                    return !!(
                      e &&
                      e.className &&
                      e.className.match("active-notify-tooltip")
                    );
                  },
                  function (t) {
                    ((n.isStrongActvieNotifyShow = !0),
                      t.setAttribute("data-msgId", e.msgId),
                      t.setAttribute("data-templateId", e.templateId),
                      t.setAttribute("data-remindSubType", e.remindSubType),
                      t.setAttribute("data-sourcerequestId", e.requestId),
                      C.find(
                        t,
                        function (e) {
                          return !!(
                            e &&
                            e.className &&
                            e.className.match("active-notify-anchor")
                          );
                        },
                        function (t) {
                          t.style.top = 1 == e.remindSubType ? "100px" : "62px";
                        },
                      ),
                      C.find(
                        t,
                        function (e) {
                          return !!(
                            e &&
                            e.className &&
                            e.className.match("active-notify-content-header")
                          );
                        },
                        function (t) {
                          t.innerText = e.strongTitle;
                        },
                      ),
                      C.find(
                        t,
                        function (e) {
                          return !!(
                            e &&
                            e.className &&
                            e.className.match("active-notify-content-detail")
                          );
                        },
                        function (t) {
                          t.innerText = e.strongContent;
                        },
                      ),
                      D.showActiveNotifyTooltip(t, function () {
                        t.style.display = "block";
                      }));
                  },
                ),
              C.find(
                i,
                function (e) {
                  return !!(e && e.className && e.className.match("ring-icon"));
                },
                function (t) {
                  var i = t.getAttribute("class");
                  1 == e.remindType
                    ? -1 !== i.indexOf("ring-come") ||
                      n.isStrongActvieNotifyShow
                      ? t.setAttribute("class", i.replace("ring-come"))
                      : t.setAttribute("class", i + " ring-come")
                    : 2 == e.remindType &&
                      t.setAttribute("class", i.replace("ring-come", ""));
                },
              ));
          },
        ));
      var i =
        e.unreadMsgIds && e.unreadMsgIds.length > 0
          ? e.unreadMsgIds.toString()
          : "";
      C.recordAction({
        actionType: "activeNotifyShow",
        actionDescription: "\u4E3B\u52A8\u63D0\u9192\u66DD\u5149",
        actionAttrValue: e.remindType,
        actionAttrDescription: "\u7C7B\u578B",
        extraData: C.mixin(a(n), {
          actionAttrValue2: t ? !0 : !1,
          actionAttrDescription2: "\u521D\u59CB\u7C7B\u578B",
          actionAttrValue3: e.templateId || "all",
          actionAttrDescription3: "templateId",
          actionAttrValue4: i,
          actionAttrDescription4: "unreadTemplateIds",
        }),
        realtime: 2 === e.remindType,
        realtimeData: C.mixin(
          {
            userId: n.data.userId || "",
            msgId: e.msgId,
            templateId: e.templateId || "999999",
          },
          a(n),
        ),
      });
    },
    clearActiveNotifyTip: function (e) {
      var t = this;
      C.find(
        t.container,
        function (e) {
          return !!(
            e &&
            e.className &&
            e.className.match("tool-active-notify")
          );
        },
        function (n) {
          if (((t.isStrongActvieNotifyShow = !1), !e)) {
            var i = n.getAttribute("class");
            (n.setAttribute("class", i.replace("emphasize", "")),
              C.find(
                n,
                function (e) {
                  return !!(
                    e &&
                    e.className &&
                    e.className.match("aw-hover-tip")
                  );
                },
                function (e) {
                  e.setAttribute(
                    "class",
                    e.getAttribute("class").replace("emphasize", ""),
                  );
                },
              ),
              C.find(
                n,
                function (e) {
                  return !!(e && e.className && e.className.match("ring-icon"));
                },
                function (e) {
                  e.setAttribute(
                    "class",
                    e.getAttribute("class").replace("ring-come", ""),
                  );
                },
              ),
              C.find(
                n,
                function (e) {
                  return !!(
                    e &&
                    e.className &&
                    e.className.match("activeNotifyCount")
                  );
                },
                function (e) {
                  ((t.activeNotifyCount = 0), (e.style.display = "none"));
                },
              ));
          }
          C.find(
            n,
            function (e) {
              return !!(
                e &&
                e.className &&
                e.className.match("active-notify-tooltip")
              );
            },
            function (e) {
              "" !== e.style.display &&
                "block" === e.style.display &&
                D.hideActiveNotifyTooltip(e);
            },
          );
        },
      );
    },
    getContents: function () {
      return (this.data && this.data.contents) || [];
    },
    initImgViewer: function (e) {
      imgViewer.init(e);
    },
  }),
    (c.formatInitArgs = o),
    (c.hasDefault = function () {
      return !!k;
    }),
    (c.initDefault = function (e) {
      return (
        (e = e || {}),
        e.container ||
          ((e.container = document.createElement("div")),
          document.body.appendChild(e.container)),
        (k = new c(e))
      );
    }),
    (c.getDefault = function () {
      return k;
    }),
    (c.eachInstances = function (e) {
      if (S.length && e) for (var t = 0, n = S.length; n > t; t += 1) e(S[t]);
    }));
  var O = {
    attached: !1,
    init: function () {
      function e(e) {
        c.eachInstances(function (t) {
          t.refresh(e);
        });
      }
      function t(t) {
        try {
          var n,
            i,
            o = JSON.parse(t.data);
          "refreshAW" === o.action
            ? e(o.value)
            : "closeAWDialog" === o.action
              ? ((n = o.value.sourceId),
                (i = o.value.bizCode || ""),
                c.eachInstances(function (e) {
                  e.sourceId.toString() === n.toString() &&
                    e.bizCode === i &&
                    e.closeDialog(o.value);
                }))
              : "updateOcsMsgCount" === o.action
                ? ((n = o.value.sourceId),
                  (i = o.value.bizCode || ""),
                  c.eachInstances(function (e) {
                    e.sourceId.toString() === n.toString() &&
                      e.bizCode === i &&
                      "imDialogService" !== e.currentActiveService &&
                      e.updateMsgCount();
                  }))
                : "openServiceHistory" === o.action
                  ? c.eachInstances(function (e) {
                      e.openDialog({
                        isFirstAnswer: !1,
                        isServiceHistory: !0,
                        isFromToolBtn: !1,
                      });
                    })
                  : "showServiceHistory" === o.action
                    ? c.eachInstances(function (e) {
                        C.find(
                          e.container,
                          function (e) {
                            return !!(
                              e &&
                              e.className &&
                              e.className.match(/tool-ser-history/)
                            );
                          },
                          function (e) {
                            e && (e.style.display = "block");
                          },
                        );
                      })
                    : "clearActiveNotifyMsg" === o.action
                      ? c.eachInstances(function (e) {
                          e.clearActiveNotifyTip();
                        })
                      : "switchMode" === o.action
                        ? c.eachInstances(function (e) {
                            e.imInteractMode = o.value;
                          })
                        : "awMouseDown" === o.action
                          ? c.eachInstances(function (e) {
                              e.drag.window &&
                                _.mouseDownHandler(o.value, void 0, e, !0);
                            })
                          : "awMouseMove" === o.action
                            ? c.eachInstances(function (e) {
                                e.drag.window &&
                                  _.mouseMoveHandler(o.value, void 0, e, !0);
                              })
                            : "awMouseUp" === o.action &&
                              c.eachInstances(function (e) {
                                e.drag.window &&
                                  _.mouseUpHandler(o.value, void 0, e, !0);
                              });
        } catch (a) {}
      }
      if (!O.attached) {
        (window.addEventListener
          ? window.addEventListener("message", t)
          : window.attachEvent("onmessage", t),
          (window.onbeforeunload = function (e) {
            e = e || window.event;
            var t = !1,
              n =
                "\u60A8\u7684\u64CD\u4F5C\u5C06\u4E2D\u65AD\u4E0E\u5BA2\u670D\u7684\u4F1A\u8BDD\uFF0C\u5EFA\u8BAE\u60A8\u9009\u62E9\u201C\u7559\u5728\u6B64\u9875\u201D\u4FDD\u6301\u4F1A\u8BDD\u5E76\u91CD\u65B0\u5F00\u542F\u65B0\u7684\u9875\u9762\u8FDB\u884C\u67E5\u8BE2\u64CD\u4F5C\uFF0C\u9632\u6B62\u65AD\u7EBF\u54E6~";
            return (
              c.eachInstances(function (e) {
                e.imInteractMode === X.OCS && (t = !0);
              }),
              t ? (e && (e.returnValue = n), n) : void 0
            );
          }),
          (O.attached = !0));
      }
    },
  };
  m.init = function (e, t) {
    if (l("init")) {
      var n = function (t, n) {
          d();
          var i = document.querySelector(".everywhere-widget-container"),
            o = document.querySelector(".aw-wrapper");
          return (
            i && (i.style.display = "none"),
            o && (o.style.display = "block"),
            window.__ANYWHERE_CLUE_TRACKER__ &&
              window.__ANYWHERE_CLUE_TRACKER__.log({
                code: 14,
                msg: "\u5F02\u5E38\u8FDB\u5165\u8001\u4E07\u8C61\u7684\u539F\u56E0",
                sampleRate: 1,
                c1: t,
                c2: e.sourceId,
                c3: e.bizCode,
                c4: n,
              }),
            c.hasDefault() ? c.getDefault().refresh(e) : c.initDefault(e)
          );
        },
        i = function (e, t) {
          {
            var i = document.getElementsByTagName("script")[0],
              o = document.createElement("script");
            document.createElement("link");
          }
        //   ((window._ANYWHERE_INIT_OPTIONS = t),
        //     window._ANYWHERE_INIT_OPTIONS.bizCode ||
        //       (window._ANYWHERE_INIT_OPTIONS.bizCode = "PCAnyWhereWindow"),
        //     (o.src = "//g.alicdn.com/everywhere/everywhere-entry/index.js"),
        //     (o.charset = "UTF-8"),
        //     (o.id = "everywhere"),
        //     i.parentNode.appendChild(o));
          var a = window.AW.refresh;
          ((window.AW.refresh = function () {
            console.error &&
              console.error(
                "\u521D\u59CB\u5316\u672A\u5B8C\u6210\u8BF7\u7B49\u5F85",
              );
          }),
            (o.onload = function () {
              try {
                EVERYWHERE_ENTRY.init(e.env).then(
                  function (t) {
                    t.init(e);
                    var n = document.querySelector(".aw-wrapper");
                    (n && (n.style.display = "none"),
                      (window.AW.openDialog = window.EW.openDialog),
                      (window.AW.refresh = function (e) {
                        function n() {
                          (o && (o.style.display = "none"),
                            a && (a.style.display = "block"),
                            m.init(c.formatInitArgs(e, !0), "anywhere"));
                        }
                        function i(e) {
                          (o && (o.style.display = "block"),
                            a && (a.style.display = "none"),
                            t.refresh(e));
                        }
                        var o = document.querySelector(
                            ".everywhere-widget-container",
                          ),
                          a = document.querySelector(".aw-wrapper");
                        if (
                          (e.bizCode ||
                            (window._ANYWHERE_INIT_OPTIONS &&
                              window._ANYWHERE_INIT_OPTIONS.bizCode &&
                              (e.bizCode =
                                window._ANYWHERE_INIT_OPTIONS.bizCode)),
                          e.instanceId || e.routeId)
                        )
                          i({
                            env: /dev=pre/.test(location.search)
                              ? "pre"
                              : "prod",
                            instanceId: e.instanceId,
                            routeId: e.routeId,
                            onRefreshed: e.onRendered,
                          });
                        else if (window._ANYWHERE_INST_MAP__) {
                          var r =
                            window._ANYWHERE_INST_MAP__[
                              (e.bizCode || "PCAnyWhereWindow") +
                                "#" +
                                e.sourceId
                            ] || window._ANYWHERE_INST_MAP_DEFAULT__;
                          i({
                            env: /dev=pre/.test(location.search)
                              ? "pre"
                              : "prod",
                            instanceId: r.instanceId,
                            routeId: r.routeId,
                            onRefreshed: e.onRendered,
                          });
                        } else
                          C.jsonp(
                            f.newWanXiangGray,
                            C.mixin({}, e, { timeout: 2e4 }),
                            function (t) {
                              try {
                                t &&
                                t.data &&
                                t.data.gray &&
                                t.data.version &&
                                (t.data.instanceId || t.data.routeId)
                                  ? i({
                                      version: t.data.version,
                                      env: /dev=pre/.test(location.search)
                                        ? "pre"
                                        : "prod",
                                      instanceId: t.data.instanceId,
                                      routeId: t.data.routeId,
                                      onRefreshed: e.onRendered,
                                    })
                                  : n();
                              } catch (o) {
                                n();
                              }
                            },
                            function () {
                              n();
                            },
                          );
                      }),
                      (window.AW.moveTo = window.EW.moveTo),
                      (window.AW.on = window.EW.on),
                      (window.AW.off = window.EW.off));
                    try {
                      for (var i in B) {
                        var o = B[i];
                        o.map(function (e) {
                          window.AW.on(i, e);
                        });
                      }
                    } catch (a) {}
                  },
                  function (e) {
                    n("4", e.stack || e.message);
                  },
                );
              } catch (t) {
                n("6", t.stack || t.message);
              }
            }),
            (o.onerror = function () {
              ((window.AW.refresh = a), n("5"));
            }));
        };
      if ("anywhere" === t) return void n("3");
      var o = function () {
          if (e.instanceId || e.routeId)
            i(
              {
                env: /dev=pre/.test(location.search) ? "pre" : "prod",
                instanceId: e.instanceId,
                routeId: e.routeId,
              },
              e,
            );
          else if (window._ANYWHERE_INST_MAP__) {
            var t =
              window._ANYWHERE_INST_MAP__[
                (e.bizCode || "PCAnyWhereWindow") + "#" + e.sourceId
              ] || window._ANYWHERE_INST_MAP_DEFAULT__;
            i(
              {
                env: /dev=pre/.test(location.search) ? "pre" : "prod",
                instanceId: t.instanceId,
                routeId: t.routeId,
                onRefreshed: e.onRendered,
              },
              e,
            );
          } else
            C.jsonp(
              f.newWanXiangGray,
              C.mixin({}, e, { timeout: 2e4 }),
              function (t) {
                try {
                  t &&
                  t.data &&
                  t.data.gray &&
                  t.data.version &&
                  (t.data.instanceId || t.data.routeId)
                    ? i(
                        {
                          version: t.data.version,
                          env: /dev=pre/.test(location.search) ? "pre" : "prod",
                          instanceId: t.data.instanceId,
                          routeId: t.data.routeId,
                          onRefreshed: e.onRendered,
                        },
                        e,
                      )
                    : n("0");
                } catch (o) {
                  n("1", JSON.stringify(o));
                }
              },
              function (e) {
                n("2", JSON.stringify(e));
              },
            );
        },
        a = function () {
          if (
            ("352" == e.sourceId && "PCAnyWhereWindow" == e.bizCode) ||
            "25" == e.sourceId ||
            "26" == e.sourceId
          )
            if (window.Tracker)
              ((window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
                pid: "anywhere",
              })),
                o());
            else {
              var t = document.getElementsByTagName("script")[0],
                n = document.createElement("script");
            //   ((n.src = "//g.alicdn.com/dt/tracker/4.1.2/tracker.Tracker.js"),
            //     (n.id = "anywhere-clue"),
            //     t.parentNode.appendChild(n),
            //     (n.onload = function () {
            //       (window.Tracker &&
            //         (window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
            //           pid: "anywhere",
            //         })),
            //         o());
            //     }),
            //     (n.onerror = function () {
            //       o();
            //     }));
            }
          else o();
        };
      try {
        var r = new XMLHttpRequest();
        (r.open("get", f.getInstMappingRule),
          r.addEventListener("load", function () {
            try {
              if (200 !== this.status)
                throw new Error("\u8BF7\u6C42\u5F02\u5E38" + this.status);
              var e = JSON.parse(this.responseText);
              if (e.success && e.payload && e.payload.mappingRuleEnable)
                ((window._ANYWHERE_INST_MAP__ = e.payload.ruleMap),
                  (window._ANYWHERE_INST_MAP_DEFAULT__ = {
                    instanceId: e.payload.defaultInstanceId,
                    routeId: e.payload.defaultRouteId,
                  }));
              else if (window.Tracker)
                ((window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
                  pid: "anywhere",
                })),
                  window.__ANYWHERE_CLUE_TRACKER__.log({
                    code: 15,
                    msg: "map \u63A5\u53E3\u6570\u636E\u5F02\u5E381",
                    sampleRate: 1,
                    c1: e.success,
                    c2: e.payload,
                  }));
              else {
                var t = document.getElementsByTagName("script")[0],
                  n = document.createElement("script");
                // ((n.src = "//g.alicdn.com/dt/tracker/4.1.2/tracker.Tracker.js"),
                //   (n.id = "anywhere-clue"),
                //   t.parentNode.appendChild(n),
                //   (n.onload = function () {
                //     window.Tracker &&
                //       ((window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
                //         pid: "anywhere",
                //       })),
                //       window.__ANYWHERE_CLUE_TRACKER__.log({
                //         code: 15,
                //         msg: "map \u63A5\u53E3\u6570\u636E\u5F02\u5E381",
                //         sampleRate: 1,
                //         c1: e.success,
                //         c2: e.payload,
                //       }));
                //   }));
              }
              a();
            } catch (i) {
              if ((a(), window.Tracker))
                ((window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
                  pid: "anywhere",
                })),
                  window.__ANYWHERE_CLUE_TRACKER__.log({
                    code: 15,
                    msg: "map \u63A5\u53E3\u6570\u636E\u5F02\u5E382",
                    sampleRate: 1,
                    c1: JSON.stringify(i.message),
                    c2: JSON.stringify(i.stack),
                  }));
              else {
                var t = document.getElementsByTagName("script")[0],
                  n = document.createElement("script");
                // ((n.src = "//g.alicdn.com/dt/tracker/4.1.2/tracker.Tracker.js"),
                //   (n.id = "anywhere-clue"),
                //   t.parentNode.appendChild(n),
                //   (n.onload = function () {
                //     window.Tracker &&
                //       ((window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
                //         pid: "anywhere",
                //       })),
                //       window.__ANYWHERE_CLUE_TRACKER__.log({
                //         code: 15,
                //         msg: "map \u63A5\u53E3\u6570\u636E\u5F02\u5E382",
                //         sampleRate: 1,
                //         c1: JSON.stringify(i.message),
                //         c2: JSON.stringify(i.stack),
                //       }));
                //   }));
              }
            }
          }),
          r.addEventListener("error", function () {
            if ((a(), window.Tracker))
              ((window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
                pid: "anywhere",
              })),
                window.__ANYWHERE_CLUE_TRACKER__.log({
                  code: 15,
                  msg: "map \u63A5\u53E3\u6570\u636E\u5F02\u5E383",
                  sampleRate: 1,
                }));
            else {
              var e = document.getElementsByTagName("script")[0],
                t = document.createElement("script");
            //   ((t.src = "//g.alicdn.com/dt/tracker/4.1.2/tracker.Tracker.js"),
            //     (t.id = "anywhere-clue"),
            //     e.parentNode.appendChild(t),
            //     (t.onload = function () {
            //       window.Tracker &&
            //         ((window.__ANYWHERE_CLUE_TRACKER__ = new window.Tracker({
            //           pid: "anywhere",
            //         })),
            //         window.__ANYWHERE_CLUE_TRACKER__.log({
            //           code: 15,
            //           msg: "map \u63A5\u53E3\u6570\u636E\u5F02\u5E382",
            //           sampleRate: 1,
            //         }));
            //     }));
            }
          }),
          r.send());
      } catch (s) {
        a();
      }
    }
  };
  var B = {};
  ((m.on = function (e, t) {
    var n = B[e];
    n ? n.push(t) : ((B[e] = n = []), n.push(t));
  }),
    (m.off = function (e, t) {
      if (e) {
        var n = B[e];
        n &&
          (B[e] = t
            ? n.filter(function (e) {
                return e !== t;
              })
            : []);
      } else console.error("\u8BF7\u4F20\u5165 eventName");
    }),
    (m._trigger = function (e, t) {
      var n = B[e];
      n &&
        n.forEach(function (e) {
          e(t);
        });
    }));
  for (var w in c.prototype)
    c.prototype.hasOwnProperty(w) &&
      (m[w] ? C.error("overwrite entry method: " + w) : (m[w] = u(w)));
  ((window.AW = m), window.awAsyncInit && window.awAsyncInit());
})();
