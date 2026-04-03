# Fix encoding corruption in Javascript event listeners: 
$lines = Get-Content 'e:\Whale\taobaoqianniu.com\index.html' -Encoding UTF8
$total = $lines.Count
for ($i = 0; $i -lt $total; $i++) {
    if ($lines[$i] -match "text === `"瀹炴椂`"") {
        # this indicates the whole section is screwed up with bad Chinese chars
        break
    }
}
Write-Host "Found encoding corruption."
