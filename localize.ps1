# Localize all remote resources in index.html
$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"

# Create asset subdirectories
New-Item -ItemType Directory -Force -Path "$assetsDir\img" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\fonts" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\js" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\css" | Out-Null

function Download-File {
    param($url, $dest)
    if (Test-Path $dest) {
        Write-Host "SKIP (exists): $dest"
        return
    }
    $fullUrl = $url
    if ($url.StartsWith("//")) { $fullUrl = "https:" + $url }
    try {
        Write-Host "Downloading: $fullUrl"
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing
        Write-Host "  OK -> $dest"
    } catch {
        Write-Host "  FAIL: $_"
    }
}

# ---- Images ----
$images = @(
    @{ url="//img.alicdn.com/tfs/TB1AAIlzwHqK1RjSZFPXXcwapXa-76-32.png"; file="img\TB1AAIlzwHqK1RjSZFPXXcwapXa-76-32.png" },
    @{ url="//img.alicdn.com/tfs/TB1Hz.ezCzqK1RjSZFLXXcn2XXa-76-32.png"; file="img\TB1Hz.ezCzqK1RjSZFLXXcn2XXa-76-32.png" },
    @{ url="//img.alicdn.com/tfs/TB1cAf8zrvpK1RjSZPiXXbmwXXa-76-32.png"; file="img\TB1cAf8zrvpK1RjSZPiXXbmwXXa-76-32.png" },
    @{ url="//img.alicdn.com/tfs/TB1C1EWszDpK1RjSZFrXXa78VXa-26-10.png"; file="img\TB1C1EWszDpK1RjSZFrXXa78VXa-26-10.png" },
    @{ url="//img.alicdn.com/tfs/TB15XiXgY2pK1RjSZFsXXaNlXXa-80-75.png"; file="img\TB15XiXgY2pK1RjSZFsXXaNlXXa-80-75.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN0187ACMx1gHAtDfPTsE_!!6000000004116-1-tps-160-200.gif"; file="img\O1CN0187ACMx1gHAtDfPTsE_!!6000000004116-1-tps-160-200.gif" },
    @{ url="https://img.alicdn.com/tps/TB1CG0ZMpXXXXbyXpXXXXXXXXXX-427-159.png"; file="img\TB1CG0ZMpXXXXbyXpXXXXXXXXXX-427-159.png" },
    @{ url="https://img.alicdn.com/tps/TB1PaHgMpXXXXbvXpXXXXXXXXXX-62-62.png"; file="img\TB1PaHgMpXXXXbvXpXXXXXXXXXX-62-62.png" },
    @{ url="https://img.alicdn.com/tps/TB1cFvSMpXXXXc1XFXXXXXXXXXX-124-124.png"; file="img\TB1cFvSMpXXXXc1XFXXXXXXXXXX-124-124.png" },
    @{ url="https://img.alicdn.com/tps/TB13D_mKpXXXXaAapXXXXXXXXXX-80-80.png"; file="img\TB13D_mKpXXXXaAapXXXXXXXXXX-80-80.png" },
    @{ url="//img.alicdn.com/tps/TB14m1NKFXXXXXMaXXXXXXXXXXX-48-48.ico"; file="img\TB14m1NKFXXXXXMaXXXXXXXXXXX-48-48.ico" }
)
foreach ($img in $images) {
    Download-File -url $img.url -dest "$assetsDir\$($img.file)"
}

