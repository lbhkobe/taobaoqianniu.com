$base = "d:\Whale\taobao.com"
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# Replace inline JS that dynamically builds script src to aplus_v2.js
$old = '(location>"https"?"//g":"//g")+".alicdn.com/alilog/mlog/aplus_v2.js"'
$new = '"assets/js/aplus_v2.js"'
$html = $html.Replace($old, $new)

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)

# Final check
$remaining = ([regex]::Matches($html, 'alicdn\.com')).Count
Write-Host "Remaining alicdn.com references: $remaining"
