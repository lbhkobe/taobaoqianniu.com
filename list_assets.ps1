Get-ChildItem "d:\Whale\taobao.com\assets\css" | ForEach-Object { "$($_.Name) $($_.Length)" }
Write-Host "---JS---"
Get-ChildItem "d:\Whale\taobao.com\assets\js" | ForEach-Object { "$($_.Name) $($_.Length)" }
