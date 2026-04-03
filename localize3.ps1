# Localize last batch of remote resources in index.html
$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
New-Item -ItemType Directory -Force -Path "$assetsDir\img" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\fonts" | Out-Null

function Download-File {
    param($url, $dest)
    if (Test-Path $dest) {
        Write-Host "SKIP (exists): $(Split-Path $dest -Leaf)"
        return
    }
    $fullUrl = $url
    if ($url.StartsWith("//")) { $fullUrl = "https:" + $url }
    try {
        Write-Host "Downloading: $fullUrl"
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing
        Write-Host "  OK"
    } catch {
        Write-Host "  FAIL: $_"
    }
}

$images = @(
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN01IjlcNO1z2VAO7Pc9Y_!!6000000006656-55-tps-48-48.svg"; file="img\O1CN01IjlcNO1z2VAO7Pc9Y_!!6000000006656-55-tps-48-48.svg" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01aI8Jmi1MFXWbmcEs6_!!6000000001405-55-tps-14-14.svg"; file="img\O1CN01aI8Jmi1MFXWbmcEs6_!!6000000001405-55-tps-14-14.svg" },
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN013hbsXd1nabMdiA2Pv_!!6000000005106-55-tps-14-14.svg"; file="img\O1CN013hbsXd1nabMdiA2Pv_!!6000000005106-55-tps-14-14.svg" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01U7l7631XFxMDyqvCw_!!6000000002895-2-tps-24-24.png"; file="img\O1CN01U7l7631XFxMDyqvCw_!!6000000002895-2-tps-24-24.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01Pcfnlc1tAOAlJMnmn_!!6000000005861-2-tps-200-200.png"; file="img\O1CN01Pcfnlc1tAOAlJMnmn_!!6000000005861-2-tps-200-200.png" },
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN01VH5KJf1vKa5PspCcF_!!6000000006154-2-tps-26-26.png"; file="img\O1CN01VH5KJf1vKa5PspCcF_!!6000000006154-2-tps-26-26.png" },
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN01oUj7MJ1JsyQceuMSB_!!6000000001085-2-tps-26-26.png"; file="img\O1CN01oUj7MJ1JsyQceuMSB_!!6000000001085-2-tps-26-26.png" },
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN01JW7CVv23wbumjKsOP_!!6000000007320-2-tps-412-44.png"; file="img\O1CN01JW7CVv23wbumjKsOP_!!6000000007320-2-tps-412-44.png" }
)
$fonts = @(
    @{ url="https://g.alicdn.com/dt/sycm-static-fonts/0.0.1/AlibabaSans102/AlibabaSans102-Bd.ttf"; file="fonts\AlibabaSans102-Bd.ttf" }
)

foreach ($img in $images) { Download-File -url $img.url -dest "$assetsDir\$($img.file)" }
foreach ($f in $fonts) { Download-File -url $f.url -dest "$assetsDir\$($f.file)" }

Write-Host ""
Write-Host "=== Patching index.html ==="
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN01IjlcNO1z2VAO7Pc9Y_!!6000000006656-55-tps-48-48.svg"), "assets/img/O1CN01IjlcNO1z2VAO7Pc9Y_!!6000000006656-55-tps-48-48.svg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN01aI8Jmi1MFXWbmcEs6_!!6000000001405-55-tps-14-14.svg"), "assets/img/O1CN01aI8Jmi1MFXWbmcEs6_!!6000000001405-55-tps-14-14.svg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN013hbsXd1nabMdiA2Pv_!!6000000005106-55-tps-14-14.svg"), "assets/img/O1CN013hbsXd1nabMdiA2Pv_!!6000000005106-55-tps-14-14.svg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN01U7l7631XFxMDyqvCw_!!6000000002895-2-tps-24-24.png"), "assets/img/O1CN01U7l7631XFxMDyqvCw_!!6000000002895-2-tps-24-24.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN01Pcfnlc1tAOAlJMnmn_!!6000000005861-2-tps-200-200.png"), "assets/img/O1CN01Pcfnlc1tAOAlJMnmn_!!6000000005861-2-tps-200-200.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN01VH5KJf1vKa5PspCcF_!!6000000006154-2-tps-26-26.png"), "assets/img/O1CN01VH5KJf1vKa5PspCcF_!!6000000006154-2-tps-26-26.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i2/O1CN01oUj7MJ1JsyQceuMSB_!!6000000001085-2-tps-26-26.png"), "assets/img/O1CN01oUj7MJ1JsyQceuMSB_!!6000000001085-2-tps-26-26.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN01JW7CVv23wbumjKsOP_!!6000000007320-2-tps-412-44.png"), "assets/img/O1CN01JW7CVv23wbumjKsOP_!!6000000007320-2-tps-412-44.png"
$html = $html -replace [regex]::Escape("https://g.alicdn.com/dt/sycm-static-fonts/0.0.1/AlibabaSans102/AlibabaSans102-Bd.ttf"), "assets/fonts/AlibabaSans102-Bd.ttf"

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)
Write-Host "Done!"
