$baseDir = "e:\Whale\taobaoqianniu.com"
$loginDir = "$baseDir\assets\login"
$fontsDir = "$baseDir\assets\fonts"
$htmlFile = "$baseDir\login.html"

$content = [System.IO.File]::ReadAllText($htmlFile, [System.Text.Encoding]::UTF8)

# ------------------------------------------------------------------
# Resources to download: [remoteUrl, localFileName, localRelPath]
# ------------------------------------------------------------------
$resources = @(
    # JS
    @{ url="https://g.alicdn.com/AWSC/AWSC/awsc.js";                           file="awsc.js" },
    @{ url="https://o.alicdn.com/baxia/baxia-entry-gray/index.js";             file="baxia-entry-gray.js" },
    @{ url="https://g.alicdn.com/vip/havana-login/0.3.9/js/mini-login-embedder-min.js"; file="mini-login-embedder-min.js" },
    @{ url="https://g.alicdn.com/dt/op-eportal/2.0.79/login.js";               file="op-eportal-login.js" },
    @{ url="https://g.alicdn.com/dt/op-eportal/2.0.79/vendors.js";             file="op-eportal-vendors.js" },
    @{ url="https://g.alicdn.com/dt/sycm-vendors/1.0.7/index.js";              file="sycm-vendors.js" },
    @{ url="https://g.alicdn.com/sd/baxia/2.5.36/baxiaCommon.js";              file="baxiaCommon.js" },
    @{ url="https://g.alicdn.com/sd/sufei/0.1.3/app/common/sufei-caller.js";   file="sufei-caller.js" },
    # CSS
    @{ url="https://g.alicdn.com/dt/op-eportal/2.0.79/login.css";              file="op-eportal-login.css" },
    @{ url="https://g.alicdn.com/dt/op-eportal/2.0.79/vendors.css";            file="op-eportal-vendors.css" },
    # Images
    @{ url="https://gw.alicdn.com/tfs/TB1YB7vbipE_u4jSZKbXXbCUVXa-64-64.png"; file="TB1YB7vbipE_u4jSZKbXXbCUVXa-64-64.png" },
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN01RTI7aJ1LFhvSrsCHp_!!6000000001270-0-tps-3840-1000.jpg"; file="login-bg.jpg" },
    @{ url="https://img.alicdn.com/tps/TB1WuqgLpXXXXaZXFXXXXXXXXXX-392-404.png"; file="TB1WuqgLpXXXXaZXFXXXXXXXXXX-392-404.png" }
)

$wc = New-Object System.Net.WebClient
$wc.Headers.Add("User-Agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")

foreach ($r in $resources) {
    $dest = "$loginDir\$($r.file)"
    if (Test-Path $dest) {
        Write-Host "[SKIP] $($r.file) already exists"
        continue
    }
    try {
        Write-Host "[DL]   $($r.url)"
        $wc.DownloadFile($r.url, $dest)
        $size = (Get-Item $dest).Length
        Write-Host "       -> $($r.file) ($size bytes)"
    } catch {
        Write-Host "[ERR]  $($r.url) : $_"
    }
}
$wc.Dispose()

Write-Host "`n=== Downloads complete. Patching HTML... ==="

# ------------------------------------------------------------------
# Replace remote URLs → local relative paths
# ------------------------------------------------------------------

# JS files
$content = $content -replace 'https://g\.alicdn\.com/AWSC/AWSC/awsc\.js', 'assets/login/awsc.js'
$content = $content -replace 'https://o\.alicdn\.com/baxia/baxia-entry-gray/index\.js', 'assets/login/baxia-entry-gray.js'
$content = $content -replace 'https://g\.alicdn\.com/vip/havana-login/0\.3\.9/js/mini-login-embedder-min\.js', 'assets/login/mini-login-embedder-min.js'
$content = $content -replace '(?:https:)?//g\.alicdn\.com/dt/op-eportal/2\.0\.79/login\.js', 'assets/login/op-eportal-login.js'
$content = $content -replace '(?:https:)?//g\.alicdn\.com/dt/op-eportal/2\.0\.79/vendors\.js', 'assets/login/op-eportal-vendors.js'
$content = $content -replace '(?:https:)?//g\.alicdn\.com/dt/sycm-vendors/1\.0\.7/index\.js', 'assets/login/sycm-vendors.js'
$content = $content -replace '(?:https:)?//g\.alicdn\.com/sd/baxia/2\.5\.36/baxiaCommon\.js', 'assets/login/baxiaCommon.js'
$content = $content -replace '(?:https:)?//g\.alicdn\.com/sd/sufei/0\.1\.3/app/common/sufei-caller\.js(\?[^"''>\s]*)?', 'assets/login/sufei-caller.js'

