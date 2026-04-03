# Localize final batch of remote resources in index.html
$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
New-Item -ItemType Directory -Force -Path "$assetsDir\img" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\fonts" | Out-Null

function Download-File {
    param($url, $dest)
    if (Test-Path $dest) { Write-Host "SKIP: $(Split-Path $dest -Leaf)"; return }
    $fullUrl = if ($url.StartsWith("//")) { "https:" + $url } else { $url }
    try {
        Write-Host "DL: $fullUrl"
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing
        Write-Host "  OK"
    } catch { Write-Host "  FAIL: $_" }
}

$images = @(
    @{ url="https://img.alicdn.com/imgextra/i3/O1CN01jU2qRH27sGkSHMne7_!!6000000007852-0-tps-892-120.jpg"; file="img\O1CN01jU2qRH27sGkSHMne7_!!6000000007852-0-tps-892-120.jpg" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01T73Idi1F8TwsMDOo8_!!6000000000442-2-tps-68-68.png"; file="img\O1CN01T73Idi1F8TwsMDOo8_!!6000000000442-2-tps-68-68.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01sxSsYR29EXsycm3GQ_!!6000000008036-2-tps-440-440.png"; file="img\O1CN01sxSsYR29EXsycm3GQ_!!6000000008036-2-tps-440-440.png" },
    @{ url="https://img.alicdn.com/tps/TB1qWrlNFXXXXanXXXXXXXXXXXX-62-29.png"; file="img\TB1qWrlNFXXXXanXXXXXXXXXXXX-62-29.png" }
)
$fonts = @(
    @{ url="https://g.alicdn.com/dt/sycm-static-fonts/0.0.3/AlibabaPuHuiTi/Alibaba-PuHuiTi-Regular.ttf"; file="fonts\Alibaba-PuHuiTi-Regular.ttf" },
    @{ url="https://g.alicdn.com/dt/sycm-static-fonts/0.0.3/AlibabaPuHuiTi/Alibaba-PuHuiTi-Heavy.ttf"; file="fonts\Alibaba-PuHuiTi-Heavy.ttf" },
    @{ url="//at.alicdn.com/t/font_84613_ape6fck18n.woff2?t=1640672364619"; file="fonts\font_84613_ape6fck18n.woff2" },
    @{ url="//at.alicdn.com/t/font_84613_ape6fck18n.woff?t=1640672364619"; file="fonts\font_84613_ape6fck18n.woff" },
    @{ url="//at.alicdn.com/t/font_84613_ape6fck18n.ttf?t=1640672364619"; file="fonts\font_84613_ape6fck18n.ttf" }
)

foreach ($img in $images) { Download-File -url $img.url -dest "$assetsDir\$($img.file)" }
foreach ($f in $fonts) { Download-File -url $f.url -dest "$assetsDir\$($f.file)" }

Write-Host ""
Write-Host "=== Patching index.html ==="
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i3/O1CN01jU2qRH27sGkSHMne7_!!6000000007852-0-tps-892-120.jpg"), "assets/img/O1CN01jU2qRH27sGkSHMne7_!!6000000007852-0-tps-892-120.jpg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN01T73Idi1F8TwsMDOo8_!!6000000000442-2-tps-68-68.png"), "assets/img/O1CN01T73Idi1F8TwsMDOo8_!!6000000000442-2-tps-68-68.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN01sxSsYR29EXsycm3GQ_!!6000000008036-2-tps-440-440.png"), "assets/img/O1CN01sxSsYR29EXsycm3GQ_!!6000000008036-2-tps-440-440.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/tps/TB1qWrlNFXXXXanXXXXXXXXXXXX-62-29.png"), "assets/img/TB1qWrlNFXXXXanXXXXXXXXXXXX-62-29.png"
$html = $html -replace [regex]::Escape("https://g.alicdn.com/dt/sycm-static-fonts/0.0.3/AlibabaPuHuiTi/Alibaba-PuHuiTi-Regular.ttf"), "assets/fonts/Alibaba-PuHuiTi-Regular.ttf"
$html = $html -replace [regex]::Escape("https://g.alicdn.com/dt/sycm-static-fonts/0.0.3/AlibabaPuHuiTi/Alibaba-PuHuiTi-Heavy.ttf"), "assets/fonts/Alibaba-PuHuiTi-Heavy.ttf"
$html = $html -replace "//at\.alicdn\.com/t/font_84613_ape6fck18n\.woff2\?t=\d+", "assets/fonts/font_84613_ape6fck18n.woff2"
$html = $html -replace "//at\.alicdn\.com/t/font_84613_ape6fck18n\.woff\?t=\d+", "assets/fonts/font_84613_ape6fck18n.woff"
$html = $html -replace "//at\.alicdn\.com/t/font_84613_ape6fck18n\.ttf\?t=\d+", "assets/fonts/font_84613_ape6fck18n.ttf"

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)
Write-Host "Done!"
