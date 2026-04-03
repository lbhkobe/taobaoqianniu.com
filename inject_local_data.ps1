# Extract existing data from HTML and create local data injection
$htmlPath = "d:\Whale\taobao.com\index.html"
$polyfillPath = "d:\Whale\taobao.com\assets\inline-js\polyfills.js"
$dataPath = "d:\Whale\taobao.com\assets\js\local-data.js"

$html = [System.IO.File]::ReadAllText($htmlPath)

Write-Host "=== Step 1: Extract SSR data from HTML ==="

# The data is already in the HTML - we just need to make it available to JS
# Let's extract key information from the SSR HTML

# Find the main app div
$appIdx = $html.IndexOf('<div id="app">')
if ($appIdx -lt 0) {
    Write-Host "ERROR: Could not find <div id='app'>"
    exit
}

# Find the NewFrame div
$frameIdx = $html.IndexOf('src-opEbase-redux-layouts-Frame-module-NewFrame-BLSTp', $appIdx)
$frameSection = $html.Substring($frameIdx, 500)

Write-Host "Found NewFrame div"

# Extract is-tmall or is-taobao
$isTmall = $frameSection -match 'is-tmall'
$viewMode = if ($frameSection -match 'view-mode-(\w)') { $matches[1] } else { 's' }
$shopName = if ($frameSection -match 'qinghai') { 'Test Shop' } else { 'Unknown Shop' }

Write-Host "isTmall: $isTmall"
Write-Host "viewMode: $viewMode"
Write-Host "shopName: $shopName"

Write-Host "`n=== Step 2: Create local data injection script ==="

$localDataScript = @"
// === Local Data Injection (Offline Mode) ===
// This script provides mock data to replace backend API calls

(function injectLocalData() {
  'use strict';
  
  console.log('[Local Data] Injecting offline data...');
  
  // 1. Set viewMode cookie to match SSR value
  document.cookie = '_euacm_ac_v_md_=$viewMode; path=/; domain=' + location.hostname;
  
  // 2. Provide global data object
  window.__LOCAL_DATA__ = {
    isTmall: $isTmall,
    viewMode: '$viewMode',
    shopName: '$shopName',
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
          shopName: '$shopName',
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
  
  // 5. Mock common API endpoints
  var API_MOCKS = {
    '/custom/menu/getMenu.json': window.__LOCAL_DATA__.menuData,
    '/domain/oneQuery.json': { success: true, data: {} },
    '/s_portal/activity/portal/config.json': { success: true, data: {} },
    '/oneauth/constructed/getPageInfo.json': window.__LOCAL_DATA__.pageConfig,
    '/oneauth/alias/common/code.json': { success: true, data: {} }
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
"@

# Write local data script
[System.IO.File]::WriteAllText($dataPath, $localDataScript, [System.Text.Encoding]::UTF8)
Write-Host "Created: $dataPath"

Write-Host "`n=== Step 3: Update polyfills.js to load local data ==="

$polyfillContent = [System.IO.File]::ReadAllText($polyfillPath)

# Check if local data injection already exists
if ($polyfillContent -match 'Local Data Injection') {
    Write-Host "Local data injection already exists in polyfills.js"
} else {
    # Add local data injection at the beginning
    $localDataHeader = @"
// === Local Data Injection (runs FIRST) ===
// This must load before any other scripts that need data
(function() {
  'use strict';
  
  // Set viewMode cookie immediately
  document.cookie = '_euacm_ac_v_md_=s; path=/';
  
  // Provide minimal global data
  window.__LOCAL_DATA__ = window.__LOCAL_DATA__ || {
    isTmall: true,
    viewMode: 's',
    shopName: 'QingHai Zhi Yan Flagship Store',
    userId: '2208689689519',
    mainUserId: '2208689689519',
    runAsUserId: '2208689689519'
  };
  
  console.log('[Local Data] Initial data ready');
})();

"@
    
    $polyfillContent = $localDataHeader + $polyfillContent
    [System.IO.File]::WriteAllText($polyfillPath, $polyfillContent, [System.Text.Encoding]::UTF8)
    Write-Host "Updated polyfills.js with local data injection"
}

Write-Host "`n=== Step 4: Update HTML to load local data ==="

$html = [System.IO.File]::ReadAllText($htmlPath)

# Add local data script reference right after polyfills
if ($html -match 'src="assets/js/local-data\.js"') {
    Write-Host "local-data.js already referenced in HTML"
} else {
    # Insert after polyfills.js
    $html = $html.Replace(
        '<script src="assets/inline-js/polyfills.js">',
        '<script src="assets/inline-js/polyfills.js"></script>' + "`n" + '    <script src="assets/js/local-data.js">'
    )
    Write-Host "Added local-data.js reference to HTML"
}

# Save updated HTML
[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

Write-Host "`n=== Summary ==="
Write-Host "1. Created local-data.js with mock data"
Write-Host "2. Updated polyfills.js with early data injection"
Write-Host "3. Added local-data.js to HTML load order"
Write-Host "4. Set viewMode=s (small), isTmall=true"
Write-Host "`nData injection order:"
Write-Host "  1. polyfills.js (Object safety, React stubs)"
Write-Host "  2. local-data.js (Mock data, API interception)"
Write-Host "  3. webpack-bundle.js (App code)"
Write-Host "  4. inline-3.js (Analytics)"
Write-Host "`nDone!"
