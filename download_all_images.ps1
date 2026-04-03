# Download ALL alicdn.com resources from CSS and JS files
$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
New-Item -ItemType Directory -Force -Path "$assetsDir\img" | Out-Null

function Download-File {
    param($url, $dest)
    if (Test-Path $dest) { 
        Write-Host "SKIP: $(Split-Path $dest -Leaf)"
        return $true
    }
    $fullUrl = if ($url.StartsWith("//")) { "https:" + $url } else { $url }
    try {
        Write-Host "DL: $($fullUrl.Split('/')[-1])"
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing
        Write-Host "  OK"
        return $true
    } catch { 
        Write-Host "  FAIL: $($_.Exception.Message.Split([Environment]::NewLine)[0])"
        return $false
    }
}

# Extract all alicdn.com URLs from CSS and JS files
Write-Host "=== Scanning for alicdn.com URLs ==="
$allUrls = @()

# Search in CSS and JS files
$files = Get-ChildItem -Path "$assetsDir" -Include *.css,*.js -Recurse
foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    # Match URLs with various patterns
    $matches = [regex]::Matches($content, '(?:https?:)?//(?:img|g|at|o)\.alicdn\.com[^\s\)''""]+')
    foreach ($match in $matches) {
        $url = $match.Value.TrimEnd(')', '''', '"', ';', ',')
        if ($url -match '\.(png|jpg|jpeg|svg|gif|webp|ico|woff|woff2|ttf|eot)') {
            $allUrls += $url
        }
    }
}

# Get unique URLs
$uniqueUrls = $allUrls | Select-Object -Unique
Write-Host "Found $($uniqueUrls.Count) unique URLs"
Write-Host ""

# Download all images
Write-Host "=== Downloading images ==="
$imageUrls = $uniqueUrls | Where-Object { $_ -match '\.(png|jpg|jpeg|svg|gif|webp|ico)' }
$successCount = 0
$failCount = 0

foreach ($url in $imageUrls) {
    $fileName = ($url -split '/')[-1] -replace '\?.*$', ''
    $dest = "$assetsDir\img\$fileName"
    
    if (Download-File -url $url -dest $dest) {
        $successCount++
    } else {
        $failCount++
    }
}

Write-Host ""
Write-Host "=== Download Summary ==="
Write-Host "Success: $successCount"
Write-Host "Failed: $failCount"
Write-Host "Total images in folder: $((Get-ChildItem -Path "$assetsDir\img" | Measure-Object).Count)"

# Now patch all CSS and JS files to use local paths
Write-Host ""
Write-Host "=== Patching CSS and JS files ==="
$patchCount = 0

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $originalContent = $content
    
    foreach ($url in $imageUrls) {
        $fileName = ($url -split '/')[-1] -replace '\?.*$', ''
        $localPath = "assets/img/$fileName"
        
        # Replace various URL formats
        $urlPatterns = @(
            $url,
            $url -replace '^https:', '',
            $url -replace '^https?://', '//'
        )
        
        foreach ($pattern in $urlPatterns | Select-Object -Unique) {
            if ($content -match [regex]::Escape($pattern)) {
                $content = $content -replace [regex]::Escape($pattern), $localPath
                $patchCount++
            }
        }
    }
    
    if ($content -ne $originalContent) {
        [System.IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
        Write-Host "Patched: $($file.Name)"
    }
}

Write-Host "Total patches: $patchCount"
Write-Host ""

# Final verification
Write-Host "=== Final Verification ==="
$remainingInHTML = (Select-String -Path "$base\index.html" -Pattern "alicdn\.com" -AllMatches).Matches.Count
$remainingInCSS = 0
$remainingInJS = 0

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    if ($content -match 'img\.alicdn\.com') {
        $remainingInCSS += ([regex]::Matches($content, 'img\.alicdn\.com')).Count
    }
}

Write-Host "Remaining alicdn.com in HTML: $remainingInHTML"
Write-Host "Remaining img.alicdn.com in CSS/JS: $remainingInCSS"
Write-Host "Done!"
