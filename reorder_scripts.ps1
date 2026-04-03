# Reorder inline scripts so polyfills loads first
$htmlPath = "d:\Whale\taobao.com\index.html"
$html = [System.IO.File]::ReadAllText($htmlPath)

Write-Host "=== Reordering inline script tags ==="

# Extract all inline-js script references
$inlineScripts = [regex]::Matches($html, '<script src="assets/inline-js/[^"]*\.js"></script>')
Write-Host "Found $($inlineScripts.Count) inline JS script tags"

foreach ($m in $inlineScripts) {
    Write-Host "  $($m.Value)"
}

# Remove all inline-js script tags from current position
$html = [regex]::Replace($html, '<script src="assets/inline-js/[^"]*\.js"></script>\s*', '')

# Re-insert in correct order: polyfills first, then others
$scriptOrder = @(
    '<script src="assets/inline-js/polyfills.js"></script>',
    '<script src="assets/inline-js/webpack-bundle.js"></script>',
    '<script src="assets/inline-js/inline-3.js"></script>'
)

$scriptsBlock = "`n" + ($scriptOrder -join "`n") + "`n"

# Inject before </head>
$html = $html.Replace('</head>', $scriptsBlock + "</head>")

[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

Write-Host "`n=== Updated script order ==="
$html = [System.IO.File]::ReadAllText($htmlPath)
$scripts = [regex]::Matches($html, '<script src="assets/inline-js/[^"]*\.js"></script>')
foreach ($m in $scripts) {
    Write-Host "  $($m.Value)"
}

Write-Host "`nDone!"
