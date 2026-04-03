# Comprehensive localization: download all remaining alicdn.com resources and patch HTML
$base = "d:\Whale\taobao.com"
$assetsDir = "$base\assets"
New-Item -ItemType Directory -Force -Path "$assetsDir\img" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\fonts" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\js" | Out-Null
New-Item -ItemType Directory -Force -Path "$assetsDir\css" | Out-Null

function Download-File($url, $dest) {
    if (Test-Path $dest) { return $true }
    $fullUrl = if ($url -match '^//') { "https:" + $url } elseif ($url -notmatch '^https?://') { "https://" + $url } else { $url }
    try {
        Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing -ErrorAction Stop
        Write-Host "OK  $($url.Split('/')[-1])"
        return $true
    } catch {
        Write-Host "FAIL $fullUrl -- $($_.Exception.Message.Split([Environment]::NewLine)[0])"
        return $false
    }
}

# Map: original URL fragment -> local path (relative to $assetsDir)
$resources = [ordered]@{}

# === FONTS ===
$resources["at.alicdn.com/t/a/font_3836394_l9361xxpg1.woff2"] = "fonts\font_3836394_l9361xxpg1.woff2"
$resources["at.alicdn.com/t/a/font_3836394_l9361xxpg1.woff"]  = "fonts\font_3836394_l9361xxpg1.woff"
$resources["at.alicdn.com/t/a/font_3836394_l9361xxpg1.ttf"]   = "fonts\font_3836394_l9361xxpg1.ttf"
$resources["at.alicdn.com/t/a/font_84613_uiac8dqu29.woff2"]   = "fonts\font_84613_uiac8dqu29.woff2"
$resources["at.alicdn.com/t/a/font_84613_uiac8dqu29.woff"]    = "fonts\font_84613_uiac8dqu29.woff"
$resources["at.alicdn.com/t/a/font_84613_uiac8dqu29.ttf"]     = "fonts\font_84613_uiac8dqu29.ttf"
$resources["at.alicdn.com/t/font_148784_v4ggb6wrjmkotj4i.eot"]  = "fonts\font_148784_v4ggb6wrjmkotj4i.eot"
$resources["at.alicdn.com/t/font_148784_v4ggb6wrjmkotj4i.svg"]  = "fonts\font_148784_v4ggb6wrjmkotj4i.svg"
$resources["at.alicdn.com/t/font_148784_v4ggb6wrjmkotj4i.ttf"]  = "fonts\font_148784_v4ggb6wrjmkotj4i.ttf"
$resources["at.alicdn.com/t/font_148784_v4ggb6wrjmkotj4i.woff"] = "fonts\font_148784_v4ggb6wrjmkotj4i.woff"
$resources["at.alicdn.com/t/font_3546087_ntietpvmoys.woff2"]  = "fonts\font_3546087_ntietpvmoys.woff2"
$resources["at.alicdn.com/t/font_84613_ez218hd77i5.eot"]      = "fonts\font_84613_ez218hd77i5.eot"
$resources["at.alicdn.com/t/font_84613_ez218hd77i5.svg"]      = "fonts\font_84613_ez218hd77i5.svg"
$resources["at.alicdn.com/t/font_84613_ez218hd77i5.ttf"]      = "fonts\font_84613_ez218hd77i5.ttf"
$resources["at.alicdn.com/t/font_84613_ez218hd77i5.woff"]     = "fonts\font_84613_ez218hd77i5.woff"
$resources["at.alicdn.com/t/font_z7fffu23rqr7wrk9.eot"]       = "fonts\font_z7fffu23rqr7wrk9.eot"
$resources["at.alicdn.com/t/font_z7fffu23rqr7wrk9.svg"]       = "fonts\font_z7fffu23rqr7wrk9.svg"
$resources["at.alicdn.com/t/font_z7fffu23rqr7wrk9.ttf"]       = "fonts\font_z7fffu23rqr7wrk9.ttf"
$resources["at.alicdn.com/t/font_z7fffu23rqr7wrk9.woff"]      = "fonts\font_z7fffu23rqr7wrk9.woff"
$resources["g.alicdn.com/dt/sycm-static-fonts/0.0.1/AlibabaSans102/AlibabaSans102-Rg.ttf"] = "fonts\AlibabaSans102-Rg.ttf"

