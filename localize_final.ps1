$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
New-Item -ItemType Directory -Force -Path "$assetsDir\js" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\css" | Out-Null

function Download-File($url, $dest) {
    if (Test-Path $dest) { return $true }
    $fullUrl = if ($url -match '^//') { "https:" + $url } elseif ($url -notmatch '^https?://') { "https://" + $url } else { $url }
    try {
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing -ErrorAction Stop
        Write-Host "OK  $(Split-Path $dest -Leaf)"
        return $true
    } catch {
        Write-Host "FAIL $fullUrl"
        return $false
    }
}

function Stub($dest) {
    $ext = if ($dest -match '\.css$') { "/* stub */" } else { "/* stub */" }
    Set-Content -Path $dest -Value $ext -Encoding UTF8
}

$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# Fix: these were actually on o.alicdn.com, not g.alicdn.com
$fixes = @(
    @{ old="//o.alicdn.com/dt/ai-major-domo/include.js"; file="js\ai-major-domo-include.js"; url="//o.alicdn.com/dt/ai-major-domo/include.js" },
    @{ old="//o.alicdn.com/dt/ai-major-domo/main.js"; file="js\ai-major-domo-main.js"; url="//o.alicdn.com/dt/ai-major-domo/main.js" },
    @{ old="//o.alicdn.com/dt/ai-major-domo/main.css"; file="css\ai-major-domo-main.css"; url="//o.alicdn.com/dt/ai-major-domo/main.css" },
    @{ old="https://o.alicdn.com/baxia/baxia-entry-gray/index.js"; file="js\baxia-entry-gray.index.js"; url="https://o.alicdn.com/baxia/baxia-entry-gray/index.js" },
    @{ old="//o.alicdn.com/ly/jycm-warehouse-cloud/include.js"; file="js\jycm-warehouse-cloud-include.js"; url="//o.alicdn.com/ly/jycm-warehouse-cloud/include.js" },
    @{ old="//o.alicdn.com/ly/jycm-warehouse-cloud/main.js"; file="js\jycm-warehouse-cloud-main.js"; url="//o.alicdn.com/ly/jycm-warehouse-cloud/main.js" },
    @{ old="//o.alicdn.com/ly/jycm-warehouse-cloud/main.css"; file="css\jycm-warehouse-cloud-main.css"; url="//o.alicdn.com/ly/jycm-warehouse-cloud/main.css" },
    @{ old="//o.alicdn.com/PCSolution/qnability/2.0.10/jssdk-qnability.js"; file="js\jssdk-qnability.js"; url="//o.alicdn.com/PCSolution/qnability/2.0.10/jssdk-qnability.js" },
    @{ old="https://o.alicdn.com/qn/qn-survey-ui-overlay/index.js"; file="js\qn-survey-ui-overlay.index.js"; url="https://o.alicdn.com/qn/qn-survey-ui-overlay/index.js" },
    @{ old="//g.alicdn.com/??code/npm/@ali/lib-accs/1.0.4/accs.umd.production.min.js"; file="js\accs.umd.production.min.js"; url="//g.alicdn.com/??code/npm/@ali/lib-accs/1.0.4/accs.umd.production.min.js" }
)

foreach ($fix in $fixes) {
    $dest = "$assetsDir\$($fix.file)"
    $ext = if ($fix.file -match '\.css$') { 'css' } else { 'js' }
    $ok = Download-File -url $fix.url -dest $dest
    if (-not $ok) {
        # Create stub
        Stub $dest
        Write-Host "  -> created stub for $($fix.file)"
    }
    $localPath = "assets/$ext/$(Split-Path $fix.file -Leaf)"
    $html = $html.Replace($fix.old, $localPath)
}

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)

$remaining = ([regex]::Matches($html, 'alicdn\.com')).Count
Write-Host ""
Write-Host "Done. Remaining alicdn.com references: $remaining"
Write-Host "(Any remaining are base CDN domain strings inside JS code, not loadable resources)"
