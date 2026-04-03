$ErrorActionPreference = "SilentlyContinue"
$baseDir = "d:\Whale\taobao.com"
$jsDir = Join-Path $baseDir "assets\js"
$cssDir = Join-Path $baseDir "assets\css"

Write-Host "========================================"
Write-Host "Fix remaining patchable URLs"
Write-Host "========================================"

# 1. Download windvane.js
Write-Host "`n1. Downloading windvane.js..."
$windvaneDest = Join-Path $jsDir "windvane.js"
if (-not (Test-Path $windvaneDest)) {
    try {
        Invoke-WebRequest -Uri "https://g.alicdn.com/mtb/lib-windvane/2.1.1/windvane.js" -OutFile $windvaneDest -TimeoutSec 30 -UseBasicParsing
        Write-Host "   Success: $([math]::Round((Get-Item $windvaneDest).Length/1024,1)) KB"
    } catch {
        Write-Host "   Failed: $_"
    }
} else {
    Write-Host "   Exists"
}

# 2. Patch nch5.index.js - AWSC fallback and windvane
Write-Host "`n2. Patching nch5.index.js..."
$nch5 = Join-Path $jsDir "nch5.index.js"
$c = [IO.File]::ReadAllText($nch5)
$c = $c -replace "aeis\.alicdn\.com\/AWSC\/AWSC\/awsc\.js", "assets/js/awsc.js"
$c = $c -replace "g\.alicdn\.com\/mtb\/lib-windvane\/2\.1\.1\/windvane\.js", "assets/js/windvane.js"
[IO.File]::WriteAllText($nch5, $c)
Write-Host "   Done"

# 3. Patch op-tools-main.js - tracker-patch
Write-Host "`n3. Patching op-tools-main.js - tracker-patch..."
$opMain = Join-Path $jsDir "op-tools-main.js"
$c = [IO.File]::ReadAllText($opMain)
$c = $c -replace "g\.alicdn\.com\/fsp\/tracker-patch\/index\.js\?", "assets/js/tracker-patch.index.js?"
[IO.File]::WriteAllText($opMain, $c)
Write-Host "   Done"

# 4. Patch ai-data-agent.index.js - dev URL and base path
Write-Host "`n4. Patching ai-data-agent.index.js..."
$aiAgent = Join-Path $jsDir "ai-data-agent.index.js"
$c = [IO.File]::ReadAllText($aiAgent)
# These are ternary checks: dev vs prod - patch both to local
$c = $c -replace "dev\.o\.alicdn\.com", "o.alicdn.com"
$c = $c -replace "g\.alicdn\.com\/dt\/ai-data-agent\/0\.0\.10\/", "assets/js/ai-data-agent.index.js"
$c = $c -replace "g\.alicdn\.com\/mtb\/videox\/", "assets/js/videox/"
[IO.File]::WriteAllText($aiAgent, $c)
Write-Host "   Done"

# 5. Patch sycm-vendors.index.js - videox
Write-Host "`n5. Patching sycm-vendors.index.js..."
$sycmVendors = Join-Path $jsDir "sycm-vendors.index.js"
$c = [IO.File]::ReadAllText($sycmVendors)
$c = $c -replace "g\.alicdn\.com\/mtb\/videox\/0\.4\.25\/", "assets/js/videox/"
$c = $c -replace "g\.alicdn\.com\/mtb\/videox\/", "assets/js/videox/"
[IO.File]::WriteAllText($sycmVendors, $c)
Write-Host "   Done"

# 6. Patch baxiaCommon.js - baxia SDK path
Write-Host "`n6. Patching baxiaCommon.js..."
$baxiaCommon = Join-Path $jsDir "baxiaCommon.js"
$c = [IO.File]::ReadAllText($baxiaCommon)
$c = $c -replace "g\.alicdn\.com\/sd\/baxia\/", "assets/js/"
[IO.File]::WriteAllText($baxiaCommon, $c)
Write-Host "   Done"

# 7. Patch awsc.js - CDN base strings
Write-Host "`n7. Patching awsc.js..."
$awsc = Join-Path $jsDir "awsc.js"
$c = [IO.File]::ReadAllText($awsc)
$c = $c -replace "aeis\.alicdn\.com\/", "assets/js/"
$c = $c -replace "assets\.alicdn\.com\/", "assets/"
$c = $c -replace "g\.alicdn\.com\/", "assets/js/"
[IO.File]::WriteAllText($awsc, $c)
Write-Host "   Done"

# 8. Patch aplus_v2.js - CDN base strings
Write-Host "`n8. Patching aplus_v2.js..."
$aplus = Join-Path $jsDir "aplus_v2.js"
$c = [IO.File]::ReadAllText($aplus)
$c = $c -replace "assets\.alicdn\.com\/g", "assets/g"
$c = $c -replace "d\.alicdn\.com\/alilog\/mlog\/aplus\/", "assets/js/alilog/"
$c = $c -replace "g\.alicdn\.com", "assets/js"
$c = $c -replace "laz-g-cdn\.alicdn\.com", "assets/js"
$c = $c -replace "s\.alicdn\.com\/@g\/", "assets/js/"
$c = $c -replace "u\.alicdn\.com", "assets/js"
[IO.File]::WriteAllText($aplus, $c)
Write-Host "   Done"

