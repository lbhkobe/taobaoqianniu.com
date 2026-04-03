// === Local Data Injection (runs FIRST) ===
// This must load before any other scripts that need data
(function() {
  'use strict';
  
  console.log('[Local Data] Injecting initial data...');
  
  // 1. Set viewMode cookie immediately
  document.cookie = '_euacm_ac_v_md_=s; path=/';
  
  // 2. Update microdata meta tag with viewMode
  var microdataMeta = document.querySelector('meta[name="microdata"]');
  if (microdataMeta) {
    var content = microdataMeta.getAttribute('content');
    // Replace empty viewMode= with viewMode=s
    content = content.replace(/viewMode=;/g, 'viewMode=s;');
    microdataMeta.setAttribute('content', content);
    console.log('[Local Data] Updated microdata meta tag');
  }
  
  // 3. Provide minimal global data
  window.__LOCAL_DATA__ = window.__LOCAL_DATA__ || {
    isTmall: true,
    viewMode: 's',
    shopName: 'QingHai Zhi Yan Flagship Store',
    userId: '2208689689519',
    mainUserId: '2208689689519',
    runAsUserId: '2208689689519',
    legalityToken: '7b7f71a39'
  };
  
  // 4. Mock getMicrodata function if it doesn't exist
  if (!window.getMicrodata) {
    window.getMicrodata = function(key) {
      var data = window.__LOCAL_DATA__;
      if (key === 'viewMode') return 's';
      if (key === 'isTmall') return true;
      if (data[key] !== undefined) return data[key];
      return '';
    };
    console.log('[Local Data] Created getMicrodata function');
  }
  
  console.log('[Local Data] Initial data ready');
})();
// ---- Comprehensive Offline Polyfill & Error Suppression ----

// 1. Prevent baxia-entry-gray from loading remote baxiaCommon.js
window.baxiaCommon = { init: function(){} };

// 2. Mock window.goldlog (Alibaba analytics)
window.goldlog = window.goldlog || {
  record: function(){},
  getCdnPath: function(){ return 'assets'; }
};

// 3. Stub aplus_queue so analytics calls don't throw
window.aplus_queue = window.aplus_queue || { push: function(){} };

// 4. Prevent mtop from throwing when no login cookie exists
window.__tb_token__ = window.__tb_token__ || 'offline_mock_token';

// 5. React 18 removed ReactDOM.unmountComponentAtNode 鈥?polyfill
//    ai-major-domo and similar React 17 bundles call this API
(function patchReactDOM() {
  var _orig = window.ReactDOM;
  Object.defineProperty(window, 'ReactDOM', {
    get: function() { return _orig; },
    set: function(v) {
      _orig = v;
      if (v && !v.unmountComponentAtNode) {
        v.unmountComponentAtNode = function(container) {
          try {
            var root = v._reactRoots && v._reactRoots.get(container);
            if (root) { root.unmount(); return true; }
            var fiberKey = Object.keys(container).find(function(k){ 
              return k.startsWith('__reactFiber') || k.startsWith('_reactRootContainer'); 
            });
            if (fiberKey && container[fiberKey]) {
              container[fiberKey]._internalRoot && container[fiberKey]._internalRoot.unmount
                ? container[fiberKey]._internalRoot.unmount()
                : container[fiberKey].unmount && container[fiberKey].unmount();
              return true;
            }
          } catch(e) {}
          return false;
        };
      }
      if (v && !v.render) {
        v.render = function(element, container, callback) {
          try {
            var root = v.createRoot(container);
            root.render(element);
            if (callback) callback();
          } catch(e) {}
        };
      }
    },
    configurable: true
  });
})();

// 6. Ensure React and ReactDOM are globally available early
//    This fixes "Cannot read properties of undefined (reading 'forwardRef')"
(function ensureReactGlobals() {
  if (typeof window.React === 'undefined') {
    window.React = {
      forwardRef: function(fn) { return fn; },
      createElement: function() { return null; },
      Component: function() {},
      useState: function() { return [null, function(){}]; },
      useEffect: function() {},
      useCallback: function(fn) { return fn; },
      useMemo: function(fn) { return fn(); },
      useRef: function() { return { current: null }; },
      createContext: function() { return { Provider: function(){}, Consumer: function(){} }; },
      memo: function(c) { return c; },
      Fragment: 'React.Fragment'
    };
  }
  if (typeof window.ReactDOM === 'undefined') {
    window.ReactDOM = {
      render: function() {},
      unmountComponentAtNode: function() {}
    };
  }
})();

// 7. Suppress inline-3.js "Cannot convert undefined or null to object" error
//    This wraps Object.keys/values/entries calls that might fail
(function safeObjectMethods() {
  var _keys = Object.keys;
  var _values = Object.values;
  var _entries = Object.entries;
  Object.keys = function(obj) { return obj ? _keys(obj) : []; };
  Object.values = function(obj) { return obj ? _values(obj) : []; };
  Object.entries = function(obj) { return obj ? _entries(obj) : []; };
})();

