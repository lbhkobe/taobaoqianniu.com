$htmlFile = "e:\Whale\taobaoqianniu.com\login.html"
$bytes   = [System.IO.File]::ReadAllBytes($htmlFile)
$content = [System.Text.Encoding]::UTF8.GetString($bytes)

# ── Unicode helpers ────────────────────────────────────────────
function UC([int[]]$pts) { ($pts | ForEach-Object { [char]$_ }) -join '' }

$t_title   = UC @(0x8D26,0x53F7,0x5BC6,0x7801,0x767B,0x5F55)                                          # 账号密码登录
$t_user    = UC @(0x8D26,0x53F7,0x540D,0x002F,0x90AE,0x7BB1,0x002F,0x624B,0x673A,0x53F7)              # 账号名/邮箱/手机号
$t_pass    = UC @(0x8BF7,0x8F93,0x5165,0x767B,0x5F55,0x5BC6,0x7801)                                   # 请输入登录密码
$t_login   = UC @(0x767B,0x5F55)                                                                        # 登录
$t_forgot  = UC @(0x5FD8,0x8BB0,0x767B,0x5F55,0x5BC6,0x7801,0xFF1F)                                   # 忘记登录密码？
$t_reg     = UC @(0x514D,0x8D39,0x6CE8,0x518C)                                                         # 免费注册

# ── 1. Replace <style id="static-login-styles"> with minimal overrides ──────
$minimalCss = @"
<style id="static-login-styles">
/* Sycm theme overrides for havana form */
#alibaba-login-iframe-loading{display:none}
.login-new-top-container-input .login-view-password{padding:0}
.login-new-top-container-input .login-title{font-size:15px;font-weight:700;color:#111;margin:0 0 16px;padding-bottom:12px;border-bottom:1px solid #eee;display:block}
.login-new-top-container-input .fm-field{margin-bottom:12px;position:relative}
.login-new-top-container-input .fm-text{width:100%;height:44px;border:none;border-radius:10px;background:#f5f5f5;padding:0 12px;font-size:14px;color:#333;box-sizing:border-box;outline:none;transition:background .2s}
.login-new-top-container-input .fm-text:focus{background:#ebebeb}
.login-new-top-container-input .fm-btn{margin-top:20px}
.login-new-top-container-input .fm-button{width:100%;height:44px;background:#3f64d8;border:none;border-radius:10px;font-size:16px;color:#fff;cursor:pointer;letter-spacing:2px;font-weight:500;transition:background .2s}
.login-new-top-container-input .fm-button:hover{background:#2f52c0}
.login-new-top-container-input .login-blocks{margin-top:14px;display:flex;justify-content:space-between;font-size:13px}
.login-new-top-container-input .login-blocks a{color:#ff7300;text-decoration:none;margin-left:0;font-size:13px;display:inline-block}
.login-new-top-container-input .login-blocks a:hover{text-decoration:underline}
</style>
"@

$content = [regex]::Replace($content, '<style id="static-login-styles">[\s\S]*?</style>', $minimalCss)
Write-Host "[OK] Replaced <style id=static-login-styles>"

# ── 2. Add havana-login.css <link> in <head> (before </head>) ────────────────
if ($content -notmatch 'havana-login\.css') {
    $content = $content -replace '(</head>)', '<link rel="stylesheet" href="assets/login/havana-login.css">' + "`n" + '$1'
    Write-Host "[OK] Injected havana-login.css link"
} else {
    Write-Host "[SKIP] havana-login.css already linked"
}

# ── 3. Replace the form block with proper Havana HTML ────────────────────────
$formHtml = @"
<div id="alibaba-login-iframe" class="iframe-loaded">
              <div id="alibaba-login-iframe-loading"></div>
              <div class="login-view login-view-password">
                <p class="login-title">$t_title</p>
                <div class="login-form">
                  <div class="fm-field input-wrap input-wrap-loginid">
                    <input class="fm-text" type="text" id="J_Login_Account"
                      placeholder="$t_user" autocomplete="username" />
                  </div>
                  <div class="fm-field input-wrap input-wrap-password">
                    <input class="fm-text" type="password" id="J_Login_Password"
                      placeholder="$t_pass" autocomplete="current-password" />
                  </div>
                  <div class="fm-btn">
                    <button class="fm-button" onclick="window.location.href='index.html'">$t_login</button>
                  </div>
                  <div class="login-blocks">
                    <a href="#" class="forgot-password-a-link">$t_forgot</a>
                    <a href="#" class="register-a-link">$t_reg</a>
                  </div>
                </div>
              </div>
            </div>
"@

$pattern = '(?s)<div id="alibaba-login-iframe"[^>]*>.*?</div>\s*</div>\s*(?=</div>)'
$newContent = [regex]::Replace($content, $pattern, $formHtml)

if ($newContent -eq $content) {
    Write-Host "[WARN] Primary pattern not matched, trying fallback..."
    $pattern2 = '(?s)<div id="alibaba-login-iframe".*?</div>\s*</div>'
    $newContent = [regex]::Replace($content, $pattern2, $formHtml)
    if ($newContent -eq $content) { Write-Host "[ERR] No match"; exit 1 }
    Write-Host "[OK] Form replaced (fallback)"
} else {
    Write-Host "[OK] Form replaced (primary)"
}

# ── 4. Save ───────────────────────────────────────────────────────────────────
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($htmlFile, $newContent, $utf8NoBom)
Write-Host "[OK] login.html saved (UTF-8 no BOM)"

# ── 5. Verify ─────────────────────────────────────────────────────────────────
$v = [System.IO.File]::ReadAllText($htmlFile, [System.Text.Encoding]::UTF8)
Write-Host ""
Write-Host "=== Verify ==="
Write-Host "havana-login.css linked:  $($v.Contains('havana-login.css'))"
Write-Host "login-view-password:      $($v.Contains('login-view-password'))"
Write-Host "fm-button present:        $($v.Contains('fm-button'))"
Write-Host "title correct:            $($v.Contains($t_title))"
Write-Host "forgot link correct:      $($v.Contains($t_forgot))"
Write-Host "redirect to index.html:   $($v.Contains(""index.html'""))"