# CSS files
$content = $content -replace '(?:https:)?//g\.alicdn\.com/dt/op-eportal/2\.0\.79/login\.css', 'assets/login/op-eportal-login.css'
$content = $content -replace '(?:https:)?//g\.alicdn\.com/dt/op-eportal/2\.0\.79/vendors\.css', 'assets/login/op-eportal-vendors.css'

# Images
$content = $content -replace 'https://gw\.alicdn\.com/tfs/TB1YB7vbipE_u4jSZKbXXbCUVXa-64-64\.png', 'assets/login/TB1YB7vbipE_u4jSZKbXXbCUVXa-64-64.png'
$content = $content -replace 'https://img\.alicdn\.com/imgextra/i2/O1CN01RTI7aJ1LFhvSrsCHp_!!6000000001270-0-tps-3840-1000\.jpg', 'assets/login/login-bg.jpg'
$content = $content -replace 'https://img\.alicdn\.com/tps/TB1WuqgLpXXXXaZXFXXXXXXXXXX-392-404\.png', 'assets/login/TB1WuqgLpXXXXaZXFXXXXXXXXXX-392-404.png'

# Fonts (already in assets/fonts/)
$content = $content -replace 'https://at\.alicdn\.com/t/font_148784_v4ggb6wrjmkotj4i\.eot(\?[^)"\x27\s]*)?', 'assets/fonts/font_148784_v4ggb6wrjmkotj4i.eot'
$content = $content -replace 'https://at\.alicdn\.com/t/font_148784_v4ggb6wrjmkotj4i\.svg(#[^)"\x27\s]*)?', 'assets/fonts/font_148784_v4ggb6wrjmkotj4i.svg#iconfont'
$content = $content -replace 'https://at\.alicdn\.com/t/font_148784_v4ggb6wrjmkotj4i\.ttf(\?[^)"\x27\s]*)?', 'assets/fonts/font_148784_v4ggb6wrjmkotj4i.ttf'
$content = $content -replace 'https://at\.alicdn\.com/t/font_148784_v4ggb6wrjmkotj4i\.woff(\?[^)"\x27\s]*)?', 'assets/fonts/font_148784_v4ggb6wrjmkotj4i.woff'

# ------------------------------------------------------------------
# Comment out tracking / analytics script tags
# ------------------------------------------------------------------

# AWSC et tracker
$content = $content -replace '(<script[^>]+AWSC/et/[^>]+></script>)', '<!-- [TRACKING REMOVED] $1 -->'

# aplus analytics
$content = $content -replace '(<script[^>]+alilog/mlog/aplus_v2[^>]+></script>)', '<!-- [TRACKING REMOVED] $1 -->'

# op-sycm-arms monitoring
$content = $content -replace '(<script[^>]+op-sycm-arms[^>]+></script>)', '<!-- [TRACKING REMOVED] $1 -->'

# tb tracker
$content = $content -replace '(<script[^>]+tb/tracker[^>]+></script>)', '<!-- [TRACKING REMOVED] $1 -->'

# mmstat analytics
$content = $content -replace '(<script[^>]+log\.mmstat\.com[^>]+></script>)', '<!-- [TRACKING REMOVED] $1 -->'

# ------------------------------------------------------------------
# Save result
# ------------------------------------------------------------------
[System.IO.File]::WriteAllText($htmlFile, $content, [System.Text.Encoding]::UTF8)
Write-Host "=== login.html saved successfully ==="

# Verify: count remaining http references
$verifyPattern = '(?:src|href)=["' + "'" + '](https?:|//)[^"' + "'" + '>\s]+'
$remaining = [regex]::Matches($content, $verifyPattern) | ForEach-Object { $_.Value } | Sort-Object -Unique
Write-Host "`n=== Remaining external src/href references ($($remaining.Count)) ==="
$remaining | ForEach-Object { Write-Host "  $_" }
