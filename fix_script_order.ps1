# Fix script order - polyfills and local-data must load first
$htmlPath = "d:\Whale\taobao.com\index.html"
$html = [System.IO.File]::ReadAllText($htmlPath)

Write-Host "=== Fixing script load order ==="

# Remove current inline-js and local-data references
$html = [regex]::Replace($html, '<script src="assets/inline-js/polyfills\.js"></script>\s*', '')
$html = [regex]::Replace($html, '<script src="assets/js/local-data\.js"></script>\s*', '')

# Create the correct order block - must be VERY first scripts
$earlyScripts = @"
    <script src="assets/inline-js/polyfills.js"></script>
    <script src="assets/js/local-data.js"></script>
"@

# Find the first script tag and insert before it
$firstScript = [regex]::Match($html, '<script[^>]*src=')
if ($firstScript.Success) {
    $html = $html.Insert($firstScript.Index, $earlyScripts + "`n    ")
    Write-Host "Inserted early scripts before first existing script"
}

[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

# Verify
$html = [System.IO.File]::ReadAllText($htmlPath)
$scripts = [regex]::Matches($html, '<script src="assets/[^"]*"')
Write-Host "`n=== Updated script order (first 8) ==="
$count = 0
foreach ($m in $scripts) {
    if ($count -ge 8) { break }
    Write-Host "$count : $($m.Value.Substring(0, [Math]::Min(60, $m.Value.Length)))"
    $count++
}

Write-Host "`nDone!"
