$htmlFile = "e:\Whale\taobaoqianniu.com\login.html"
$content = [System.IO.File]::ReadAllText($htmlFile, [System.Text.Encoding]::UTF8)

# ---------------------------------------------------------------
# 1. Comment out the inline aplus script injector (with(document)...)
# ---------------------------------------------------------------
$content = [regex]::Replace(
    $content,
    '(<script>\s*with \(document\)[^<]*</script>)',
    '<!-- [TRACKING REMOVED] $1 -->'
)
Write-Host "[OK] Inline aplus injector commented out"

# ---------------------------------------------------------------
# 2. Inject static login form CSS before </head>
# ---------------------------------------------------------------
$loginCss = @'
<style id="static-login-styles">
/* ===== Static Login Form ===== */
.static-login-form{padding:4px 0}
.static-login-tabs{display:flex;margin-bottom:20px;border-bottom:1px solid #eee}
.static-login-tab{font-size:15px;font-weight:600;color:#111;padding-bottom:10px;border-bottom:2px solid #2062e6;cursor:pointer}
.static-login-field{margin-bottom:14px;position:relative}
.static-login-label{display:block;font-size:12px;color:#999;margin-bottom:4px}
.static-login-input{width:100%;height:40px;border:1px solid #ddd;border-radius:6px;padding:0 12px;font-size:14px;color:#333;box-sizing:border-box;outline:none;transition:border-color .2s;background:#fafafa}
.static-login-input:focus{border-color:#2062e6;background:#fff}
.static-login-opts{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;font-size:12px;color:#999}
.static-login-remember{display:flex;align-items:center;gap:4px;cursor:pointer}
.static-login-remember input{cursor:pointer;accent-color:#2062e6}
.static-login-forgot{color:#2062e6;text-decoration:none;font-size:12px}
.static-login-forgot:hover{text-decoration:underline}
.static-login-btn{width:100%;height:40px;background:#2062e6;color:#fff;border:none;border-radius:6px;font-size:15px;cursor:pointer;letter-spacing:4px;font-weight:500;transition:background .2s}
.static-login-btn:hover{background:#1a52c5}
.static-login-btn:active{background:#1344a8}
.static-login-tip{font-size:11px;color:#bbb;text-align:center;margin-top:14px}
#alibaba-login-iframe-loading{display:none}
</style>
'@
$content = $content -replace '(</head>)', "$loginCss`$1"
Write-Host "[OK] Static login CSS injected before </head>"

# ---------------------------------------------------------------
# 3. Replace the havanalogin iframe block with a static form
# ---------------------------------------------------------------
$staticForm = @'
<div id="alibaba-login-iframe" class="iframe-loaded">
              <div id="alibaba-login-iframe-loading"></div>
              <div class="static-login-form">
                <div class="static-login-tabs">
                  <span class="static-login-tab">账号密码登录</span>
                </div>
                <div class="static-login-field">
                  <input type="text" id="login-username" class="static-login-input"
                    placeholder="手机号 / 账号 / 邮箱" autocomplete="username" />
                </div>
                <div class="static-login-field">
                  <input type="password" id="login-password" class="static-login-input"
                    placeholder="登录密码" autocomplete="current-password" />
                </div>
                <div class="static-login-opts">
                  <label class="static-login-remember">
                    <input type="checkbox" id="login-keep" /> 保持登录
                  </label>
                  <a href="#" class="static-login-forgot">忘记密码</a>
                </div>
                <button class="static-login-btn" onclick="window.location.href='index.html'">登&nbsp;&nbsp;录</button>
                <p class="static-login-tip">登录即视为同意服务协议</p>
              </div>
            </div>
'@

# Match the entire alibaba-login-iframe div (including the iframe inside it)
$iframePattern = '<div id="alibaba-login-iframe"[^>]*>[\s\S]*?</div>\s*</div>\s*(?=</div>\s*</div>\s*</div>)'
$replaced = [regex]::Replace($content, $iframePattern, $staticForm, [System.Text.RegularExpressions.RegexOptions]::Singleline)

if ($replaced -eq $content) {
    Write-Host "[WARN] iframe pattern did not match — trying fallback pattern..."
    # Fallback: match by iframe src
    $iframePattern2 = '<div id="alibaba-login-iframe"[^>]*>.*?havanalogin\.taobao\.com.*?</iframe>\s*</div>'
    $replaced = [regex]::Replace($content, $iframePattern2, $staticForm, [System.Text.RegularExpressions.RegexOptions]::Singleline)
    if ($replaced -eq $content) {
        Write-Host "[ERR] Could not locate iframe block — no changes made to form"
    } else {
        Write-Host "[OK] iframe replaced (fallback pattern)"
        $content = $replaced
    }
} else {
    Write-Host "[OK] iframe replaced with static login form"
    $content = $replaced
}

# ---------------------------------------------------------------
# 4. Save
# ---------------------------------------------------------------
[System.IO.File]::WriteAllText($htmlFile, $content, [System.Text.Encoding]::UTF8)
Write-Host "[OK] login.html saved"

# ---------------------------------------------------------------
# 5. Verify
# ---------------------------------------------------------------
$verify = [System.IO.File]::ReadAllText($htmlFile, [System.Text.Encoding]::UTF8)
Write-Host ""
Write-Host "=== Verification ==="
Write-Host "havanalogin refs remaining: $(([regex]::Matches($verify, 'havanalogin')).Count)"
Write-Host "static-login-form present:  $(([regex]::Matches($verify, 'static-login-form')).Count)"
Write-Host "redirect to index.html:     $(([regex]::Matches($verify, `"index\.html'`")).Count)"
Write-Host "TRACKING REMOVED total:     $(([regex]::Matches($verify, 'TRACKING REMOVED')).Count)"
