$base = "d:\Whale\taobao.com"
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)
# The urlPrefix hidden input is used by runtime JS to load chunks - update to point to local assets/js
$html = $html.Replace('value="//g.alicdn.com/dt/sycm-micro-v2/2.0.188"', 'value="assets/js"')
[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)
Write-Host "urlPrefix patched"

# Final check
$matches = [regex]::Matches($html, '(https?:|//)(img|g|o|at)\.alicdn\.com')
Write-Host "Remaining alicdn references: $($matches.Count)"