# === JS CHUNKS ===
$resources["g.alicdn.com/dt/sycm-micro-v2/2.0.188/3.e376.chunk.js"]      = "js\3.e376.chunk.js"
$resources["g.alicdn.com/dt/sycm-micro-v2/2.0.188/5.e376.chunk.js"]      = "js\5.e376.chunk.js"
$resources["g.alicdn.com/dt/sycm-micro-v2/2.0.188/index.js"]             = "js\sycm-micro-v2.index.js"
$resources["g.alicdn.com/dt/sycm-micro-v2/2.0.188/vendors~ActivityEggModal~LowScreenshot~SycmFeedback.e376.chunk.js"] = "js\vendors~ActivityEggModal~LowScreenshot~SycmFeedback.e376.chunk.js"
$resources["g.alicdn.com/dt/sycm-micro-v2/2.0.188/vendors~SycmFeedback.e376.chunk.js"] = "js\vendors~SycmFeedback.e376.chunk.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/LowCarousel.js"]    = "js\LowCarousel.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/LowCarousel.css"]   = "css\LowCarousel.css"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/LowChartActivity.js"]  = "js\LowChartActivity.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/LowChartActivity.css"] = "css\LowChartActivity.css"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/LowCommonProgress.js"]  = "js\LowCommonProgress.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/LowCommonProgress.css"] = "css\LowCommonProgress.css"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/vendors~ComposedChart~OuiProPieChart~OuiProRadarChartLazy~SycmCommonTable~SycmHigherIndexesTrend~Syc~ded354fd.js"] = "js\vendors~ComposedChart~mixed~ded354fd.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/vendors~ComposedChart~SycmHigherIndexesTrend~SycmIndexesTrend.js"]  = "js\vendors~ComposedChart~SycmHigherIndexesTrend~SycmIndexesTrend.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/vendors~ComposedChart~SycmHigherIndexesTrend~SycmIndexesTrend.css"] = "css\vendors~ComposedChart~SycmHigherIndexesTrend~SycmIndexesTrend.css"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/vendors~LowCarousel.js"]     = "js\vendors~LowCarousel.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/vendors~SycmCommonTable.js"]  = "js\vendors~SycmCommonTable.js"
$resources["g.alicdn.com/dt/sycm-oui/1.1.177/min/lowcode/vendors~SycmCommonTable.css"] = "css\vendors~SycmCommonTable.css"
$resources["g.alicdn.com/dt/sycm-vendors/3.0.17/index.js"]    = "js\sycm-vendors.index.js"
$resources["g.alicdn.com/dt/op-cc/2.4.233/63.js"]             = "js\op-cc-63.js"
$resources["g.alicdn.com/dt/op-cc/2.4.233/65.js"]             = "js\op-cc-65.js"
$resources["g.alicdn.com/dt/op-cc/2.4.233/app.js"]            = "js\op-cc-app.js"
$resources["g.alicdn.com/dt/op-cc/2.4.233/app.css"]           = "css\op-cc-app.css"
$resources["g.alicdn.com/dt/op-cc/2.4.233/EditTargetLazy.js"] = "js\op-cc-EditTargetLazy.js"
$resources["g.alicdn.com/dt/op-cc/2.4.233/vendors.js"]        = "js\op-cc-vendors.js"
$resources["g.alicdn.com/dt/ai-major-domo/include.js"]        = "js\ai-major-domo-include.js"
$resources["g.alicdn.com/dt/ai-major-domo/main.js"]           = "js\ai-major-domo-main.js"
$resources["g.alicdn.com/dt/ai-major-domo/main.css"]          = "css\ai-major-domo-main.css"
$resources["g.alicdn.com/everywhere/everywhere-entry/index.js"]         = "js\everywhere-entry.index.js"
$resources["o.alicdn.com/PCSolution/qnability/2.0.10/jssdk-qnability.js"] = "js\jssdk-qnability.js"
$resources["g.alicdn.com/qn/qn-survey-ui-overlay/index.js"]            = "js\qn-survey-ui-overlay.index.js"
$resources["g.alicdn.com/baxia/baxia-entry-gray/index.js"]             = "js\baxia-entry-gray.index.js"
$resources["g.alicdn.com/sd/baxia/2.5.36/baxiaCommon.js"]              = "js\baxiaCommon.js"
$resources["g.alicdn.com/AWSC/AWSC/awsc.js"]                           = "js\awsc.js"
$resources["g.alicdn.com/AWSC/et/1.83.41/et_f.js"]                     = "js\et_f.js"
$resources["g.alicdn.com/crm/anywhere/2.4.9/lib/include.js"]           = "js\crm-include.js"
$resources["g.alicdn.com/crm/anywhere/4.9.63/lib/entry.js"]            = "js\crm-entry.js"
$resources["g.alicdn.com/crm/anywhere/4.9.63/lib/entry.css"]           = "css\crm-entry.css"
$resources["g.alicdn.com/ly/jycm-warehouse-cloud/include.js"]          = "js\jycm-warehouse-cloud-include.js"
$resources["g.alicdn.com/ly/jycm-warehouse-cloud/main.js"]             = "js\jycm-warehouse-cloud-main.js"
$resources["g.alicdn.com/ly/jycm-warehouse-cloud/main.css"]            = "css\jycm-warehouse-cloud-main.css"
$resources["g.alicdn.com/service-hall/scenario-widget/1.7.50/index.js"] = "js\scenario-widget.index.js"
$resources["g.alicdn.com/sd/sufei/0.1.3/app/common/sufei-caller.js"]   = "js\sufei-caller.js"
$resources["g.alicdn.com/tb/tracker/index.js"]                         = "js\tb-tracker.index.js"
$resources["o.alicdn.com/code/npm/@ali/lib-accs/1.0.4/accs.umd.production.min.js"] = "js\accs.umd.production.min.js"

