# Clean extraction of inline CSS and JS into separate files
$htmlPath = "d:\Whale\taobao.com\index.html"
$cssDir = "d:\Whale\taobao.com\assets\inline-css"
$jsDir = "d:\Whale\taobao.com\assets\inline-js"

if (-not (Test-Path $cssDir)) { New-Item -ItemType Directory -Path $cssDir -Force | Out-Null }
if (-not (Test-Path $jsDir)) { New-Item -ItemType Directory -Path $jsDir -Force | Out-Null }

# Backup original
Copy-Item $htmlPath "$htmlPath.bak" -Force

$html = [System.IO.File]::ReadAllText($htmlPath)

Write-Host "=== Step 1: Extracting inline CSS ==="

# Extract all inline style blocks and group by module
$cssMatches = [regex]::Matches($html, '<style[^>]*>([\s\S]*?)</style>')
Write-Host "Found $($cssMatches.Count) inline style blocks"

$moduleFiles = @{}
$moduleOrder = @()

foreach ($m in $cssMatches) {
    $content = $m.Groups[1].Value
    
    # Extract module name
    $moduleName = "misc"
    if ($content -match '/\*\*\s*([a-zA-Z0-9_-]+)\s*\*/') {
        $moduleName = $matches[1].Trim()
    }
    
    # Write to file (append if module appears multiple times)
    $filePath = Join-Path $cssDir "$moduleName.css"
    if (-not $moduleFiles.ContainsKey($moduleName)) {
        $moduleFiles[$moduleName] = $content
        $moduleOrder += $moduleName
    } else {
        $moduleFiles[$moduleName] += "`n" + $content
    }
}

# Write all CSS files
foreach ($mod in $moduleFiles.Keys) {
    $filePath = Join-Path $cssDir "$mod.css"
    [System.IO.File]::WriteAllText($filePath, $moduleFiles[$mod], [System.Text.Encoding]::UTF8)
}
Write-Host "Extracted $($moduleFiles.Count) CSS modules"

Write-Host "`n=== Step 2: Extracting inline JS ==="

$jsMatches = [regex]::Matches($html, '<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)</script>')
Write-Host "Found $($jsMatches.Count) inline script blocks"

$jsFiles = @{}
$jsOrder = @()

foreach ($m in $jsMatches) {
    $content = $m.Groups[2].Value.Trim()
    if ($content.Length -lt 20) { continue }
    
    # Determine module name
    $moduleName = "inline-$jsOrder.Count"
    if ($content -match 'Offline Polyfill|baxiaCommon|ReactDOM') {
        $moduleName = "polyfills"
    } elseif ($content -match 'with\s*\(\s*document\s*\)') {
        $moduleName = "analytics-init"
    } elseif ($content.Length -gt 100000) {
        $moduleName = "webpack-bundle"
    } else {
        $moduleName = "inline-$(('{0:D3}' -f $jsOrder.Count))"
    }
    
    $jsFiles[$moduleName] = $content
    $jsOrder += $moduleName
}

# Write all JS files
foreach ($mod in $jsFiles.Keys) {
    $filePath = Join-Path $jsDir "$mod.js"
    [System.IO.File]::WriteAllText($filePath, $jsFiles[$mod], [System.Text.Encoding]::UTF8)
}
Write-Host "Extracted $($jsFiles.Count) JS modules"

Write-Host "`n=== Step 3: Replacing inline CSS with <link> tags ==="

# Build CSS link string (only unique modules, in order)
$cssLinks = @()
$seenCss = @{}
foreach ($mod in $moduleOrder) {
    if (-not $seenCss.ContainsKey($mod)) {
        $seenCss[$mod] = $true
        $cssLinks += '<link rel="stylesheet" href="assets/inline-css/' + $mod + '.css">'
    }
}
$cssLinksBlock = ($cssLinks -join "`n") + "`n"

# Replace all inline style blocks with empty string
$html = [regex]::Replace($html, '<style[^>]*>[\s\S]*?</style>', '')

# Inject CSS links into <head>
$html = $html.Replace('<head>', "<head>`n" + $cssLinksBlock)

Write-Host "Injected $($cssLinks.Count) CSS link tags"

Write-Host "`n=== Step 4: Replacing inline JS with <script> tags ==="

# Build JS script string (only unique modules, in order)
$jsScripts = @()
$seenJs = @{}
foreach ($mod in $jsOrder) {
    if (-not $seenJs.ContainsKey($mod)) {
        $seenJs[$mod] = $true
        $jsScripts += '<script src="assets/inline-js/' + $mod + '.js"></script>'
    }
}
$jsScriptsBlock = ($jsScripts -join "`n") + "`n"

# Replace all inline script blocks with empty string
$html = [regex]::Replace($html, '<script(?![^>]*\ssrc=)[^>]*>[\s\S]*?</script>', '')

# Inject JS scripts right before </head> (or at end of head if no close tag)
if ($html.Contains('</head>')) {
    $html = $html.Replace('</head>', $jsScriptsBlock + "</head>")
} else {
    # Append after <head> if no </head>
    $html = $html.Replace('<head>', "<head>`n" + $jsScriptsBlock)
}

Write-Host "Injected $($jsScripts.Count) JS script tags"

Write-Host "`n=== Step 5: Saving ==="

[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

Write-Host "`n=== Final Summary ==="
Write-Host "CSS modules: $($moduleFiles.Count) files in assets/inline-css/"
Write-Host "JS modules: $($jsFiles.Count) files in assets/inline-js/"
Write-Host "HTML: $(('{0:N0}' -f $html.Length)) chars (was $(('{0:N0}' -f (Get-Item "$htmlPath.bak").Length)) before extraction)"
Write-Host "Done!"
