# ============================================================
# Full remote asset localization: JS/CSS/fonts/images
# Downloads all remote static assets and patches references
# ============================================================
$base     = "d:\Whale\taobao.com"
$jsDir    = "$base\assets\js"
$cssDir   = "$base\assets\css"
$imgDir   = "$base\assets\img"
$fontsDir = "$base\assets\fonts"

function Get-FullUrl($url) {
    if ($url -match '^//') { return "https:" + $url }
    return $url
}

function Download-Asset($url, $dest) {
    if (Test-Path $dest) { Write-Host "  EXISTS $(Split-Path $dest -Leaf)"; return $true }
    try {
        Invoke-WebRequest -Uri (Get-FullUrl $url) -OutFile $dest -TimeoutSec 30 -UseBasicParsing -ErrorAction Stop
        Write-Host "  OK    $(Split-Path $dest -Leaf)"
        return $true
    } catch {
        Write-Host "  FAIL  $(Split-Path $dest -Leaf) [$url] -- $($_.Exception.Message)"
        return $false
    }
}

function Make-Stub($dest, $content) {
    if (-not (Test-Path $dest)) {
        [IO.File]::WriteAllText($dest, $content)
        Write-Host "  STUB  $(Split-Path $dest -Leaf)"
    } else {
        Write-Host "  EXISTS $(Split-Path $dest -Leaf)"
    }
}

