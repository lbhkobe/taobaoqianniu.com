// === Local Data Injection (Offline Mode) ===
// This script provides mock data to replace backend API calls

(function injectLocalData() {
  'use strict';
  
  console.log('[Local Data] Injecting offline data...');
  
  // 1. Set viewMode cookie to match SSR value
  document.cookie = '_euacm_ac_v_md_=s; path=/; domain=' + location.hostname;
  
  // 2. Provide global data object
  window.__LOCAL_DATA__ = {
    isTmall: True,
    viewMode: 's',
    shopName: 'Unknown Shop',
    userId: '2208689689519',
    mainUserId: '2208689689519',
    runAsUserId: '2208689689519',
    legalityToken: 'offline_token',
    
    // Menu data (extracted from HTML)
    menuData: {
      success: true,
      data: {
        menu: [],
        shopList: [{
          shopId: '2208689689519',
          shopName: 'Unknown Shop',
          isMain: true
        }]
      }
    },
    
    // Page config data
    pageConfig: {
      success: true,
      data: {
        pageCode: 'SYCM_fG2ZQMSB',
        components: []
      }
    },
    
    // Preplan data
    preplanData: {
      success: true,
      data: {}
    }
  };
  
  // 3. Override getMicrodata to return local data
  if (window.getMicrodata) {
    var _origGetMicrodata = window.getMicrodata;
    window.getMicrodata = function(key) {
      if (key === 'viewMode') return window.__LOCAL_DATA__.viewMode;
      return _origGetMicrodata(key);
    };
  }
  
  // 4. Override cookie reading functions
  var _origCookie = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
  if (_origCookie) {
    var origGet = _origCookie.get;
    Object.defineProperty(document, 'cookie', {
      get: function() {
        var cookies = origGet.call(this);
        if (cookies.indexOf('_euacm_ac_v_md_') === -1) {
          cookies += '; _euacm_ac_v_md_=' + window.__LOCAL_DATA__.viewMode;
        }
        return cookies;
      },
      set: function(val) {
        return origCookie.set.call(this, val);
      }
    });
  }
  
  // 5. Mock common API endpoints with proper page data
  var API_MOCKS = {
    '/custom/menu/getMenu.json': {
      success: true,
      data: {
        menu: [],
        shopList: [{
          shopId: '2208689689519',
          shopName: 'QingHai Zhi Yan Flagship Store',
          isMain: true
        }]
      }
    },
    '/domain/oneQuery.json': { 
      success: true, 
      data: {
        result: [],
        totalCount: 0
      } 
    },
    '/s_portal/activity/portal/config.json': { 
      success: true, 
      data: {
        pageCode: 'SYCM_fG2ZQMSB',
        pageName: '商品总览',
        components: []
      } 
    },
    '/oneauth/constructed/getPageInfo.json': {
      success: true,
      data: {
        pageCode: 'SYCM_fG2ZQMSB',
        pageName: '商品总览',
        version: '1.0',
        status: 'active',
        components: [{
          id: 'card_1',
          type: 'chart',
          name: '商品监控卡片'
        }]
      }
    },
    '/oneauth/alias/common/code.json': { 
      success: true, 
      data: {
        codes: [],
        version: '1.0'
      } 
    }
  };
  
  // Intercept fetch
  var _origFetch = window.fetch;
  if (_origFetch) {
    window.fetch = function(url, options) {
      var urlStr = typeof url === 'string' ? url : (url && url.url ? url.url : '');
      
      // Check if URL matches any mock endpoint
      for (var key in API_MOCKS) {
        if (urlStr.indexOf(key) > -1) {
          console.log('[Local Data] Mocking fetch:', key);
          return Promise.resolve({
            ok: true,
            status: 200,
            json: function() { return Promise.resolve(API_MOCKS[key]); },
            text: function() { return Promise.resolve(JSON.stringify(API_MOCKS[key])); },
            headers: new Headers()
          });
        }
      }
      
      return _origFetch.apply(this, arguments);
    };
  }
  
  console.log('[Local Data] Data injection complete');
})();