# === IMAGES ===
$images = @(
    "//img.alicdn.com/imgextra/i1/O1CN016rK4sU1L9IHlNRhzC_!!6000000001256-2-tps-116-130.png",
    "//img.alicdn.com/imgextra/i1/O1CN018bOcZz1qpCuQSlo5w_!!6000000005544-2-tps-1196-240.png",
    "//img.alicdn.com/imgextra/i1/O1CN01AxROT61d79WIG3Pet_!!6000000003688-0-tps-64-64.jpg",
    "//img.alicdn.com/imgextra/i1/O1CN01ewz78I22xhItBYjiY_!!6000000007187-2-tps-10-10.png",
    "//img.alicdn.com/imgextra/i1/O1CN01fX3m4c254guFn43si_!!6000000007473-2-tps-790-536.png",
    "//img.alicdn.com/imgextra/i1/O1CN01GGfQNU1gLIriUzlkt_!!6000000004125-2-tps-4000-1424.png",
    "//img.alicdn.com/imgextra/i1/O1CN01HAzAxm28eMUT2NFRH_!!6000000007957-55-tps-12-12.svg",
    "//img.alicdn.com/imgextra/i1/O1CN01iYd6m11GYPv7lj1p2_!!6000000000634-0-tps-1924-192.jpg",
    "//img.alicdn.com/imgextra/i1/O1CN01JVNfB529jEPzxyg51_!!6000000008103-55-tps-76-18.svg",
    "//img.alicdn.com/imgextra/i1/O1CN01KaV9Ox22wKIxqW8mv_!!6000000007184-2-tps-512-512.png",
    "//img.alicdn.com/imgextra/i1/O1CN01nDr1vz1YQmhVJy9U8_!!6000000003054-2-tps-630-128.png",
    "//img.alicdn.com/imgextra/i1/O1CN01nkDSI21hPFiGiPxHT_!!6000000004269-2-tps-224-152.png",
    "//img.alicdn.com/imgextra/i1/O1CN01PVSTNw1zDUpDPa9Bs_!!6000000006680-55-tps-16-16.svg",
    "//img.alicdn.com/imgextra/i1/O1CN01RxRagD28tTfASL2jy_!!6000000007990-55-tps-76-18.svg",
    "//img.alicdn.com/imgextra/i1/O1CN01VPjf2L1VbpLMlcY5F_!!6000000002672-55-tps-61-18.svg",
    "//img.alicdn.com/imgextra/i1/O1CN01WI2muT2AD07Z3HONy_!!6000000008168-55-tps-61-18.svg",
    "//img.alicdn.com/imgextra/i1/O1CN01wNJOrU1H896CqLzHN_!!6000000000712-55-tps-76-18.svg",
    "//img.alicdn.com/imgextra/i2/O1CN013HE8SH1Lfof6USN3d_!!6000000001327-55-tps-249-220.svg",
    "//img.alicdn.com/imgextra/i2/O1CN013Jv5BZ1kHsOIqcGQ9_!!6000000004659-2-tps-127-127.png",
    "//img.alicdn.com/imgextra/i2/O1CN017QmXFa1ricpPqB7w3_!!6000000005665-2-tps-40-40.png",
    "//img.alicdn.com/imgextra/i2/O1CN0190dXWn1Yz8FbarJBZ_!!6000000003129-2-tps-28-28.png",
    "//img.alicdn.com/imgextra/i2/O1CN01A4sMjn1ppppc9W8t7_!!6000000005410-2-tps-40-34.png",
    "//img.alicdn.com/imgextra/i2/O1CN01aJE5to1gUScRg01ja_!!6000000004145-49-tps-288-72.webp",
    "//img.alicdn.com/imgextra/i2/O1CN01C4jAD71pJlrDf5T7L_!!6000000005340-2-tps-40-40.png",
    "//img.alicdn.com/imgextra/i2/O1CN01e58P0C1f3bwx63YYl_!!6000000003951-2-tps-4000-864.png",
    "//img.alicdn.com/imgextra/i2/O1CN01gfBICJ1KOaAwTXaIk_!!6000000001154-2-tps-24-24.png",
    "//img.alicdn.com/imgextra/i2/O1CN01hW1pH41QVo7Nb2YLy_!!6000000001982-2-tps-24-24.png",
    "//img.alicdn.com/imgextra/i2/O1CN01iryMZx224jkovj3sH_!!6000000007067-2-tps-80-80.png",
    "//img.alicdn.com/imgextra/i2/O1CN01jLsZO01Ul9cwBLjtW_!!6000000002557-2-tps-111-106.png",
    "//img.alicdn.com/imgextra/i2/O1CN01KtFtvw1C1CoH2VH3c_!!6000000000020-2-tps-139-21.png",
    "//img.alicdn.com/imgextra/i2/O1CN01o8uDG91i9xwJBfAXd_!!6000000004371-2-tps-188-94.png",
    "//img.alicdn.com/imgextra/i2/O1CN01rb3LSb1PdIya9rihc_!!6000000001863-55-tps-17-14.svg",
    "//img.alicdn.com/imgextra/i2/O1CN01Uxsqhg1ky0nT8NgwP_!!6000000004751-55-tps-15-15.svg",
    "//img.alicdn.com/imgextra/i2/O1CN01vmdfLb1utZ0DAjiGI_!!6000000006095-2-tps-204-129.png",
    "//img.alicdn.com/imgextra/i2/O1CN01XVywkv1w7ag1Y5OMt_!!6000000006261-2-tps-400-96.png",
    "//img.alicdn.com/imgextra/i3/O1CN017lYkje1FKqgH32qxC_!!6000000000469-49-tps-290-72.webp",
    "//img.alicdn.com/imgextra/i3/O1CN0192wvHW1HNia4AO0Fe_!!6000000000746-2-tps-30-30.png",
    "//img.alicdn.com/imgextra/i3/O1CN01e0tshU1OdvmrOr5cV_!!6000000001729-55-tps-12-12.svg",
    "//img.alicdn.com/imgextra/i3/O1CN01H92ILb1lqyMAsWvDL_!!6000000004871-2-tps-1180-240.png",
    "//img.alicdn.com/imgextra/i3/O1CN01NEIovJ1hhZP9GmxBV_!!6000000004309-0-tps-2380-1578.jpg",
    "//img.alicdn.com/imgextra/i3/O1CN01PTuTUB1f1mO3O2t5u_!!6000000003947-2-tps-36-38.png",
    "//img.alicdn.com/imgextra/i3/O1CN01S2rH6Y1law4XrmbPU_!!6000000004836-2-tps-120-120.png",
    "//img.alicdn.com/imgextra/i3/O1CN01SNXqm42AEpXcDqgV0_!!6000000008172-2-tps-91-21.png",
    "//img.alicdn.com/imgextra/i3/O1CN01wlqN2Q1FI69nl4eDt_!!6000000000463-2-tps-10-10.png",
    "//img.alicdn.com/imgextra/i3/O1CN01x0fB8m1LSzF2ZMacq_!!6000000001299-2-tps-188-216.png",
    "//img.alicdn.com/imgextra/i4/O1CN010gRMNV1Kk6l11PSUQ_!!6000000001201-55-tps-18-18.svg",
    "//img.alicdn.com/imgextra/i4/O1CN016LpmKK1SzEZSZqhrz_!!6000000002317-2-tps-24-24.png",
    "//img.alicdn.com/imgextra/i4/O1CN018BCJ2721aVxC84Kk8_!!6000000007001-55-tps-76-18.svg",
    "//img.alicdn.com/imgextra/i4/O1CN01FvWqnp1INXt4RdtQ1_!!6000000000881-55-tps-48-48.svg",
    "//img.alicdn.com/imgextra/i4/O1CN01mRqSWV1IapVrB1Wba_!!6000000000910-55-tps-24-12.svg",
    "//img.alicdn.com/imgextra/i4/O1CN01SbF8M91ulm1bab5Bn_!!6000000006078-2-tps-120-130.png",
    "//img.alicdn.com/imgextra/i4/O1CN01t0czOY1oO456Sp2yD_!!6000000005214-55-tps-12-12.svg",
    "//img.alicdn.com/imgextra/i4/O1CN01uaZAzh1qNirnLLEID_!!6000000005484-0-tps-2384-1712.jpg",
    "//img.alicdn.com/imgextra/i4/O1CN01zYVBQ21MP9tf8pF09_!!6000000001426-55-tps-12-12.svg",
    # mt images
    "//img.alicdn.com/mt/TB1..XoPVXXXXX2XpXXXXXXXXXX-60-60.png",
    "//img.alicdn.com/mt/TB1_qhcPVXXXXcNXpXXXXXXXXXX-88-40.png",
    "//img.alicdn.com/mt/TB1exduPVXXXXcIXpXXXXXXXXXX-136-136.png",
    "//img.alicdn.com/mt/TB1gkQVPFXXXXcwXVXXXXXXXXXX-60-60.png",
    "//img.alicdn.com/mt/TB1l9n5PVXXXXahXXXXXXXXXXXX-60-60.png",
    "//img.alicdn.com/mt/TB1pIhEPVXXXXayXXXXXXXXXXXX-60-60.png",
    "//img.alicdn.com/mt/TB1U1JfXMfHK1Jjy1zbXXahRFXa-200-200.png",
    "//img.alicdn.com/mt/TB1xK4uPVXXXXcRXXXXXXXXXXXX-750-80.png",
    # tfs images
    "//img.alicdn.com/tfs/TB16PKQCXGWBuNjy0FbXXb4sXXa-300-300.png",
    "//img.alicdn.com/tfs/TB1A2bRSFXXXXahXXXXXXXXXXXX-80-80.png",
    "//img.alicdn.com/tfs/TB1Aaq7Cf9TBuNjy0FcXXbeiFXa-300-300.png",
    "//img.alicdn.com/tfs/TB1AQiLqbY1gK0jSZTEXXXDQVXa-36-16.png",
    "//img.alicdn.com/tfs/TB1fdLdSFXXXXXAaXXXXXXXXXXX-80-80.png",
    "//img.alicdn.com/tfs/TB1KKuMCgmTBuNjy1XbXXaMrVXa-300-300.png",
    "//img.alicdn.com/tfs/TB1oZuZCwmTBuNjy1XbXXaMrVXa-308-53.png",
    "//img.alicdn.com/tfs/TB1uG7FgZfpK1RjSZFOXXa6nFXa-40-1000.jpg",
    "//img.alicdn.com/tfs/TB1YB7vbipE_u4jSZKbXXbCUVXa-64-64.png",
    # tps images
    "//img.alicdn.com/tps/TB17UF7LXXXXXbNXpXXXXXXXXXX-60-360.png",
    "//img.alicdn.com/tps/TB1W70HLXXXXXXFaXXXXXXXXXXX-30-180.png",
    "//img.alicdn.com/tps/TB1WuqgLpXXXXaZXFXXXXXXXXXX-392-404.png"
)