# ── Table: each entry = remote URL key, local filename, local dir, optional dl URL or stub ──
# 'key' is the domain+path fragment used for matching in JS/CSS files
$entries = @(
    # CDN JS files
    @{ key="g.alicdn.com/AWSC/AWSC/awsc.js";                                    file="awsc.js";                       dir=$jsDir }
    @{ key="g.alicdn.com/??/AWSC/AWSC/awsc.js";                                 file="awsc.js";                       dir=$jsDir }
    @{ key="g.alicdn.com/AWSC/fireyejs/1.231.69/fireyejs.js";                   file="fireyejs.js";                   dir=$jsDir; dl="https://g.alicdn.com/AWSC/fireyejs/1.231.69/fireyejs.js" }
    @{ key="g.alicdn.com/secdev/sufei_data/3.9.14/index.js";                    file="sufei_data.index.js";           dir=$jsDir; dl="https://g.alicdn.com/secdev/sufei_data/3.9.14/index.js" }
    @{ key="g.alicdn.com/dt/tracker/4.1.2/tracker.Tracker.js";                  file="tracker.Tracker.js";            dir=$jsDir; dl="https://g.alicdn.com/dt/tracker/4.1.2/tracker.Tracker.js" }
    @{ key="g.alicdn.com/xtracker/logger/3.0.3/index.js";                       file="xtracker.logger.index.js";      dir=$jsDir; dl="https://g.alicdn.com/xtracker/logger/3.0.3/index.js" }
    @{ key="g-assets.daily.taobao.net/xtracker/logger/3.0.3/index.js";          file="xtracker.logger.index.js";      dir=$jsDir }
    @{ key="g.alicdn.com/tb/apush/0.0.8/??socketio.js";                         file="apush.bundle.js";               dir=$jsDir; dl="https://g.alicdn.com/tb/apush/0.0.8/??socketio.js,apush.js" }
    @{ key="g-assets.daily.taobao.net/tb/apush/0.0.8/??socketio.js";            file="apush.bundle.js";               dir=$jsDir }
    @{ key="g.alicdn.com/everywhere/everywhere-entry/index.js";                  file="everywhere-entry.index.js";     dir=$jsDir; dl="https://g.alicdn.com/everywhere/everywhere-entry/index.js" }
    @{ key="g.alicdn.com/crm/anywhere/2.4.9/lib/include.js";                    file="crm-include.js";                dir=$jsDir; dl="https://g.alicdn.com/crm/anywhere/2.4.9/lib/include.js" }
    @{ key="g.alicdn.com/csfe/yd-watermark-loader/1.0.5/wm.min.js";             file="wm.min.js";                     dir=$jsDir; dl="https://g.alicdn.com/csfe/yd-watermark-loader/1.0.5/wm.min.js" }
    @{ key="g.alicdn.com/sd/nch5/index.js";                                     file="nch5.index.js";                 dir=$jsDir; dl="https://g.alicdn.com/sd/nch5/index.js" }
    @{ key="g.alicdn.com/sd/ncpc/nc.js";                                        file="ncpc.js";                       dir=$jsDir; dl="https://g.alicdn.com/sd/ncpc/nc.js" }
    @{ key="g.alicdn.com/sd/sufei/";                                             file="sufei-caller.js";               dir=$jsDir }
    @{ key="g.alicdn.com/mtb/lib-mtop/";                                         file="mtop.js";                       dir=$jsDir }
    @{ key="g.alicdn.com/PCSolution/qnability/";                                 file="jssdk-qnability.js";            dir=$jsDir }
    @{ key="g.alicdn.com/tb/tracker/index.js";                                   file="tb-tracker.index.js";           dir=$jsDir }
    @{ key="g.alicdn.com/dt/ai-data-agent/0.0.10/index.js";                     file="ai-data-agent.index.js";        dir=$jsDir; dl="https://g.alicdn.com/dt/ai-data-agent/0.0.10/index.js" }
    @{ key="dev.g.alicdn.com/dt/ai-data-agent/9.9.9/index.js";                  file="ai-data-agent.index.js";        dir=$jsDir }
    @{ key="g.alicdn.com/code/npm/@ali/lib-accs/";                               file="accs.umd.production.min.js";    dir=$jsDir }
    @{ key="g.alicdn.com/base-tech-fe/ai-amigo-report/1.0.0/index.js";          file="ai-amigo-report.index.js";      dir=$jsDir; dl="https://g.alicdn.com/base-tech-fe/ai-amigo-report/1.0.0/index.js" }
    @{ key="dev.g.alicdn.com/base-tech-fe/ai-amigo-report/9.9.9/index.js";      file="ai-amigo-report.index.js";      dir=$jsDir }
    @{ key="g.alicdn.com/fsp/tracker-patch/index.js";                           file="tracker-patch.index.js";        dir=$jsDir; dl="https://g.alicdn.com/fsp/tracker-patch/index.js" }
    @{ key="g.alicdn.com/aes/??tracker/";                                        file="aes-tracker.index.js";          dir=$jsDir; dl="https://g.alicdn.com/aes/??tracker/1.0.34/index.js" }
    @{ key="d.alicdn.com/alilog/mlog/aplus.js";                                  file="aplus_v2.js";                   dir=$jsDir }
    # o.alicdn.com JS
    @{ key="o.alicdn.com/dt/ai-major-domo/include.js";                          file="ai-major-domo-include.js";      dir=$jsDir }
    @{ key="dev.o.alicdn.com/dt/ai-major-domo/include.js";                      file="ai-major-domo-include.js";      dir=$jsDir }
    @{ key="o.alicdn.com/dt/op-tools/include.js";                               file="op-tools-include.js";           dir=$jsDir; dl="https://o.alicdn.com/dt/op-tools/include.js" }
    @{ key="dev.o.alicdn.com/dt/op-tools/include.js";                           file="op-tools-include.js";           dir=$jsDir }
    @{ key="o.alicdn.com/ly/jycm-warehouse-cloud/include.js";                   file="jycm-warehouse-cloud-include.js"; dir=$jsDir }
    @{ key="o.alicdn.com/ly/jycm-warehouse-cloud/main.js";                      file="jycm-warehouse-cloud-main.js";  dir=$jsDir }
    @{ key="o.alicdn.com/qn/qn-survey-ui-overlay/index.js";                     file="qn-survey-ui-overlay.index.js"; dir=$jsDir }
    @{ key="o.alicdn.com/tbpc/securitySDK/securitySDK.umd.js";                  file="securitySDK.umd.js";            dir=$jsDir }
    @{ key="dev.o.alicdn.com/tbpc/securitySDK/securitySDK.umd.js";              file="securitySDK.umd.js";            dir=$jsDir }
    # CSS files loaded dynamically
    @{ key="o.alicdn.com/ly/jycm-warehouse-cloud/main.css";                     file="jycm-warehouse-cloud-main.css"; dir=$cssDir }
    # hudong data
    @{ key="hudong.alicdn.com/api/data/v2/";                                     file="hudong-data.js";                dir=$jsDir; dl="https://hudong.alicdn.com/api/data/v2/4ee64d745b6c4d40a3b7af04c4ca23b3.js" }
    # Fonts (already in assets/fonts/ - just need patching in CSS/JS)
    @{ key="at.alicdn.com/t/font_148784_v4ggb6wrjmkotj4i.eot";                 file="font_148784_v4ggb6wrjmkotj4i.eot"; dir=$fontsDir }
    @{ key="at.alicdn.com/t/font_148784_v4ggb6wrjmkotj4i.ttf";                 file="font_148784_v4ggb6wrjmkotj4i.ttf"; dir=$fontsDir }
    @{ key="at.alicdn.com/t/font_148784_v4ggb6wrjmkotj4i.woff";                file="font_148784_v4ggb6wrjmkotj4i.woff"; dir=$fontsDir }
    # Images
    @{ key="newimg88.b0.upaiyun.com/newimg88/2014/09/ellipsis_bg.png";          file="ellipsis_bg.png";               dir=$imgDir; dl="http://newimg88.b0.upaiyun.com/newimg88/2014/09/ellipsis_bg.png" }
    # Dynamic config stubs
    @{ key="bdc.alibabachengdun.com/wcfg.js";                                   file="bdc-wcfg.js";                   dir=$jsDir; stub="(function(){window.BXSS_WEB_CFG=window.BXSS_WEB_CFG||{};})();" }
    @{ key="umdc.taobao.com/wcfg.js";                                           file="umdc-taobao-wcfg.js";           dir=$jsDir; stub="(function(){window.BXSS_WEB_CFG=window.BXSS_WEB_CFG||{};})();" }
    @{ key="umdc.tmall.com/wcfg.js";                                            file="umdc-tmall-wcfg.js";            dir=$jsDir; stub="(function(){window.BXSS_WEB_CFG=window.BXSS_WEB_CFG||{};})();" }
)

