$c = [System.IO.File]::ReadAllText("d:\Whale\taobao.com\assets\js\mtop.js")
Write-Host "=== mtop.js first 2000 ==="
Write-Host $c.Substring(0, 2000)

Write-Host "`n=== API endpoint patterns in mtop.js ==="
$apis = [regex]::Matches($c, 'api(?:\.alicdn\.com|\.taobao\.com)[^"'' ]*')
foreach ($m in $apis) { Write-Host $m.Value }

Write-Host "`n=== XHR/fetch references ==="
$xhrs = [regex]::Matches($c, 'XMLHttpRequest|new ActiveX|\.open\(|\.send\(|fetch\(')
foreach ($m in $xhrs[0..10]) { Write-Host $m.Value }
