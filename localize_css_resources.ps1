# Download and localize ALL remote resources from CSS files
$base = "d:\Whale\taobao.com"
$cssDir = "$base\assets\css"
$imgDir = "$base\assets\img"
$fontsDir = "$base\assets\fonts"

New-Item -ItemType Directory -Force -Path $imgDir | Out-Null
New-Item -ItemType Directory -Force -Path $fontsDir | Out-Null

function Download-File($url, $dest) {
    if (Test-Path $dest) { 
        Write-Host "SKIP: $([System.IO.Path]::GetFileName($dest))"
        return $true 
    }
    $fullUrl = if ($url -match '^//') { "https:" + $url } elseif ($url -notmatch '^https?://') { "https://" + $url } else { $url }
    try {
        Write-Host "DL: $([System.IO.Path]::GetFileName($dest))"
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing -ErrorAction Stop
        return $true
    } catch {
        Write-Host "FAIL: $([System.IO.Path]::GetFileName($dest)) -- $($_.Exception.Message)"
        return $false
    }
}

# Collect ALL unique URLs from CSS files
Write-Host "=== Scanning CSS files for remote resources ==="
$cssFiles = Get-ChildItem -Path "$cssDir\*.css" -File
$allUrls = @()

foreach ($file in $cssFiles) {
    $content = Get-Content $file.FullName -Raw
    $matches = [regex]::Matches($content, '(https?:)?//[^"''\s\)]*alicdn[^"''\s\)]+')
    foreach ($m in $matches) {
        $allUrls += $m.Value
    }
}

$uniqueUrls = $allUrls | Select-Object -Unique
Write-Host "Found $($uniqueUrls.Count) unique remote URLs`n"

# Download images
Write-Host "=== Downloading images ==="
$imageUrls = $uniqueUrls | Where-Object { $_ -match '\.(png|jpg|jpeg|gif|svg|webp|ico)(\?|$|#)' }
foreach ($url in $imageUrls) {
    $cleanUrl = $url -replace '(\?|#).*$', ''
    $fname = ($cleanUrl -split '/')[-1]
    $dest = "$imgDir\$fname"
    Download-File -url $url -dest $dest
}

# Download fonts
Write-Host "`n=== Downloading fonts ==="
$fontUrls = $uniqueUrls | Where-Object { $_ -match '\.(ttf|woff|woff2|eot|otf)(\?|$|#)' }
foreach ($url in $fontUrls) {
    $cleanUrl = $url -replace '(\?|#).*$', ''
    $fname = ($cleanUrl -split '/')[-1]
    $dest = "$fontsDir\$fname"
    Download-File -url $url -dest $dest
}

# Patch all CSS files
Write-Host "`n=== Patching CSS files ==="
foreach ($cssFile in $cssFiles) {
    Write-Host "Processing: $($cssFile.Name)"
    $content = Get-Content $cssFile.FullName -Raw
    $originalContent = $content
    
    foreach ($url in $uniqueUrls) {
        # Determine local path
        if ($url -match '\.(png|jpg|jpeg|gif|svg|webp|ico)') {
            $cleanUrl = $url -replace '(\?|#).*$', ''
            $fname = ($cleanUrl -split '/')[-1]
            $localPath = "../img/$fname"
        } elseif ($url -match '\.(ttf|woff|woff2|eot|otf)') {
            $cleanUrl = $url -replace '(\?|#).*$', ''
            $fname = ($cleanUrl -split '/')[-1]
            $localPath = "../fonts/$fname"
        } else {
            continue
        }
        
        # Replace URL in various forms
        # url(//img.alicdn.com/...)
        $content = $content -replace [regex]::Escape("url($url)"), "url($localPath)"
        # url(https://img.alicdn.com/...)
        $content = $content -replace [regex]::Escape("url($url)"), "url($localPath)"
        
        # Handle URLs with query strings more flexibly
        if ($url -match '\?') {
            $baseUrl = $url -replace '\?.*$'
            $pattern = [regex]::Escape("url($baseUrl)") + '\?[^\)]*'
            $content = [regex]::Replace($content, $pattern, "url($localPath)")
        }
        if ($url -match '#') {
            $baseUrl = $url -replace '#.*$'
            $pattern = [regex]::Escape("url($baseUrl)") + '#[^\)]*'
            $content = [regex]::Replace($content, $pattern, "url($localPath)")
        }
    }
    
    if ($content -ne $originalContent) {
        [System.IO.File]::WriteAllText($cssFile.FullName, $content, [System.Text.Encoding]::UTF8)
        Write-Host "  Updated: $($cssFile.Name)"
    }
}

# Final verification
Write-Host "`n=== Final Verification ==="
$remainingCount = 0
foreach ($cssFile in $cssFiles) {
    $content = Get-Content $cssFile.FullName -Raw
    $remaining = ([regex]::Matches($content, 'alicdn\.com')).Count
    if ($remaining -gt 0) {
        Write-Host "WARNING: $($cssFile.Name) still has $remaining alicdn.com references"
        $remainingCount += $remaining
    }
}

if ($remainingCount -eq 0) {
    Write-Host "SUCCESS: No remaining alicdn.com references in CSS files!"
} else {
    Write-Host "Total remaining references: $remainingCount"
}

Write-Host "`nDone!"