# ── Phase 1: Download or create stub ──
Write-Host "`n=== Phase 1: Download/stub assets ===`n"
foreach ($e in $entries) {
    $dest = "$($e.dir)\$($e.file)"
    if ($e.ContainsKey('stub')) {
        Make-Stub $dest $e.stub
    } elseif ($e.ContainsKey('dl')) {
        $null = Download-Asset $e.dl $dest
    }
    # else: already exists locally, no download needed
}

# ── Phase 2: Patch all JS and CSS files ──
Write-Host "`n=== Phase 2: Patch references in JS/CSS files ===`n"

$allFiles = @(Get-ChildItem "$jsDir\*.js" -File) + @(Get-ChildItem "$cssDir\*.css" -File)
$patchCount = 0

foreach ($file in $allFiles) {
    $isCss = $file.Extension -eq '.css'
    $content = [IO.File]::ReadAllText($file.FullName)
    $original = $content
    $changed = $false

    foreach ($e in $entries) {
        $fname = $e.file
        $fdir  = $e.dir

        # Determine correct local path based on file type context
        if ($fdir -eq $jsDir) {
            $localPath = if ($isCss) { "../js/$fname" }    else { "assets/js/$fname" }
        } elseif ($fdir -eq $cssDir) {
            $localPath = if ($isCss) { $fname }            else { "assets/css/$fname" }
        } elseif ($fdir -eq $fontsDir) {
            $localPath = if ($isCss) { "../fonts/$fname" } else { "assets/fonts/$fname" }
        } elseif ($fdir -eq $imgDir) {
            $localPath = if ($isCss) { "../img/$fname" }   else { "assets/img/$fname" }
        } else {
            $localPath = "assets/$fname"
        }

        # Skip if local path already present
        if ($content.Contains($localPath)) { continue }

        # Build flexible regex: optional (https:)? then // then domain+path key, then optional ?query or ,extra
        $escapedKey = [regex]::Escape($e.key)
        # Match key, then optionally: more path chars (for prefix-only keys), then optional ?/# query
        $pattern = "(?:https?:)?//$escapedKey[^\s`"'``\)>]*"

        $matches = [regex]::Matches($content, $pattern)
        if ($matches.Count -gt 0) {
            $content = [regex]::Replace($content, $pattern, $localPath)
            $changed = $true
            Write-Host "  Patched $($matches.Count)x [$($e.key)] → [$localPath] in $($file.Name)"
        }
    }

    if ($changed) {
        [IO.File]::WriteAllText($file.FullName, $content, [System.Text.Encoding]::UTF8)
        $patchCount++
    }
}

Write-Host "`nPatched $patchCount files total."

# ── Phase 3: Verify ──
Write-Host "`n=== Phase 3: Verify remaining remote JS/CSS URLs ===`n"
$domains = @("g\.alicdn\.com", "o\.alicdn\.com", "d\.alicdn\.com", "at\.alicdn\.com",
             "hudong\.alicdn\.com", "g-assets\.daily\.taobao\.net", "newimg88\.b0\.upaiyun\.com",
             "bdc\.alibabachengdun\.com", "umdc\.taobao\.com", "umdc\.tmall\.com")
$domainPattern = ($domains -join "|")
$remaining = 0
foreach ($file in $allFiles) {
    $hits = Select-String -Path $file.FullName -Pattern $domainPattern -AllMatches
    if ($hits) {
        $remaining += $hits.Count
        Write-Host "  REMAIN $($file.Name): $($hits.Count) hits"
    }
}
if ($remaining -eq 0) {
    Write-Host "SUCCESS: No remaining remote CDN references in JS/CSS files!"
} else {
    Write-Host "WARNING: $remaining remote CDN references remain."
}