foreach ($imgUrl in $images) {
    $fname = ($imgUrl -split '/')[-1] -replace '\?.*$', ''
    $dest = "$assetsDir\img\$fname"
    $fullUrl = if ($imgUrl -match '^//') { "https:" + $imgUrl } else { $imgUrl }
    if (-not (Test-Path $dest)) {
        try {
            Invoke-WebRequest -Uri $fullUrl -OutFile $dest -TimeoutSec 30 -UseBasicParsing -ErrorAction Stop
            Write-Host "OK  $fname"
        } catch { Write-Host "FAIL $fname -- $($_.Exception.Message.Split([Environment]::NewLine)[0])" }
    }
    # Add to resources map for replacement
    $key = $imgUrl -replace '^//', '' -replace '^https?://', ''
    $resources[$key] = "img\$fname"
}

Write-Host ""
Write-Host "=== Downloading named resources ==="
foreach ($key in $resources.Keys) {
    $localFile = $resources[$key]
    $dest = "$assetsDir\$localFile"
    if (-not (Test-Path $dest)) {
        Download-File -url "https://$key" -dest $dest
    }
}

Write-Host ""
Write-Host "=== Patching index.html ==="
$html = [System.IO.File]::ReadAllText("$base\index.html", [System.Text.Encoding]::UTF8)

