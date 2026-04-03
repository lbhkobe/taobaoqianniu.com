$htmlPath = "d:\Whale\taobao.com\index.html"
$html = [System.IO.File]::ReadAllText($htmlPath)

Write-Host "=== Injecting CSS/JS references ==="

# Build CSS links from extracted files
$cssDir = "d:\Whale\taobao.com\assets\inline-css"
$cssFiles = Get-ChildItem $cssDir -Filter "*.css" | Sort-Object Name

Write-Host "Found $($cssFiles.Count) CSS files"

$cssLinks = @()
foreach ($f in $cssFiles) {
    $cssLinks += '<link rel="stylesheet" href="assets/inline-css/' + $f.Name + '">'
}

# Build JS scripts from extracted files
$jsDir = "d:\Whale\taobao.com\assets\inline-js"
$jsFiles = Get-ChildItem $jsDir -Filter "*.js" | Sort-Object Name

Write-Host "Found $($jsFiles.Count) JS files"

$jsScripts = @()
foreach ($f in $jsFiles) {
    $jsScripts += '<script src="assets/inline-js/' + $f.Name + '"></script>'
}

# Create combined block
$refsBlock = "`n" + ($cssLinks -join "`n") + "`n" + ($jsScripts -join "`n") + "`n"

# Find <head> and inject
$html = $html.Replace('<head>', "<head>`n" + $refsBlock)

[System.IO.File]::WriteAllText($htmlPath, $html, [System.Text.Encoding]::UTF8)

Write-Host "`n=== Summary ==="
Write-Host "Injected $($cssLinks.Count) CSS links"
Write-Host "Injected $($jsScripts.Count) JS scripts"
Write-Host "HTML size: $(('{0:N0}' -f $html.Length)) chars"
Write-Host "Done!"