# 9. Patch qn-survey-ui-overlay.index.js
Write-Host "`n9. Patching qn-survey-ui-overlay.index.js..."
$qnSurvey = Join-Path $jsDir "qn-survey-ui-overlay.index.js"
$c = [IO.File]::ReadAllText($qnSurvey)
$c = $c -replace "fallback\.alicdn\.com\/mtop\/", "assets/js/mtop/"
[IO.File]::WriteAllText($qnSurvey, $c)
Write-Host "   Done"

# 10. Patch op-cc-vendors.js
Write-Host "`n10. Patching op-cc-vendors.js..."
$opVendors = Join-Path $jsDir "op-cc-vendors.js"
$c = [IO.File]::ReadAllText($opVendors)
$c = $c -replace "g\.alicdn\.com\/dt\/op-cc\/2\.4\.233\/", "assets/js/op-cc/"
[IO.File]::WriteAllText($opVendors, $c)
Write-Host "   Done"

# 11. Patch scenario-widget.index.js
Write-Host "`n11. Patching scenario-widget.index.js..."
$scenarioWidget = Join-Path $jsDir "scenario-widget.index.js"
$c = [IO.File]::ReadAllText($scenarioWidget)
$c = $c -replace "g\.alicdn\.com/\?\?", "assets/js/??"
$c = $c -replace "s-gm\.mmstat\.com", "assets/js/s-gm"
[IO.File]::WriteAllText($scenarioWidget, $c)
Write-Host "   Done"

# 12. Patch view.js
Write-Host "`n12. Patching view.js..."
$view = Join-Path $jsDir "view.js"
$c = [IO.File]::ReadAllText($view)
$c = $c -replace "dev\.o\.alicdn\.com", "o.alicdn.com"
$c = $c -replace "g\.alicdn\.com\/dt\/sycm-oui\/1\.1\.177\/min\/lowcode\/", "assets/js/sycm-oui/lowcode/"
$c = $c -replace "o\.alicdn\.com", "assets/js/o-alicdn"
[IO.File]::WriteAllText($view, $c)
Write-Host "   Done"

# 13. Patch op-cc-app.js
Write-Host "`n13. Patching op-cc-app.js..."
$opCcApp = Join-Path $jsDir "op-cc-app.js"
$c = [IO.File]::ReadAllText($opCcApp)
$c = $c -replace "dev\.o\.alicdn\.com", "o.alicdn.com"
$c = $c -replace "o\.alicdn\.com", "assets/js/o-alicdn"
[IO.File]::WriteAllText($opCcApp, $c)
Write-Host "   Done"

# 14. Patch op-cc-63.js
Write-Host "`n14. Patching op-cc-63.js..."
$opCc63 = Join-Path $jsDir "op-cc-63.js"
$c = [IO.File]::ReadAllText($opCc63)
$c = $c -replace "dev\.g\.alicdn\.com\/base-tech-fe\/ai-amigo-report\/9\.9\.9\/index\.js", "assets/js/ai-amigo-report.index.js"
[IO.File]::WriteAllText($opCc63, $c)
Write-Host "   Done"

# 15. Patch sycm-micro-v2.index.js
Write-Host "`n15. Patching sycm-micro-v2.index.js..."
$sycmMicro = Join-Path $jsDir "sycm-micro-v2.index.js"
$c = [IO.File]::ReadAllText($sycmMicro)
$c = $c -replace "dev\.g\.alicdn\.com", "g.alicdn.com"
$c = $c -replace "dev\.o\.alicdn\.com", "o.alicdn.com"
$c = $c -replace "dev\.g\.alicdn\.com\/dt\/ai-data-agent\/9\.9\.9\/index\.js", "assets/js/ai-data-agent.index.js"
$c = $c -replace "dev\.o\.alicdn\.com\/dt\/ai-major-domo\/include\.js", "assets/js/ai-major-domo-include.js"
$c = $c -replace "dev\.o\.alicdn\.com\/dt\/op-tools\/include\.js", "assets/js/op-tools-include.js"
$c = $c -replace "dev\.o\.alicdn\.com\/tbpc\/securitySDK\/securitySDK\.umd\.js", "assets/js/securitySDK.umd.js"
$c = $c -replace "g\.alicdn\.com\/dt\/sycm-micro-v2\/2\.0\.188\/", "assets/js/sycm-micro-v2/"
$c = $c -replace "o\.alicdn\.com", "assets/js/o-alicdn"
$c = $c -replace "www\.aliexpress\.com", "assets/js/aliexpress"
[IO.File]::WriteAllText($sycmMicro, $c)
Write-Host "   Done"

# 16. Patch crm-entry.js
Write-Host "`n16. Patching crm-entry.js..."
$crmEntry = Join-Path $jsDir "crm-entry.js"
$c = [IO.File]::ReadAllText($crmEntry)
$c = $c -replace "hz-apush-fb\.aliexpress\.com", "assets/js/hz-apush-fb"
$c = $c -replace "hzapush\.aliexpress\.com", "assets/js/hzapush"
[IO.File]::WriteAllText($crmEntry, $c)
Write-Host "   Done"

# 17. Patch everywhere-entry.index.js
Write-Host "`n17. Patching everywhere-entry.index.js..."
$everywhere = Join-Path $jsDir "everywhere-entry.index.js"
$c = [IO.File]::ReadAllText($everywhere)
$c = $c -replace "gm\.mmstat\.com\/", "assets/js/mmstat/"
[IO.File]::WriteAllText($everywhere, $c)
Write-Host "   Done"

Write-Host "`n========================================"
Write-Host "All patches applied!"
Write-Host "========================================"
