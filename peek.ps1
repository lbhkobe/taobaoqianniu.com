$c = [System.IO.File]::ReadAllText("d:\Whale\taobao.com\assets\js\mtop.js")
Write-Host $c.Substring(0, 3000)
