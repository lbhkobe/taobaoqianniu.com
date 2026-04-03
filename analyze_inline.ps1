$html = [System.IO.File]::ReadAllText("d:\Whale\taobao.com\index.html")

# Analyze inline style blocks
$cssMatches = [regex]::Matches($html, '<style([^>]*)>[\s\S]*?</style>')
Write-Host "=== Inline CSS Analysis ==="

# Look at first few to understand patterns
$count = 0
foreach ($m in $cssMatches) {
    if ($count -ge 20) { break }
    $tag = $m.Value.Substring(0, [Math]::Min(80, $m.Value.Length))
    $attrs = $m.Groups[1].Value
    $content = $m.Value
    # Try to extract comment or identifier
    if ($content -match '/\*\*\s*([^*]+)\s*\*/') {
        Write-Host "CSS$($count+1) [$($matches[1].Trim())]: $tag"
    } elseif ($content -match '\.([a-zA-Z\-]+)\s*\{') {
        Write-Host "CSS$($count+1) [$($matches[1].Trim())]: $tag"
    } else {
        Write-Host "CSS$($count+1): $tag"
    }
    $count++
}

Write-Host "`nTotal CSS blocks: $($cssMatches.Count)"

# Analyze inline script blocks  
$jsMatches = [regex]::Matches($html, '<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)</script>')
Write-Host "`n=== Inline JS Analysis ==="
$count = 0
foreach ($m in $jsMatches) {
    $content = $m.Groups[2].Value.Trim()
    $tag = $m.Value.Substring(0, [Math]::Min(120, $m.Value.Length))
    Write-Host "JS$($count+1) ($($content.Length) chars): $tag"
    $count++
}
Write-Host "`nTotal JS blocks: $($jsMatches.Count)"

# Check for external stylesheet and script links
$cssLinks = [regex]::Matches($html, '<link[^>]*rel="stylesheet"[^>]*>')
Write-Host "`n=== External CSS links: $($cssLinks.Count) ==="
foreach ($m in $cssLinks) { Write-Host $m.Value }

$jsScripts = [regex]::Matches($html, '<script[^>]*\ssrc="[^"]+"[^>]*>')
Write-Host "`n=== External JS scripts: $($jsScripts.Count) ==="
foreach ($m in $jsScripts) { Write-Host $m.Value.Substring(0, [Math]::Min(80, $m.Value.Length)) }