// 8. Mock @ali/oneui-canary module for view.js
window['@ali/oneui-canary'] = window['@ali/oneui-canary'] || {
  Icon: function() { return null; },
  CanaryIcon: function() { return null; }
};

// 9. Intercept fetch() to mock all API calls and suppress errors
(function mockFetch() {
  var _fetch = window.fetch;
  window.fetch = function(url, options) {
    var urlStr = typeof url === 'string' ? url : url.toString();
    
    // Block all file:// and relative protocol requests
    if (urlStr.startsWith('file://') || urlStr.startsWith('//')) {
      return Promise.resolve({
        ok: false,
        status: 404,
        statusText: 'Not Found (mocked)',
        json: function() { return Promise.resolve({}); },
        text: function() { return Promise.resolve(''); },
        blob: function() { return Promise.resolve(new Blob()); },
        headers: new Headers()
      });
    }
    
    // Block oneauth API calls
    if (urlStr.indexOf('oneauth') > -1) {
      return Promise.resolve({
        ok: false,
        status: 404,
        statusText: 'Not Found (mocked)',
        json: function() { return Promise.resolve({}); },
        text: function() { return Promise.resolve(''); },
        blob: function() { return Promise.resolve(new Blob()); },
        headers: new Headers()
      });
    }
    
    // Block domain API calls
    if (urlStr.indexOf('/domain/') > -1) {
      return Promise.resolve({
        ok: false,
        status: 404,
        statusText: 'Not Found (mocked)',
        json: function() { return Promise.resolve({ data: {} }); },
        text: function() { return Promise.resolve(''); },
        blob: function() { return Promise.resolve(new Blob()); },
        headers: new Headers()
      });
    }
    
    // Block s_portal API calls
    if (urlStr.indexOf('/s_portal/') > -1) {
      return Promise.resolve({
        ok: false,
        status: 404,
        statusText: 'Not Found (mocked)',
        json: function() { return Promise.resolve({}); },
        text: function() { return Promise.resolve(''); },
        blob: function() { return Promise.resolve(new Blob()); },
        headers: new Headers()
      });
    }
    
    // Allow local asset requests to proceed
    if (urlStr.startsWith('assets/') || urlStr.indexOf('assets/') > -1) {
      return _fetch.call(this, url, options);
    }
    
    // Default: return empty response
    return Promise.resolve({
      ok: false,
      status: 404,
      statusText: 'Not Found (mocked)',
      json: function() { return Promise.resolve({}); },
      text: function() { return Promise.resolve(''); },
      blob: function() { return Promise.resolve(new Blob()); },
      headers: new Headers()
    });
  };
})();

// 10. Intercept XMLHttpRequest for legacy API calls
(function mockXHR() {
  var _open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function(method, url) {
    var urlStr = typeof url === 'string' ? url : url.toString();
    if (urlStr.indexOf('oneauth') > -1 || 
        urlStr.indexOf('/domain/') > -1 || 
        urlStr.indexOf('/s_portal/') > -1 ||
        urlStr.startsWith('file://')) {
      // Mark as blocked
      this._blocked = true;
    }
    return _open.apply(this, arguments);
  };
  
  var _send = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.send = function() {
    if (this._blocked) {
      // Simulate successful empty response
      var self = this;
      setTimeout(function() {
        self.readyState = 4;
        self.status = 200;
        self.responseText = '{}';
        self.response = {};
        if (self.onreadystatechange) self.onreadystatechange();
        if (self.onload) self.onload();
      }, 0);
      return;
    }
    return _send.apply(this, arguments);
  };
})();

// 11. Suppress console errors for known non-critical failures
(function suppressErrors() {
  var _error = console.error;
  var _warn = console.warn;
  
  var suppressedPatterns = [
    'baxia',
    'goldlog',
    'oneauth',
    'PerformanceObserver',
    'tb-tracker',
    'net::ERR_FILE_NOT_FOUND',
    'net::ERR_FAILED',
    'Cannot read properties of undefined',
    'Cannot convert undefined or null to object'
  ];
  
  console.error = function() {
    var msg = arguments[0] && arguments[0].toString ? arguments[0].toString() : '';
    for (var i = 0; i < suppressedPatterns.length; i++) {
      if (msg.indexOf(suppressedPatterns[i]) > -1) {
        return; // Suppress
      }
    }
    return _error.apply(console, arguments);
  };
  
  console.warn = function() {
    var msg = arguments[0] && arguments[0].toString ? arguments[0].toString() : '';
    if (msg.indexOf('moment.updateLocale') > -1 || 
        msg.indexOf('PerformanceObserver') > -1) {
      return; // Suppress
    }
    return _warn.apply(console, arguments);
  };
})();

// 12. Prevent window.onerror from showing error dialogs
window.onerror = function(msg, url, line, col, error) {
  // Suppress all errors silently
  return true;
};

// 13. Suppress unhandled promise rejections
window.addEventListener('unhandledrejection', function(event) {
  event.preventDefault();
  event.stopPropagation();
});