$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
New-Item -ItemType Directory -Force -Path "$assetsDir\img" | Out-Null

function Download-File($url, $dest) {
    if (Test-Path $dest) { return }
    $fullUrl = if ($url -match '^//') { "https:" + $url } else { $url }
    try {
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing -ErrorAction Stop
        Write-Host "OK  $(Split-Path $dest -Leaf)"
    } catch { Write-Host "FAIL $fullUrl" }
}

$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# Find all gw.alicdn.com image URLs in the HTML
$pattern = '(?:https?:)?//gw\.alicdn\.com/(?:imgextra/[^/]+/|mt/|tfs/|tps/)([^\s"''<>)\]+&]+)'
$allMatches = [regex]::Matches($html, $pattern)
Write-Host "Found $($allMatches.Count) gw.alicdn.com image references"

$replaced = 0
foreach ($m in $allMatches) {
    $originalUrl = $m.Value
    $filename = ($m.Groups[1].Value -split '/')[-1] -replace '\?.*$', '' -replace '#.*$', ''
    $dest = "$assetsDir\img\$filename"
    $localPath = "assets/img/$filename"
    
    # Download if needed
    $dlUrl = if ($originalUrl -match '^//') { "https:$originalUrl" } elseif ($originalUrl -notmatch '^http') { "https://$originalUrl" } else { $originalUrl }
    # Also try img.alicdn.com if gw fails
    Download-File -url $dlUrl -dest $dest
    
    if (Test-Path $dest) {
        $html = $html.Replace($originalUrl, $localPath)
        $replaced++
    }
}

Write-Host "Replaced: $replaced"

# Handle the 404 js files - replace them with empty/stub references
# These no longer exist on CDN, so just neutralize them
$notFound404 = @(
    "g.alicdn.com/dt/ai-major-domo/include.js",
    "g.alicdn.com/dt/ai-major-domo/main.js",
    "g.alicdn.com/dt/ai-major-domo/main.css",
    "g.alicdn.com/baxia/baxia-entry-gray/index.js",
    "g.alicdn.com/qn/qn-survey-ui-overlay/index.js",
    "o.alicdn.com/PCSolution/qnability/2.0.10/jssdk-qnability.js",
    "g.alicdn.com/ly/jycm-warehouse-cloud/include.js",
    "g.alicdn.com/ly/jycm-warehouse-cloud/main.js",
    "g.alicdn.com/ly/jycm-warehouse-cloud/main.css",
    "o.alicdn.com/code/npm/@ali/lib-accs/1.0.4/accs.umd.production.min.js",
    "g.alicdn.com/aes/??tracker/1.0.34/index.js",
    "o.alicdn.com/aes/??tracker/1.0.34/index.js"
)

# Create empty stub files for 404s
foreach ($u in $notFound404) {
    $fname = ($u -split '/')[-1] -replace '\?.*$', ''
    $ext = if ($u -match '\.css$') { 'css' } else { 'js' }
    $stubDir = if ($ext -eq 'css') { "$assetsDir\css" } else { "$assetsDir\js" }
    $stub = "$stubDir\stub_$fname"
    if (-not (Test-Path $stub)) {
        if ($ext -eq 'css') { Set-Content -Path $stub -Value "/* stub */" }
        else { Set-Content -Path $stub -Value "/* stub */" }
    }
    $localPath = "assets/$ext/stub_$fname"
    $html = $html.Replace("https://$u", $localPath)
    $html = $html.Replace("//$u", $localPath)
    $html = $html.Replace($u, $localPath)
}

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)

$remaining = ([regex]::Matches($html, 'alicdn\.com')).Count
Write-Host "Done. Remaining alicdn.com references: $remaining"
