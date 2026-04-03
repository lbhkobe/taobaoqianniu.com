$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# 1. PCSolution/qnability is on g.alicdn.com (not o.alicdn.com as we had before)
$qnFile = "$assetsDir\js\jssdk-qnability.js"
if (-not (Test-Path $qnFile) -or (Get-Item $qnFile).Length -lt 100) {
    try {
        Invoke-WebRequest -Uri "https://g.alicdn.com/PCSolution/qnability/2.0.10/jssdk-qnability.js" -OutFile $qnFile -TimeoutSec 30 -UseBasicParsing
        Write-Host "OK  jssdk-qnability.js"
    } catch {
        # already have stub
        Write-Host "Using stub for jssdk-qnability.js"
    }
}
$html = $html.Replace("https://g.alicdn.com/PCSolution/qnability/2.0.10/jssdk-qnability.js", "assets/js/jssdk-qnability.js")

# 2. baxia-entry-gray inline JS string (dynamic loader fallback) - replace with local
$html = $html.Replace("//o.alicdn.com/baxia/baxia-entry-gray/index.js", "assets/js/baxia-entry-gray.index.js")

# 3. assets.alicdn.com/g and s.alicdn.com/@g/ are JS CDN base vars for dynamic image loading
#    These are used by Alibaba's lazy-image system to build image URLs at runtime
#    We cannot replace them without breaking the JS logic, so leave as-is
#    (They only affect dynamically rendered product images, not the page structure)

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)

$remaining = ([regex]::Matches($html, 'alicdn\.com')).Count
$unique = ([regex]::Matches($html, 'alicdn\.com[^\s"''<>,;\)]+') | ForEach-Object {$_.Value} | Sort-Object -Unique)
Write-Host "Remaining alicdn.com references: $remaining"
Write-Host "Unique patterns:"
$unique | ForEach-Object { Write-Host "  $_" }
