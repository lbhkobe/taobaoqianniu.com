$htmlFile = "e:\Whale\taobaoqianniu.com\login.html"

# Read as UTF-8 bytes -> decode properly
$bytes   = [System.IO.File]::ReadAllBytes($htmlFile)
$content = [System.Text.Encoding]::UTF8.GetString($bytes)

# ---- Build correct Chinese strings from Unicode codepoints (no literals) ----
function UC([int[]]$pts) { ($pts | ForEach-Object { [char]$_ }) -join '' }

$ti  = UC @(0x8D26,0x53F7,0x5BC6,0x7801,0x767B,0x5F55)                        # 账号密码登录
$u   = (UC @(0x624B,0x673A,0x53F7)) + ' / ' + (UC @(0x8D26,0x53F7)) + ' / ' + (UC @(0x90AE,0x7BB1))  # 手机号 / 账号 / 邮箱
$p   = UC @(0x767B,0x5F55,0x5BC6,0x7801)                                       # 登录密码
$kp  = UC @(0x4FDD,0x6301,0x767B,0x5F55)                                       # 保持登录
$fg  = UC @(0x5FD8,0x8BB0,0x5BC6,0x7801)                                       # 忘记密码
$btn = (UC @(0x767B)) + '&nbsp;&nbsp;' + (UC @(0x5F55))                        # 登&nbsp;&nbsp;录
$tip = UC @(0x767B,0x5F55,0x5373,0x89C6,0x4E3A,0x540C,0x610F,0x670D,0x52A1,0x534F,0x8BAE) # 登录即视为同意服务协议

# ---- Corrected form block ----
$correctForm = @"
<div id="alibaba-login-iframe" class="iframe-loaded">
              <div id="alibaba-login-iframe-loading"></div>
              <div class="static-login-form">
                <div class="static-login-tabs">
                  <span class="static-login-tab">$ti</span>
                </div>
                <div class="static-login-field">
                  <input type="text" id="login-username" class="static-login-input"
                    placeholder="$u" autocomplete="username" />
                </div>
                <div class="static-login-field">
                  <input type="password" id="login-password" class="static-login-input"
                    placeholder="$p" autocomplete="current-password" />
                </div>
                <div class="static-login-opts">
                  <label class="static-login-remember">
                    <input type="checkbox" id="login-keep" /> $kp
                  </label>
                  <a href="#" class="static-login-forgot">$fg</a>
                </div>
                <button class="static-login-btn" onclick="window.location.href='index.html'">$btn</button>
                <p class="static-login-tip">$tip</p>
              </div>
            </div>
"@

# ---- Match and replace the entire alibaba-login-iframe div ----
$pattern = '(?s)<div id="alibaba-login-iframe"[^>]*>.*?</div>\s*</div>\s*(?=</div>)'
$newContent = [regex]::Replace($content, $pattern, $correctForm)

if ($newContent -eq $content) {
    Write-Host "[WARN] Primary pattern not matched, trying fallback..."
    $pattern2 = '(?s)<div id="alibaba-login-iframe".*?</div>\s*</div>'
    $newContent = [regex]::Replace($content, $pattern2, $correctForm)
    if ($newContent -eq $content) {
        Write-Host "[ERR] No match found"
        exit 1
    }
    Write-Host "[OK] Replaced with fallback pattern"
} else {
    Write-Host "[OK] Replaced with primary pattern"
}

# ---- Write back as UTF-8 without BOM ----
$utf8NoBom = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($htmlFile, $newContent, $utf8NoBom)
Write-Host "[OK] login.html saved (UTF-8 no BOM)"

# ---- Verify ----
$v = [System.IO.File]::ReadAllText($htmlFile, [System.Text.Encoding]::UTF8)
Write-Host ""
Write-Host "=== Verify ==="
Write-Host "static-login-tab in file:  $(([regex]::Matches($v,'static-login-tab')).Count)"
Write-Host "Correct title present:     $($v.Contains($ti))"
Write-Host "Correct placeholder:       $($v.Contains($u))"
Write-Host "redirect index.html:       $($v.Contains(""index.html'""))"
