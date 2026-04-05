# inject_login_form.ps1
# Replaces the havanalogin iframe in login.html with the exact form from loginFrame.html
# Login button redirects to index.html

$htmlFile  = "e:\Whale\taobaoqianniu.com\login.html"
$sycmCssFile = "e:\Whale\taobaoqianniu.com\assets\login\sycm-iframe-style.css"

# ---------------------------------------------------------------------------
# Helper: build Chinese strings from Unicode codepoints (avoids PS GBK issue)
# ---------------------------------------------------------------------------
function UC([int[]]$pts) { ($pts | ForEach-Object { [char]$_ }) -join '' }

$t_acc    = UC @(0x8D26,0x53F7,0x540D)                                          # 账号名
$t_ph     = UC @(0x8D26,0x53F7,0x540D,0x002F,0x90AE,0x7BB1,0x002F,0x624B,0x673A,0x53F7) # 账号名/邮箱/手机号
$t_pw_lbl = UC @(0x8BF7,0x8F93,0x5165,0x5BC6,0x7801)                            # 请输入密码
$t_pw_ph  = UC @(0x8BF7,0x8F93,0x5165,0x767B,0x5F55,0x5BC6,0x7801)              # 请输入登录密码
$t_forgot = UC @(0x5FD8,0x8BB0,0x767B,0x5F55,0x5BC6,0x7801,0xFF1F)              # 忘记登录密码？
$t_login  = UC @(0x767B,0x5F55)                                                  # 登录
$t_reg    = UC @(0x514D,0x8D39,0x6CE8,0x518C)                                   # 免费注册

# ---------------------------------------------------------------------------
# Step 1 — Save sycm-iframe-style.css locally (flattened for browser compat)
# ---------------------------------------------------------------------------
$sycmCss = @"
/* sycm-login-css 0.0.1 - flattened for CSS nesting compat */
#container { margin: auto }

#login {
  background: #fff;
  border-radius: 12px;
  position: relative;
  font-family: PingFangSC-Regular
}

/* flattened from nested rule */
#login.login-label-text .fm-field .fm-label label { display: none; }
#login.login-label-text .fm-field .fm-label .forgot-pwd-link {
  display: inline-block;
  position: absolute;
  bottom: -118px;
  left: -4px;
}

#login .login-blocks a { color: #666; margin-left: 14px; margin-bottom: 4px }

#login .reg-link { margin: 18px 0px 0px; }

#login .fm-field { margin-bottom: 18px; }

#login .fm-field .fm-text {
  padding-left: 12px;
  background: #f7f8fa;
  border-radius: 9px;
  border: none;
  height: 42px
}

.forgot-password-a-link { margin-left: 0 }

#login .fm-button {
  background: #3d5eff;
  border-radius: 12px;
  border: none;
  margin-top: 14px;
  height: 42px
}

input:-webkit-autofill { -webkit-box-shadow: 0 0 0 1000px #f7f8fa inset }

.login-error { border: none; background: 0 0; color: red }
.login-error .iconfont { display: none }
.login-error .login-error-msg { font-size: 14px; padding-left: 4px; }

#login-error {
  width: 300px;
  background: #ffe6e6;
  border-radius: 6px;
  font-family: PingFangSC-Regular;
  font-size: 14px;
  color: red;
  align-items: center;
  margin-bottom: 0px;
}
"@
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($sycmCssFile, $sycmCss, $utf8NoBom)
Write-Host "Saved: $sycmCssFile"

# ---------------------------------------------------------------------------
# Step 2 — Build the form HTML (exact structure from loginFrame.html)
# ---------------------------------------------------------------------------
$formHtml = @"
<div id="alibaba-login-iframe" class="iframe-loaded">
  <div id="alibaba-login-iframe-loading" style="display:none;"></div>
  <div id="login" class="width-vertical login-label-text login-view-password sycm_new">
    <div class="login-content nc-outer-box">
      <div class="login-password">
        <div id="login-error" class="login-error" style="display:none;">
          <i class="iconfont icon-warning"></i>
          <div class="login-error-msg"></div>
        </div>
        <form id="login-form" class="login-form" onsubmit="window.location.href='index.html';return false;">
          <div class="fm-field">
            <label class="fm-label"><span><label>TACC</label></span></label>
            <div class="input-plain-wrap input-wrap-loginid">
              <input name="fm-login-id" type="text" class="fm-text" id="fm-login-id"
                tabindex="1" aria-label="TAPH" placeholder="TAPH" autocapitalize="off">
            </div>
          </div>
          <div class="fm-field">
            <label class="fm-label">
              <span>
                <label>TPWLBL</label>
                <div class="login-blocks forgot-pwd-link">
                  <a href="#" class="forgot-password-a-link">TFGT</a>
                </div>
              </span>
            </label>
            <div class="input-plain-wrap input-wrap-password">
              <input name="fm-login-password" type="password" class="fm-text" id="fm-login-password"
                tabindex="2" aria-label="TPWPH" placeholder="TPWPH" maxlength="40" autocapitalize="off">
            </div>
          </div>
          <div class="fm-btn">
            <button type="button" tabindex="3"
              class="fm-button fm-submit password-login"
              onclick="window.location.href='index.html'">TLOGIN</button>
          </div>
          <div class="login-blocks reg-link">
            <a href="#" class="register-a-link">TREG</a>
          </div>
        </form>
      </div>
    </div>
    <div class="extra-login-content"></div>
  </div>
