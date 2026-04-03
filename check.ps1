$base = "d:\Whale\taobao.com"
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)
$matches2 = [regex]::Matches($html, 'alicdn\.com[^\s"''<>,;\)]+')
Write-Host "Total: $($matches2.Count)"
$unique = $matches2 | ForEach-Object { $_.Value } | Sort-Object -Unique
Write-Host "Unique URLs:"
$unique | ForEach-Object { Write-Host $_ }
