# ============================================================
# Comprehensive localization: CSS + JS files
# Downloads all alicdn.com images/fonts and patches local refs
# ============================================================
$base     = "d:\Whale\taobao.com"
$imgDir   = "$base\assets\img"
$fontsDir = "$base\assets\fonts"

New-Item -ItemType Directory -Force -Path $imgDir   | Out-Null
New-Item -ItemType Directory -Force -Path $fontsDir | Out-Null

# ---- helpers -----------------------------------------------
function Get-FullUrl($url) {
    if ($url -match '^//') { return "https:" + $url }
    if ($url -notmatch '^https?://') { return "https://" + $url }
    return $url
}

function Get-CleanUrl($url) {
    # strip query string and fragment
    return $url -replace '[?#].*$', ''
}

function Download-File($url, $dest) {
    if (Test-Path $dest) { return $true }
    $fullUrl = Get-FullUrl $url
    try {
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing -ErrorAction Stop
        Write-Host "  OK  $([IO.Path]::GetFileName($dest))"
        return $true
    } catch {
        Write-Host "  FAIL $([IO.Path]::GetFileName($dest)) -- $($_.Exception.Message.Split([Environment]::NewLine)[0])"
        return $false
    }
}

# ---- collect all remote alicdn URLs from CSS + JS ----------
Write-Host "=== Scanning all CSS and JS files ==="
$allFiles = Get-ChildItem -Path "$base\assets" -Include *.css,*.js -Recurse -File

# Regex: protocol-relative or https URLs pointing to alicdn.com
# Stops at: " ' ) space > (common delimiters in CSS/JS)
$urlRegex = '(?:https?:)?//[^\s"''`\)>]*alicdn\.com[^\s"''`\)>]*'

$imgUrls  = [System.Collections.Generic.HashSet[string]]::new()
$fontUrls = [System.Collections.Generic.HashSet[string]]::new()

foreach ($file in $allFiles) {
    $content = [IO.File]::ReadAllText($file.FullName)
    foreach ($m in ([regex]::Matches($content, $urlRegex))) {
        $raw = $m.Value.TrimEnd('.', ',', ';')
        $clean = Get-CleanUrl $raw
        if ($clean -match '\.(png|jpg|jpeg|gif|svg|webp|ico)$') {
            $null = $imgUrls.Add($raw)
        } elseif ($clean -match '\.(ttf|woff2?|eot|otf)$') {
            $null = $fontUrls.Add($raw)
        }
    }
}

Write-Host "  Images : $($imgUrls.Count) unique URLs"
Write-Host "  Fonts  : $($fontUrls.Count) unique URLs"

# ---- download images ---------------------------------------
Write-Host "`n=== Downloading images ==="
foreach ($url in $imgUrls) {
    $fname = ([IO.Path]::GetFileName((Get-CleanUrl $url)))
    Download-File $url "$imgDir\$fname" | Out-Null
}

# ---- download fonts ----------------------------------------
Write-Host "`n=== Downloading fonts ==="
foreach ($url in $fontUrls) {
    $fname = ([IO.Path]::GetFileName((Get-CleanUrl $url)))
    Download-File $url "$fontsDir\$fname" | Out-Null
}

# ---- patch every CSS and JS file ---------------------------
Write-Host "`n=== Patching files ==="

foreach ($file in $allFiles) {
    $content  = [IO.File]::ReadAllText($file.FullName, [Text.Encoding]::UTF8)
    $original = $content
    $isCss    = $file.Extension -eq '.css'

    # For CSS  → ../img/  or ../fonts/  (relative from assets/css/)
    # For JS   → assets/img/  or assets/fonts/  (relative from page root)
    $imgPrefix   = if ($isCss) { '../img/'   } else { 'assets/img/'   }
    $fontsPrefix = if ($isCss) { '../fonts/' } else { 'assets/fonts/' }

    # --- replace image URLs ---------------------------------
    foreach ($url in $imgUrls) {
        $clean    = Get-CleanUrl $url
        $fname    = [IO.Path]::GetFileName($clean)
        $local    = $imgPrefix + $fname

        # Build list of variant forms that may appear in source:
        # 1.  //img.alicdn.com/...          (protocol-relative, no query)
        # 2.  https://img.alicdn.com/...    (absolute https, no query)
        # 3.  //img.alicdn.com/...?t=xxx    (with query string)
        # 4.  https://img.alicdn.com/...?t= (https + query)
        $variants = @(
            $url,                                              # exact as found
            ($url -replace '^https:', ''),                    # strip https:
            "https:" + ($url -replace '^https:', '' -replace '^//', '//') # ensure https:
        ) | Select-Object -Unique

        foreach ($v in $variants) {
            if ($content.Contains($v)) {
                $content = $content.Replace($v, $local)
            }
        }

        # Also replace base URL followed by any query/fragment suffix
        $baseEscaped = [regex]::Escape(($url -replace '[?#].*$', ''))
        $content = [regex]::Replace($content, $baseEscaped + '[?#][^\s"''`\)>]*', $local)
    }

    # --- replace font URLs ----------------------------------
    foreach ($url in $fontUrls) {
        $clean    = Get-CleanUrl $url
        $fname    = [IO.Path]::GetFileName($clean)
        $local    = $fontsPrefix + $fname

        $variants = @(
            $url,
            ($url -replace '^https:', ''),
            "https:" + ($url -replace '^https:', '' -replace '^//', '//')
        ) | Select-Object -Unique

        foreach ($v in $variants) {
            if ($content.Contains($v)) {
                $content = $content.Replace($v, $local)
            }
        }

        $baseEscaped = [regex]::Escape(($url -replace '[?#].*$', ''))
        $content = [regex]::Replace($content, $baseEscaped + '[?#][^\s"''`\)>]*', $local)
    }

    if ($content -ne $original) {
        [IO.File]::WriteAllText($file.FullName, $content, [Text.Encoding]::UTF8)
        Write-Host "  Patched: $($file.Name)"
    }
}

# ---- final verification ------------------------------------
Write-Host "`n=== Verification ==="
$remaining = 0
foreach ($file in $allFiles) {
    $content = [IO.File]::ReadAllText($file.FullName)
    $hits = ([regex]::Matches($content, 'img\.alicdn\.com')).Count
    if ($hits -gt 0) {
        Write-Host "  WARN $($file.Name) still has $hits img.alicdn.com reference(s)"
        $remaining += $hits
    }
}

if ($remaining -eq 0) {
    Write-Host "  SUCCESS: zero img.alicdn.com references remain in CSS/JS files!"
} else {
    Write-Host "  Total remaining img.alicdn.com refs: $remaining"
}

$totalImgs = (Get-ChildItem $imgDir | Measure-Object).Count
Write-Host "`nTotal images in assets/img : $totalImgs"
Write-Host "Done!"