</div>
"@

# Substitute Chinese placeholders
$formHtml = $formHtml.Replace("TACC",   $t_acc)
$formHtml = $formHtml.Replace("TAPH",   $t_ph)
$formHtml = $formHtml.Replace("TPWLBL", $t_pw_lbl)
$formHtml = $formHtml.Replace("TFGT",   $t_forgot)
$formHtml = $formHtml.Replace("TPWPH",  $t_pw_ph)
$formHtml = $formHtml.Replace("TLOGIN", $t_login)
$formHtml = $formHtml.Replace("TREG",   $t_reg)

# ---------------------------------------------------------------------------
# Step 3 — CSS link tags to inject
# ---------------------------------------------------------------------------
$cssLinks = @"
<link rel="stylesheet" href="assets/login/havana-login.css">
<link rel="stylesheet" href="assets/login/sycm-iframe-style.css">
"@

# ---------------------------------------------------------------------------
# Step 4 — Read login.html (byte-safe UTF-8)
# ---------------------------------------------------------------------------
$bytes   = [System.IO.File]::ReadAllBytes($htmlFile)
$content = [System.Text.Encoding]::UTF8.GetString($bytes)
Write-Host "Read login.html: $($content.Length) chars"

# ---------------------------------------------------------------------------
# Step 5 — Inject CSS links before </head> (only if not already present)
# ---------------------------------------------------------------------------
if (-not $content.Contains("sycm-iframe-style.css")) {
    $content = $content.Replace("</head>", $cssLinks + "`n</head>")
    Write-Host "Injected CSS links"
} else {
    Write-Host "CSS links already present — skipping"
}

# ---------------------------------------------------------------------------
# Step 6 — Replace the iframe block with the form
# ---------------------------------------------------------------------------
$oldIframePattern = '(?s)<div\s+id="alibaba-login-iframe"[^>]*>.*?</div>\s*'
$replaced = [regex]::Replace($content, $oldIframePattern, $formHtml + "`n",
    [System.Text.RegularExpressions.RegexOptions]::Singleline, [TimeSpan]::FromSeconds(30))

if ($replaced -eq $content) {
    Write-Host "WARNING: pattern not matched — no replacement made"
} else {
    $content = $replaced
    Write-Host "Replaced iframe block with form"
}

# ---------------------------------------------------------------------------
# Step 7 — Also comment out the alibaba-login-box JS initialiser if present
# ---------------------------------------------------------------------------
# (no-op if not found)

# ---------------------------------------------------------------------------
# Step 8 — Write back UTF-8 no-BOM
# ---------------------------------------------------------------------------
[System.IO.File]::WriteAllText($htmlFile, $content, $utf8NoBom)
Write-Host "Saved login.html"

# ---------------------------------------------------------------------------
# Step 9 — Verify
# ---------------------------------------------------------------------------
$v = [System.IO.File]::ReadAllText($htmlFile, [System.Text.Encoding]::UTF8)
Write-Host ""
Write-Host "=== Verification ==="
Write-Host "havana-login.css linked : $($v.Contains('havana-login.css'))"
Write-Host "sycm-iframe-style linked: $($v.Contains('sycm-iframe-style.css'))"
Write-Host "login-form present      : $($v.Contains('id=""login-form""'))"
Write-Host "fm-button present       : $($v.Contains('fm-button'))"
Write-Host "iframe removed          : $(-not $v.Contains('havanalogin.taobao.com'))"
Write-Host "onclick redirect        : $($v.Contains(""window.location.href='index.html'""))"
