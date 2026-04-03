$base = "d:\Whale\taobao.com"
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

foreach ($t in @("baxia-entry-gray", "qnability.js", "alicdn.com/@g", "alicdn.com/g`"")) {
    $idx = $html.IndexOf($t)
    if ($idx -ge 0) {
        Write-Host "[$t]: $($html.Substring([Math]::Max(0,$idx-40), 120))"
    } else { Write-Host "[$t]: not found" }
}

# List all occurrences of baxia-entry-gray
$m = [regex]::Matches($html, '.{30}baxia-entry-gray.{30}')
foreach ($mm in $m) { Write-Host "BAXIA: $($mm.Value)" }

# List all occurrences of PCSolution
$m2 = [regex]::Matches($html, '.{30}PCSolution.{30}')
foreach ($mm in $m2) { Write-Host "PCS: $($mm.Value)" }