# ---- Fonts ----
$fonts = @(
    @{ url="//at.alicdn.com/t/a/font_1937921_93tqrfhy4k6.woff2?t=1701252529038"; file="fonts\font_1937921_93tqrfhy4k6.woff2" },
    @{ url="//at.alicdn.com/t/a/font_1937921_93tqrfhy4k6.woff?t=1701252529038"; file="fonts\font_1937921_93tqrfhy4k6.woff" },
    @{ url="//at.alicdn.com/t/a/font_1937921_93tqrfhy4k6.ttf?t=1701252529038"; file="fonts\font_1937921_93tqrfhy4k6.ttf" },
    @{ url="//at.alicdn.com/t/font_3546087_ntietpvmoys.woff?t=1658750940702"; file="fonts\font_3546087_ntietpvmoys.woff" },
    @{ url="//at.alicdn.com/t/font_3546087_ntietpvmoys.ttf?t=1658750940702"; file="fonts\font_3546087_ntietpvmoys.ttf" }
)
foreach ($font in $fonts) {
    Download-File -url $font.url -dest "$assetsDir\$($font.file)"
}

# ---- JS ----
$scripts = @(
    @{ url="//o.alicdn.com/tbpc/securitySDK/securitySDK.umd.js"; file="js\securitySDK.umd.js" },
    @{ url="//g.alicdn.com/dt/sycm-micro-v2/2.0.188/Notice.e376.chunk.js"; file="js\Notice.e376.chunk.js" },
    @{ url="//g.alicdn.com/dt/sycm-micro-v2/2.0.188/0.e376.chunk.js"; file="js\0.e376.chunk.js" },
    @{ url="https://g.alicdn.com/dt/pro-layout/2.0.16/dist/AlifeSycmProLayout.js"; file="js\AlifeSycmProLayout.js" },
    @{ url="https://g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/view.js"; file="js\view.js" },
    @{ url="https://g.alicdn.com/mtb/lib-mtop/2.6.1/mtop.js"; file="js\mtop.js" },
    @{ url="//g.alicdn.com/alilog/mlog/aplus_v2.js"; file="js\aplus_v2.js" },
    @{ url="//g.alicdn.com/dt/op-sycm-arms/0.0.68/index.js"; file="js\op-sycm-arms.index.js" }
)
foreach ($s in $scripts) {
    Download-File -url $s.url -dest "$assetsDir\$($s.file)"
}

# ---- CSS ----
$cssList = @(
    @{ url="https://g.alicdn.com/dt/pro-layout/2.0.16/dist/AlifeSycmProLayout.css"; file="css\AlifeSycmProLayout.css" },
    @{ url="https://g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/view.css"; file="css\view.css" }
)
foreach ($c in $cssList) {
    Download-File -url $c.url -dest "$assetsDir\$($c.file)"
}

Write-Host ""
Write-Host "=== All downloads complete. Now patching index.html ==="

# Read the HTML
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# ---- Replace images ----
$html = $html -replace [regex]::Escape("//img.alicdn.com/tfs/TB1AAIlzwHqK1RjSZFPXXcwapXa-76-32.png"), "assets/img/TB1AAIlzwHqK1RjSZFPXXcwapXa-76-32.png"
$html = $html -replace [regex]::Escape("//img.alicdn.com/tfs/TB1Hz.ezCzqK1RjSZFLXXcn2XXa-76-32.png"), "assets/img/TB1Hz.ezCzqK1RjSZFLXXcn2XXa-76-32.png"
$html = $html -replace [regex]::Escape("//img.alicdn.com/tfs/TB1cAf8zrvpK1RjSZPiXXbmwXXa-76-32.png"), "assets/img/TB1cAf8zrvpK1RjSZPiXXbmwXXa-76-32.png"
$html = $html -replace [regex]::Escape("//img.alicdn.com/tfs/TB1C1EWszDpK1RjSZFrXXa78VXa-26-10.png"), "assets/img/TB1C1EWszDpK1RjSZFrXXa78VXa-26-10.png"
$html = $html -replace [regex]::Escape("//img.alicdn.com/tfs/TB15XiXgY2pK1RjSZFsXXaNlXXa-80-75.png"), "assets/img/TB15XiXgY2pK1RjSZFsXXaNlXXa-80-75.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN0187ACMx1gHAtDfPTsE_!!6000000004116-1-tps-160-200.gif"), "assets/img/O1CN0187ACMx1gHAtDfPTsE_!!6000000004116-1-tps-160-200.gif"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/tps/TB1CG0ZMpXXXXbyXpXXXXXXXXXX-427-159.png"), "assets/img/TB1CG0ZMpXXXXbyXpXXXXXXXXXX-427-159.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/tps/TB1PaHgMpXXXXbvXpXXXXXXXXXX-62-62.png"), "assets/img/TB1PaHgMpXXXXbvXpXXXXXXXXXX-62-62.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/tps/TB1cFvSMpXXXXc1XFXXXXXXXXXX-124-124.png"), "assets/img/TB1cFvSMpXXXXc1XFXXXXXXXXXX-124-124.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/tps/TB13D_mKpXXXXaAapXXXXXXXXXX-80-80.png"), "assets/img/TB13D_mKpXXXXaAapXXXXXXXXXX-80-80.png"
$html = $html -replace [regex]::Escape("//img.alicdn.com/tps/TB14m1NKFXXXXXMaXXXXXXXXXXX-48-48.ico"), "assets/img/TB14m1NKFXXXXXMaXXXXXXXXXXX-48-48.ico"