# Patch each resource: replace all forms of the URL (https://, //, and bare)
foreach ($key in $resources.Keys) {
    $localPath = "assets/" + ($resources[$key] -replace '\\', '/')
    # Replace https://... form
    $html = $html.Replace("https://$key", $localPath)
    # Replace //... form (protocol-relative)
    $html = $html.Replace("//$key", $localPath)
}

# Also patch font URLs that have query strings (regex)
$html = [regex]::Replace($html, "//at\.alicdn\.com/t/a/font_3836394_l9361xxpg1\.(woff2|woff|ttf)\?[^'"")\s]+", {
    param($m)
    $ext = $m.Groups[1].Value
    "assets/fonts/font_3836394_l9361xxpg1.$ext"
})
$html = [regex]::Replace($html, "//at\.alicdn\.com/t/a/font_84613_uiac8dqu29\.(woff2|woff|ttf)\?[^'"")\s]+", {
    param($m)
    $ext = $m.Groups[1].Value
    "assets/fonts/font_84613_uiac8dqu29.$ext"
})
$html = [regex]::Replace($html, "//at\.alicdn\.com/t/font_3546087_ntietpvmoys\.(woff2)\?[^'"")\s]+", {
    param($m)
    $ext = $m.Groups[1].Value
    "assets/fonts/font_3546087_ntietpvmoys.$ext"
})

# Patch xdomain-storage frame.html (used for cross-domain session storage, just neutralize)
$html = $html -replace [regex]::Escape("//g.alicdn.com/platform/xdomain-storage/0.2.4/frame.html"), "about:blank"

[System.IO.File]::WriteAllText("$base\index.html", $html, [System.Text.Encoding]::UTF8)

# Final verification
$remaining = ([regex]::Matches($html, 'alicdn\.com')).Count
Write-Host "Done. Remaining alicdn.com references: $remaining"
