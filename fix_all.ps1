$htmlPath = "d:\Whale\taobao.com\index.html"
$html = [System.IO.File]::ReadAllText($htmlPath)
$original = $html

Write-Host "=== Fix 1: Remove crossorigin attributes from local script tags ==="
# Remove crossorigin="" crossorigin="anonymous" crossorigin="true" crossorigin="anonymouss"
$html = [regex]::Replace($html, '\s+crossorigin="[^"]*"', '')
Write-Host "Done."

Write-Host "=== Fix 2: Fix sticky header (position:fixed -> static, width:2556px -> 100%) ==="
# The second header row is captured with sticky/fixed positioning from original scrolled view
$html = $html.Replace(
    'style="top: 0px; position: fixed; width: 2556px; left: 0px;"',
    'style="position: static; width: 100%;"'
)
# Also fix the spacer placeholder div (height:50px but width:2556px)
$html = $html.Replace(
    'style="float: none; margin: 0px; padding: 0px; visibility: hidden; display: block; width: 2556px; height: 50px;"',
    'style="float: none; margin: 0px; padding: 0px; visibility: hidden; display: block; width: 100%; height: 50px;"'
)
Write-Host "Done."

Write-Host "=== Fix 3: Inject polyfill + baxia stub script into <head> ==="
$polyfillScript = @'
<script>
// ---- Offline Polyfill & Stubs ----

// 1. Prevent baxia-entry-gray from loading //g.alicdn.com/sd/baxia/baxiaCommon.js
window.baxiaCommon = { init: function(){} };

// 2. React 18 removed ReactDOM.unmountComponentAtNode — add polyfill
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
            // React 18 createRoot stores root on the container's internal property
            var fiberKey = Object.keys(container).find(function(k){ return k.startsWith('__reactFiber') || k.startsWith('_reactRootContainer'); });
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

// 3. Suppress noisy console errors from remote-load failures
(function() {
  var _err = console.error.bind(console);
  console.error = function() {
    var msg = arguments[0] && arguments[0].toString ? arguments[0].toString() : '';
    if (msg.indexOf('baxia') > -1 || msg.indexOf('goldlog') > -1) return;
    return _err.apply(console, arguments);
  };
})();

// 4. Mock window.goldlog (Alibaba analytics — required by baxia to get CDN path)
window.goldlog = window.goldlog || {
  record: function(){},
  getCdnPath: function(){ return 'assets'; }
};

// 5. Stub aplus_queue so analytics calls don't throw
window.aplus_queue = window.aplus_queue || { push: function(){} };

// 6. Prevent mtop from throwing when no login cookie exists
window.__tb_token__ = window.__tb_token__ || 'offline_mock_token';
</script>
'@

# Inject right after <head>
$html = $html.Replace('<head>', '<head>' + $polyfillScript)
Write-Host "Done."

Write-Host "=== Fix 4: Remove trailing '?' from sycm-micro-v2 script src ==="
$html = $html.Replace('src="assets/js/sycm-micro-v2.index.js?"', 'src="assets/js/sycm-micro-v2.index.js"')
Write-Host "Done."

# Write result
[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

$changed = ($html.Length - $original.Length)
Write-Host ""
Write-Host "=== All fixes applied. HTML size delta: $changed chars ==="
Write-Host "Open index.html in browser (or serve via HTTP for best results)."
