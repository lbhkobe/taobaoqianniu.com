$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# Check exact form of 404 URLs
$targets = @("ai-major-domo/include", "baxia-entry-gray", "jycm-warehouse", "qnability.js", "qn-survey-ui", "lib-accs")
foreach ($t in $targets) {
    $idx = $html.IndexOf($t)
    if ($idx -ge 0) {
        $start = [Math]::Max(0, $idx - 40)
        Write-Host "[$t]: ...$($html.Substring($start, 100))..."
    } else {
        Write-Host "[$t]: NOT FOUND"
    }
}

# Check the @g/ and /g patterns
$idx = $html.IndexOf("alicdn.com/@g/")
if ($idx -ge 0) { Write-Host "[alicdn.com/@g/]: ...$($html.Substring([Math]::Max(0,$idx-30), 80))..." }
$idx = $html.IndexOf('"g.alicdn.com"')
if ($idx -ge 0) { Write-Host '[literal "g.alicdn.com"]: found at '$idx }
