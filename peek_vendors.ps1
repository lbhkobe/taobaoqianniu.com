$c = [System.IO.File]::ReadAllText("d:\Whale\taobao.com\assets\js\sycm-vendors.index.js")
# Check the beginning for React mount point, public path setup
Write-Host "=== First 2000 chars ==="
Write-Host $c.Substring(0, 2000)
Write-Host "=== Last 1000 chars ==="
Write-Host $c.Substring($c.Length - 1000)