# ---- Replace fonts ----
$html = $html -replace "//at\.alicdn\.com/t/a/font_1937921_93tqrfhy4k6\.woff2\?t=\d+", "assets/fonts/font_1937921_93tqrfhy4k6.woff2"
$html = $html -replace "//at\.alicdn\.com/t/a/font_1937921_93tqrfhy4k6\.woff\?t=\d+", "assets/fonts/font_1937921_93tqrfhy4k6.woff"
$html = $html -replace "//at\.alicdn\.com/t/a/font_1937921_93tqrfhy4k6\.ttf\?t=\d+", "assets/fonts/font_1937921_93tqrfhy4k6.ttf"
$html = $html -replace "//at\.alicdn\.com/t/font_3546087_ntietpvmoys\.woff\?t=\d+", "assets/fonts/font_3546087_ntietpvmoys.woff"
$html = $html -replace "//at\.alicdn\.com/t/font_3546087_ntietpvmoys\.ttf\?t=\d+", "assets/fonts/font_3546087_ntietpvmoys.ttf"

# ---- Replace JS ----
$html = $html -replace [regex]::Escape("//o.alicdn.com/tbpc/securitySDK/securitySDK.umd.js"), "assets/js/securitySDK.umd.js"
$html = $html -replace [regex]::Escape("//g.alicdn.com/dt/sycm-micro-v2/2.0.188/Notice.e376.chunk.js"), "assets/js/Notice.e376.chunk.js"
$html = $html -replace [regex]::Escape("//g.alicdn.com/dt/sycm-micro-v2/2.0.188/0.e376.chunk.js"), "assets/js/0.e376.chunk.js"
$html = $html -replace [regex]::Escape("https://g.alicdn.com/dt/pro-layout/2.0.16/dist/AlifeSycmProLayout.js"), "assets/js/AlifeSycmProLayout.js"
$html = $html -replace [regex]::Escape("https://g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/view.js"), "assets/js/view.js"
$html = $html -replace [regex]::Escape("https://g.alicdn.com/mtb/lib-mtop/2.6.1/mtop.js"), "assets/js/mtop.js"
$html = $html -replace [regex]::Escape("//g.alicdn.com/alilog/mlog/aplus_v2.js"), "assets/js/aplus_v2.js"
$html = $html -replace [regex]::Escape("//g.alicdn.com/dt/op-sycm-arms/0.0.68/index.js"), "assets/js/op-sycm-arms.index.js"

# ---- Replace CSS ----
$html = $html -replace [regex]::Escape("https://g.alicdn.com/dt/pro-layout/2.0.16/dist/AlifeSycmProLayout.css"), "assets/css/AlifeSycmProLayout.css"
$html = $html -replace [regex]::Escape("https://g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/view.css"), "assets/css/view.css"

# Write back
[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)
Write-Host "index.html patched successfully!"
