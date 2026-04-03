# Extract all inline CSS and JS from index.html into separate files
$htmlPath = "d:\Whale\taobao.com\index.html"
$cssDir = "d:\Whale\taobao.com\assets\inline-css"
$jsDir = "d:\Whale\taobao.com\assets\inline-js"

if (-not (Test-Path $cssDir)) { New-Item -ItemType Directory -Path $cssDir -Force | Out-Null }
if (-not (Test-Path $jsDir)) { New-Item -ItemType Directory -Path $jsDir -Force | Out-Null }

$html = [System.IO.File]::ReadAllText($htmlPath)
$original = $html

# ============================================
# Extract inline CSS blocks
# ============================================
Write-Host "=== Extracting inline CSS blocks ==="
$cssMatches = [regex]::Matches($html, '<style([^>]*)>([\s\S]*?)</style>')

# Group CSS by module name from comments like /** oui-tips */
$moduleMap = @{}
$replacements = @()

$cssCount = 0
foreach ($m in $cssMatches) {
    $attrs = $m.Groups[1].Value.Trim()
    $content = $m.Groups[2].Value
    $fullMatch = $m.Value
    
    # Extract module name from comment
    $moduleName = "misc"
    if ($content -match '/\*\*\s*([^*]+)\s*\*/') {
        $moduleName = $matches[1].Trim() -replace '[^a-zA-Z0-9_-]', ''
    } elseif ($content -match '\.([a-zA-Z][a-zA-Z0-9_-]+)\s*\{') {
        $moduleName = $matches[1].Trim()
    }
    
    # Track count per module
    if (-not $moduleMap.ContainsKey($moduleName)) {
        $moduleMap[$moduleName] = @{ count = 0; files = @() }
    }
    $moduleMap[$moduleName].count++
    $moduleMap[$moduleName].files += $content
    
    $cssCount++
}

# Write CSS modules
foreach ($mod in $moduleMap.Keys) {
    $info = $moduleMap[$mod]
    $fileName = if ($info.count -gt 1) { "$mod.css" } else { "$mod.css" }
    $filePath = Join-Path $cssDir $fileName
    
    # Combine all blocks for this module
    $combined = $info.files -join "`n"
    
    if ($combined.Trim().Length -gt 0) {
        [System.IO.File]::WriteAllText($filePath, $combined, [System.Text.Encoding]::UTF8)
        Write-Host "  CSS: $fileName ($($combined.Length) chars, $($info.count) blocks)"
    }
}

# Replace all inline <style> blocks with <link> tags
$styleLinks = @{}
$replaced = 0

$html = [regex]::Replace($html, '<style([^>]*)>[\s\S]*?</style>', {
    param($match)
    $content = $match.Value
    
    # Extract module name
    $moduleName = "misc"
    if ($content -match '/\*\*\s*([^*]+)\s*\*/') {
        $moduleName = $matches[1].Trim() -replace '[^a-zA-Z0-9_-]', ''
    } else {
        $moduleName = "misc"
    }
    
    # Create link reference
    $linkTag = '<link rel="stylesheet" href="assets/inline-css/' + $moduleName + '.css">'
    
    # Track to avoid duplicate links (handled by unique module names)
    $script:styleLinks[$moduleName] = $true
    
    $script:replaced++
    return $linkTag
})

# Remove duplicate stylesheet links for same module
$html = [regex]::Replace($html, '(<link rel="stylesheet" href="assets/inline-css/[^"]+\.css">\s*)+', {
    param($match)
    $lines = $match.Value -split "`n" | Where-Object { $_.Trim() -ne '' }
    $unique = @()
    $seen = @{}
    foreach ($line in $lines) {
        if (-not $seen.ContainsKey($line)) {
            $seen[$line] = $true
            $unique += $line
        }
    }
    return ($unique -join "`n")
})

Write-Host "Replaced $replaced inline CSS blocks with link tags"

# ============================================
# Extract inline JS blocks (no src attribute)
# ============================================
Write-Host "`n=== Extracting inline JS blocks ==="

$jsMatches = [regex]::Matches($html, '<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)</script>')

$jsCount = 0
$jsModules = @{}

foreach ($m in $jsMatches) {
    $attrs = $m.Groups[1].Value.Trim()
    $content = $m.Groups[2].Value.Trim()
    
    if ($content.Length -lt 10) { continue } # Skip empty blocks
    
    $jsCount++
    
    # Determine module name based on content
    $moduleName = "inline-$jsCount"
    if ($content -match 'Offline Polyfill') {
        $moduleName = "polyfills"
    } elseif ($content -match 'function\s*\(\)\s*\{[\s\S]*?with\s*\(\s*document\s*\)') {
        $moduleName = "analytics-init"
    } elseif ($content.Length -gt 100000) {
        # Large inline JS - likely webpack bundle
        $moduleName = "webpack-bundle"
    }
    
    if (-not $jsModules.ContainsKey($moduleName)) {
        $jsModules[$moduleName] = $content
    } else {
        $jsModules[$moduleName] += "`n" + $content
    }
    
    Write-Host "  JS: $moduleName.js ($($content.Length) chars)"
}

# Write JS modules
foreach ($mod in $jsModules.Keys) {
    $content = $jsModules[$mod]
    $fileName = "$mod.js"
    $filePath = Join-Path $jsDir $fileName
    
    if ($content.Trim().Length -gt 0) {
        [System.IO.File]::WriteAllText($filePath, $content, [System.Text.Encoding]::UTF8)
        Write-Host "  Written: $fileName ($($content.Length) chars)"
    }
}

# Replace inline script blocks with external script references
$html = [regex]::Replace($html, '<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)</script>', {
    param($match)
    $content = $match.Groups[2].Value.Trim()
    
    if ($content.Length -lt 10) {
        return '' # Remove empty scripts
    }
    
    # Determine module name (same logic as above)
    $moduleName = "unknown"
    if ($content -match 'Offline Polyfill') {
        $moduleName = "polyfills"
    } elseif ($content -match 'function\s*\(\)\s*\{[\s\S]*?with\s*\(\s*document\s*\)') {
        $moduleName = "analytics-init"
    } elseif ($content.Length -gt 100000) {
        $moduleName = "webpack-bundle"
    }
    
    return '<script src="assets/inline-js/' + $moduleName + '.js"></script>'
})

# Remove duplicate script references
$html = [regex]::Replace($html, '(<script src="assets/inline-js/[^"]+\.js"></script>\s*)+', {
    param($match)
    $lines = $match.Value -split "`n" | Where-Object { $_.Trim() -ne '' }
    $unique = @()
    $seen = @{}
    foreach ($line in $lines) {
        if (-not $seen.ContainsKey($line)) {
            $seen[$line] = $true
            $unique += $line
        }
    }
    return ($unique -join "`n")
})

# ============================================
# Write updated HTML
# ============================================
[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

Write-Host "`n=== Summary ==="
Write-Host "CSS modules extracted: $($moduleMap.Count) files to assets/inline-css/"
Write-Host "JS modules extracted: $($jsModules.Count) files to assets/inline-js/"
Write-Host "HTML updated: $($original.Length) -> $($html.Length) chars (delta: $($html.Length - $original.Length))"
Write-Host "Done!"
