$base = "d:\Whale\taobao.com"
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# Check specific pattern
$idx = $html.IndexOf("alicdn.com/mt/TB1..X")
Write-Host "Index of 'alicdn.com/mt/TB1..X': $idx"
if ($idx -ge 0) {
    Write-Host "Context: $($html.Substring($idx - 20, 80))"
}

# Check for the 40x40 image
$idx2 = $html.IndexOf("O1CN01C4jAD71pJlrDf5T7L")
Write-Host "Index of O1CN01C4jAD71pJlrDf5T7L: $idx2"
if ($idx2 -ge 0) {
    Write-Host "Context: $($html.Substring([Math]::Max(0,$idx2-30), 100))"
}

# Check for tfs image
$idx3 = $html.IndexOf("TB1A2bRSFXXXXah")
Write-Host "Index of TB1A2bRSFXXXXah: $idx3"
if ($idx3 -ge 0) {
    Write-Host "Context: $($html.Substring([Math]::Max(0,$idx3-50), 100))"
}
