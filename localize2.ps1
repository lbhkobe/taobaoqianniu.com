# Localize remaining remote images in index.html
$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
New-Item -ItemType Directory -Force -Path "$assetsDir\img" | Out-Null

function Download-File {
    param($url, $dest)
    if (Test-Path $dest) {
        Write-Host "SKIP (exists): $(Split-Path $dest -Leaf)"
        return
    }
    $fullUrl = $url
    if ($url.StartsWith("//")) { $fullUrl = "https:" + $url }
    try {
        Write-Host "Downloading: $fullUrl"
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing
        Write-Host "  OK"
    } catch {
        Write-Host "  FAIL: $_"
    }
}

$images = @(
    # imgextra (https://)
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN01f0AXSF1uzW0EYAU4i_!!6000000006108-2-tps-4000-900.png"; file="img\O1CN01f0AXSF1uzW0EYAU4i_!!6000000006108-2-tps-4000-900.png" },
    @{ url="https://img.alicdn.com/imgextra/i3/O1CN01YwrjHZ1DAeQ9G2SI7_!!6000000000176-2-tps-32-32.png"; file="img\O1CN01YwrjHZ1DAeQ9G2SI7_!!6000000000176-2-tps-32-32.png" },
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN01caQD8q1Kq3XJmyTli_!!6000000001214-2-tps-32-32.png"; file="img\O1CN01caQD8q1Kq3XJmyTli_!!6000000001214-2-tps-32-32.png" },
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN01de18LV1okxbLPcxHV_!!6000000005264-2-tps-32-32.png"; file="img\O1CN01de18LV1okxbLPcxHV_!!6000000005264-2-tps-32-32.png" },
    @{ url="https://img.alicdn.com/imgextra/i3/O1CN01WOIljq1jTUPrnShIp_!!6000000004549-2-tps-32-32.png"; file="img\O1CN01WOIljq1jTUPrnShIp_!!6000000004549-2-tps-32-32.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01Bj5JwV1Xqb0TwHhml_!!6000000002975-2-tps-32-32.png"; file="img\O1CN01Bj5JwV1Xqb0TwHhml_!!6000000002975-2-tps-32-32.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01OYWqwq1dnIBAIi6i3_!!6000000003780-2-tps-359-300.png"; file="img\O1CN01OYWqwq1dnIBAIi6i3_!!6000000003780-2-tps-359-300.png" },
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN01Uy88n91SYDI13wLCF_!!6000000002258-55-tps-17-17.svg"; file="img\O1CN01Uy88n91SYDI13wLCF_!!6000000002258-55-tps-17-17.svg" },
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN01tvBJG21w6fwoWZ2zo_!!6000000006259-55-tps-17-17.svg"; file="img\O1CN01tvBJG21w6fwoWZ2zo_!!6000000006259-55-tps-17-17.svg" },
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN018TmeEw1YYYyqlGdEG_!!6000000003071-55-tps-99-200.svg"; file="img\O1CN018TmeEw1YYYyqlGdEG_!!6000000003071-55-tps-99-200.svg" },
    @{ url="https://img.alicdn.com/imgextra/i1/O1CN01UHMeJq1pNtOPzKCrG_!!6000000005349-0-tps-1000-72.jpg"; file="img\O1CN01UHMeJq1pNtOPzKCrG_!!6000000005349-0-tps-1000-72.jpg" },
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN01aV0uLe26jjp7FhQEJ_!!6000000007698-2-tps-150-36.png"; file="img\O1CN01aV0uLe26jjp7FhQEJ_!!6000000007698-2-tps-150-36.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN010PriDP1MQ4XivY0Qo_!!6000000001428-2-tps-20-20.png"; file="img\O1CN010PriDP1MQ4XivY0Qo_!!6000000001428-2-tps-20-20.png" },
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN01UJXviK1Kv68q82QfJ_!!6000000001225-2-tps-20-20.png"; file="img\O1CN01UJXviK1Kv68q82QfJ_!!6000000001225-2-tps-20-20.png" },
    # imgextra (//)
    @{ url="//img.alicdn.com/imgextra/i4/O1CN01yHmej11fL0nVRY6KJ_!!6000000003989-2-tps-38-38.png"; file="img\O1CN01yHmej11fL0nVRY6KJ_!!6000000003989-2-tps-38-38.png" },
    @{ url="//img.alicdn.com/imgextra/i1/O1CN01Y01f5B1quF208MAA9_!!6000000005555-2-tps-48-48.png"; file="img\O1CN01Y01f5B1quF208MAA9_!!6000000005555-2-tps-48-48.png" },
    @{ url="//img.alicdn.com/imgextra/i3/O1CN01nmtoKQ1djAFis7Kh1_!!6000000003771-2-tps-48-48.png"; file="img\O1CN01nmtoKQ1djAFis7Kh1_!!6000000003771-2-tps-48-48.png" }
)

