$c = [System.IO.File]::ReadAllText("d:\Whale\taobao.com\assets\css\view.css")
# Search for nav/header classes
$patterns = @("esycm-header", "esycm-nav", "nav-bar", "header-bar", "top-nav", "sycm-menu")
foreach ($p in $patterns) {
    $idx = $c.IndexOf($p)
    if ($idx -ge 0) {
        Write-Host "[$p at $idx]: $($c.Substring([Math]::Max(0,$idx-20), 120))"
    } else {
        Write-Host "[$p]: not found"
    }
}

# Also search for any "header" references
$m = [regex]::Matches($c, '[a-z-]*header[a-z-]*\{[^}]{0,100}')
Write-Host "`nHeader-related CSS rules (first 10):"
$m | Select-Object -First 10 | ForEach-Object { Write-Host $_.Value.Substring(0, 100) }