foreach ($img in $images) {
    Download-File -url $img.url -dest "$assetsDir\$($img.file)"
}

Write-Host ""
Write-Host "=== Patching index.html with new images ==="
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# Replace https:// imgextra images
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN01f0AXSF1uzW0EYAU4i_!!6000000006108-2-tps-4000-900.png"), "assets/img/O1CN01f0AXSF1uzW0EYAU4i_!!6000000006108-2-tps-4000-900.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i3/O1CN01YwrjHZ1DAeQ9G2SI7_!!6000000000176-2-tps-32-32.png"), "assets/img/O1CN01YwrjHZ1DAeQ9G2SI7_!!6000000000176-2-tps-32-32.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN01caQD8q1Kq3XJmyTli_!!6000000001214-2-tps-32-32.png"), "assets/img/O1CN01caQD8q1Kq3XJmyTli_!!6000000001214-2-tps-32-32.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i2/O1CN01de18LV1okxbLPcxHV_!!6000000005264-2-tps-32-32.png"), "assets/img/O1CN01de18LV1okxbLPcxHV_!!6000000005264-2-tps-32-32.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i3/O1CN01WOIljq1jTUPrnShIp_!!6000000004549-2-tps-32-32.png"), "assets/img/O1CN01WOIljq1jTUPrnShIp_!!6000000004549-2-tps-32-32.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN01Bj5JwV1Xqb0TwHhml_!!6000000002975-2-tps-32-32.png"), "assets/img/O1CN01Bj5JwV1Xqb0TwHhml_!!6000000002975-2-tps-32-32.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN01OYWqwq1dnIBAIi6i3_!!6000000003780-2-tps-359-300.png"), "assets/img/O1CN01OYWqwq1dnIBAIi6i3_!!6000000003780-2-tps-359-300.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i2/O1CN01Uy88n91SYDI13wLCF_!!6000000002258-55-tps-17-17.svg"), "assets/img/O1CN01Uy88n91SYDI13wLCF_!!6000000002258-55-tps-17-17.svg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN01tvBJG21w6fwoWZ2zo_!!6000000006259-55-tps-17-17.svg"), "assets/img/O1CN01tvBJG21w6fwoWZ2zo_!!6000000006259-55-tps-17-17.svg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i2/O1CN018TmeEw1YYYyqlGdEG_!!6000000003071-55-tps-99-200.svg"), "assets/img/O1CN018TmeEw1YYYyqlGdEG_!!6000000003071-55-tps-99-200.svg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i1/O1CN01UHMeJq1pNtOPzKCrG_!!6000000005349-0-tps-1000-72.jpg"), "assets/img/O1CN01UHMeJq1pNtOPzKCrG_!!6000000005349-0-tps-1000-72.jpg"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i2/O1CN01aV0uLe26jjp7FhQEJ_!!6000000007698-2-tps-150-36.png"), "assets/img/O1CN01aV0uLe26jjp7FhQEJ_!!6000000007698-2-tps-150-36.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i4/O1CN010PriDP1MQ4XivY0Qo_!!6000000001428-2-tps-20-20.png"), "assets/img/O1CN010PriDP1MQ4XivY0Qo_!!6000000001428-2-tps-20-20.png"
$html = $html -replace [regex]::Escape("https://img.alicdn.com/imgextra/i2/O1CN01UJXviK1Kv68q82QfJ_!!6000000001225-2-tps-20-20.png"), "assets/img/O1CN01UJXviK1Kv68q82QfJ_!!6000000001225-2-tps-20-20.png"

# Replace // imgextra images
$html = $html -replace [regex]::Escape("//img.alicdn.com/imgextra/i4/O1CN01yHmej11fL0nVRY6KJ_!!6000000003989-2-tps-38-38.png"), "assets/img/O1CN01yHmej11fL0nVRY6KJ_!!6000000003989-2-tps-38-38.png"
$html = $html -replace [regex]::Escape("//img.alicdn.com/imgextra/i1/O1CN01Y01f5B1quF208MAA9_!!6000000005555-2-tps-48-48.png"), "assets/img/O1CN01Y01f5B1quF208MAA9_!!6000000005555-2-tps-48-48.png"
$html = $html -replace [regex]::Escape("//img.alicdn.com/imgextra/i3/O1CN01nmtoKQ1djAFis7Kh1_!!6000000003771-2-tps-48-48.png"), "assets/img/O1CN01nmtoKQ1djAFis7Kh1_!!6000000003771-2-tps-48-48.png"

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)
Write-Host "index.html patched with remaining images!"
