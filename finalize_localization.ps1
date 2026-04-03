$ErrorActionPreference = "SilentlyContinue"
$baseDir = "d:\Whale\taobao.com"
$jsDir = Join-Path $baseDir "assets\js"
$cssDir = Join-Path $baseDir "assets\css"
$imgDir = Join-Path $baseDir "assets\img"
$fontsDir = Join-Path $baseDir "assets\fonts"

Write-Host "========================================"
Write-Host "Phase 1: Fix Baxia SDK corruption patterns"
Write-Host "========================================"

# Fix "assets/img/xxx.png//service-url" pattern across all JS files
$allJsCss = (Get-ChildItem $jsDir -Filter "*.js") + (Get-ChildItem $cssDir -Filter "*.css")
$fixedCount = 0
foreach ($f in $allJsCss) {
    $content = [IO.File]::ReadAllText($f.FullName)
    $original = $content
    # Pattern: assets/img/filename.ext// followed by any URL
    $content = [regex]::Replace($content, 'assets/img/[^\s"''`\)>\x00]+\.(png|jpg|jpeg|gif|svg|webp)(//)([^\s"''`\)>\x00]+)', {
        param($match)
        # Extract the service URL after //
        $serviceUrl = $match.Groups[3].Value
        # If it starts with a known CDN/service, just use //
        if ($serviceUrl -match '^(fourier\.taobao\.com|g\.alicdn\.com|bdc\.alibabachengdun\.com|hz[-a-z.]*aliexpress\.com)') {
            return "//" + $serviceUrl
        }
        return "//" + $serviceUrl
    })
    if ($content -ne $original) {
        [IO.File]::WriteAllText($f.FullName, $content)
        $fixedCount++
        Write-Host "  Fixed: $($f.Name)"
    }
}
Write-Host "  Fixed corruption in $fixedCount files"

Write-Host "`n========================================"
Write-Host "Phase 2: Download missing fonts"
Write-Host "========================================"

$fontDownloads = @(
    @{ url="https://at.alicdn.com/t/font_skgl4wg07pgv6lxr.woff"; dest=Join-Path $fontsDir "font_skgl4wg07pgv6lxr.woff" },
    @{ url="https://at.alicdn.com/t/font_skgl4wg07pgv6lxr.ttf";  dest=Join-Path $fontsDir "font_skgl4wg07pgv6lxr.ttf" },
    @{ url="https://at.alicdn.com/t/font_1442201118_5768895.eot";  dest=Join-Path $fontsDir "font_1442201118_5768895.eot" },
    @{ url="https://at.alicdn.com/t/font_1442201118_5768895.woff"; dest=Join-Path $fontsDir "font_1442201118_5768895.woff" },
    @{ url="https://at.alicdn.com/t/font_1442201118_5768895.ttf";  dest=Join-Path $fontsDir "font_1442201118_5768895.ttf" },
    @{ url="https://at.alicdn.com/t/font_1442201118_5768895.svg";  dest=Join-Path $fontsDir "font_1442201118_5768895.svg" }
)

foreach ($item in $fontDownloads) {
    if (Test-Path $item.dest) {
        Write-Host "  Exists: $($item.dest)"
        continue
    }
    try {
        Write-Host "  Downloading: $($item.url)"
        Invoke-WebRequest -Uri $item.url -OutFile $item.dest -TimeoutSec 30 -UseBasicParsing
        if (Test-Path $item.dest) {
            $size = (Get-Item $item.dest).Length
            Write-Host "  Success: $([math]::Round($size/1024,1)) KB"
        } else {
            Write-Host "  Failed: Empty file"
        }
    } catch {
        Write-Host "  Failed: $_"
    }
}

Write-Host "`n========================================"
Write-Host "Phase 3: Download missing ncpc close image"
Write-Host "========================================"

$closeImg = Join-Path $imgDir "ncpc-close.png"
if (-not (Test-Path $closeImg)) {
    try {
        Write-Host "  Downloading: ncpc close image"
        Invoke-WebRequest -Uri "https://g.alicdn.com/sd/ncpc/images/close.png" -OutFile $closeImg -TimeoutSec 30 -UseBasicParsing
        if (Test-Path $closeImg) {
            Write-Host "  Success: $([math]::Round((Get-Item $closeImg).Length/1024,1)) KB"
        }
    } catch {
        Write-Host "  Failed: $_"
    }
} else {
    Write-Host "  Exists: ncpc-close.png"
}

Write-Host "`n========================================"
Write-Host "Phase 4: Download op-tools main.js and main.css"
Write-Host "========================================"

$opDownloads = @(
    @{ url="https://o.alicdn.com/dt/op-tools/main.js";  dest=Join-Path $jsDir "op-tools-main.js" },
    @{ url="https://o.alicdn.com/dt/op-tools/main.css"; dest=Join-Path $cssDir "op-tools-main.css" }
)

foreach ($item in $opDownloads) {
    try {
        Write-Host "  Downloading: $($item.url)"
        Invoke-WebRequest -Uri $item.url -OutFile $item.dest -TimeoutSec 30 -UseBasicParsing
        if (Test-Path $item.dest) {
            Write-Host "  Success: $([math]::Round((Get-Item $item.dest).Length/1024,1)) KB"
        }
    } catch {
        Write-Host "  Failed: $_"
    }
}

Write-Host "`n========================================"
Write-Host "Phase 5: Download lottie JSON files"
Write-Host "========================================"

$lottieDownloads = @(
    @{ url="https://g.alicdn.com/ani-assets/8926c7d4c284d496cc5d70fc12a64bc5/0.0.1/lottie.json"; dest=Join-Path $baseDir "assets\lottie-8926c7d4.json" },
    @{ url="https://g.alicdn.com/ani-assets/ac345f86e1cffe885a2ecf3ea7d7676a/0.0.1/lottie.json"; dest=Join-Path $baseDir "assets\lottie-ac345f86.json" }
)

foreach ($item in $lottieDownloads) {
    try {
        Write-Host "  Downloading: $($item.url)"
        Invoke-WebRequest -Uri $item.url -OutFile $item.dest -TimeoutSec 30 -UseBasicParsing
        if (Test-Path $item.dest) {
            Write-Host "  Success: $([math]::Round((Get-Item $item.dest).Length/1024,1)) KB"
        }
    } catch {
        Write-Host "  Failed: $_"
    }
}

Write-Host "`n========================================"
Write-Host "Phase 6: Patch remaining remote URLs to local paths"
Write-Host "========================================"

# Helper function to patch files
function Patch-File {
    param([string]$filePath, [hashtable]$replacements)
    if (-not (Test-Path $filePath)) { return }
    $content = [IO.File]::ReadAllText($filePath)
    $original = $content
    foreach ($key in $replacements.Keys) {
        $pattern = [regex]::Escape($key)
        $content = $content -replace $pattern, $replacements[$key]
    }
    if ($content -ne $original) {
        [IO.File]::WriteAllText($filePath, $content)
        Write-Host "  Patched: $filePath"
    }
}

# 6.1: Fix nch5.index.js font URLs with \' escaping
Write-Host "  Fixing nch5.index.js font URLs..."
$nch5File = Join-Path $jsDir "nch5.index.js"
if (Test-Path $nch5File) {
    $c = [IO.File]::ReadAllText($nch5File)
    $c = $c -replace [regex]::Escape("url('\/\/at.alicdn.com\/t\/font_skgl4wg07pgv6lxr.eot'"), "url('assets\/fonts\/font_skgl4wg07pgv6lxr.eot'"
    $c = $c -replace [regex]::Escape("url('\/\/at.alicdn.com\/t\/font_skgl4wg07pgv6lxr.woff'"), "url('assets\/fonts\/font_skgl4wg07pgv6lxr.woff'"
    $c = $c -replace [regex]::Escape("url('\/\/at.alicdn.com\/t\/font_skgl4wg07pgv6lxr.ttf'"), "url('assets\/fonts\/font_skgl4wg07pgv6lxr.ttf'"
    # Also try with escaped quotes
    $c = $c -replace "at\.alicdn\.com\/t\/font_skgl4wg07pgv6lxr\.eot", "assets/fonts/font_skgl4wg07pgv6lxr.eot"
    $c = $c -replace "at\.alicdn\.com\/t\/font_skgl4wg07pgv6lxr\.woff", "assets/fonts/font_skgl4wg07pgv6lxr.woff"
    $c = $c -replace "at\.alicdn\.com\/t\/font_skgl4wg07pgv6lxr\.ttf", "assets/fonts/font_skgl4wg07pgv6lxr.ttf"
    [IO.File]::WriteAllText($nch5File, $c)
    Write-Host "    Done"
}

# 6.2: Fix ncpc.js font/image URLs
Write-Host "  Fixing ncpc.js..."
$ncpcFile = Join-Path $jsDir "ncpc.js"
if (Test-Path $ncpcFile) {
    $c = [IO.File]::ReadAllText($ncpcFile)
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/nc\.css", "assets/css/ncpc.css"
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/images\/", "assets/img/ncpc-"
    $c = $c -replace "aeis\.alicdn\.com\/AWSC\/AWSC\/awsc\.js", "assets/js/awsc.js"
    [IO.File]::WriteAllText($ncpcFile, $c)
    Write-Host "    Done"
}

# 6.3: Fix ncpc.css font/image URLs
Write-Host "  Fixing ncpc.css..."
$ncpcCssFile = Join-Path $cssDir "ncpc.css"
if (Test-Path $ncpcCssFile) {
    $c = [IO.File]::ReadAllText($ncpcCssFile)
    $c = $c -replace "at\.alicdn\.com\/t\/font_1442201118_5768895\.eot\?#iefix", "assets/fonts/font_1442201118_5768895.eot"
    $c = $c -replace "at\.alicdn\.com\/t\/font_1442201118_5768895\.eot", "assets/fonts/font_1442201118_5768895.eot"
    $c = $c -replace "at\.alicdn\.com\/t\/font_1442201118_5768895\.woff", "assets/fonts/font_1442201118_5768895.woff"
    $c = $c -replace "at\.alicdn\.com\/t\/font_1442201118_5768895\.ttf", "assets/fonts/font_1442201118_5768895.ttf"
    $c = $c -replace "at\.alicdn\.com\/t\/font_1442201118_5768895\.svg#iconfont", "assets/fonts/font_1442201118_5768895.svg"
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/images\/checkcode\.png", "assets/img/ncpc-checkcode.png"
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/images\/close\.png", "assets/img/ncpc-close.png"
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/images\/hand\.png", "assets/img/ncpc-hand.png"
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/images\/no\.png", "assets/img/ncpc-no.png"
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/images\/rt\.png", "assets/img/ncpc-rt.png"
    $c = $c -replace "g\.alicdn\.com\/sd\/ncpc\/images\/yes\.png", "assets/img/ncpc-yes.png"
    [IO.File]::WriteAllText($ncpcCssFile, $c)
    Write-Host "    Done"
}

# 6.4: Fix op-tools-include.js
Write-Host "  Fixing op-tools-include.js..."
$opInclude = Join-Path $jsDir "op-tools-include.js"
if (Test-Path $opInclude) {
    $c = [IO.File]::ReadAllText($opInclude)
    $c = $c -replace "o\.alicdn\.com\/dt\/op-tools\/main\.js", "assets/js/op-tools-main.js"
    $c = $c -replace "dev\.o\.alicdn\.com\/dt\/op-tools\/main\.js", "assets/js/op-tools-main.js"
    $c = $c -replace "o\.alicdn\.com\/dt\/op-tools\/main\.css", "assets/css/op-tools-main.css"
    $c = $c -replace "dev\.o\.alicdn\.com\/dt\/op-tools\/main\.css", "assets/css/op-tools-main.css"
    [IO.File]::WriteAllText($opInclude, $c)
    Write-Host "    Done"
}

# 6.5: Fix ai-data-agent.index.js lottie URLs
Write-Host "  Fixing ai-data-agent.index.js..."
$aiAgent = Join-Path $jsDir "ai-data-agent.index.js"
if (Test-Path $aiAgent) {
    $c = [IO.File]::ReadAllText($aiAgent)
    $c = $c -replace "g\.alicdn\.com\/ani-assets\/8926c7d4c284d496cc5d70fc12a64bc5\/0\.0\.1\/lottie\.json", "assets/lottie-8926c7d4.json"
    $c = $c -replace "g\.alicdn\.com\/ani-assets\/ac345f86e1cffe885a2ecf3ea7d7676a\/0\.0\.1\/lottie\.json", "assets/lottie-ac345f86.json"
    [IO.File]::WriteAllText($aiAgent, $c)
    Write-Host "    Done"
}

# 6.6: Fix crm-include.js
Write-Host "  Fixing crm-include.js..."
$crmInclude = Join-Path $jsDir "crm-include.js"
if (Test-Path $crmInclude) {
    $c = [IO.File]::ReadAllText($crmInclude)
    $c = $c -replace "tce\.alicdn\.com\/api\/data\.htm\?ids=", "assets/js/tce-data.html?"
    [IO.File]::WriteAllText($crmInclude, $c)
    Write-Host "    Done"
}

# 6.7: Fix apush.bundle.js
Write-Host "  Fixing apush.bundle.js..."
$apushFile = Join-Path $jsDir "apush.bundle.js"
if (Test-Path $apushFile) {
    $c = [IO.File]::ReadAllText($apushFile)
    $c = $c -replace "style\.aliexpress\.com\/flvplayer\/websocketmaininsecure\.swf", "assets/js/websocketmaininsecure.swf"
    [IO.File]::WriteAllText($apushFile, $c)
    Write-Host "    Done"
}

# 6.8: Fix op-tools-main.js images
Write-Host "  Fixing op-tools-main.js images..."
$opMain = Join-Path $jsDir "op-tools-main.js"
if (Test-Path $opMain) {
    $c = [IO.File]::ReadAllText($opMain)
    $imgUrls = @(
        "https://img.alicdn.com/imgextra/i2/O1CN01QcgDct29KUv1JdQ90_!!6000000008049-2-tps-1024-1024.png",
        "https://img.alicdn.com/imgextra/i3/O1CN01x2mwVt1s2m8UbXi9L_!!6000000005709-55-tps-32-32.svg",
        "https://img.alicdn.com/imgextra/i4/O1CN01lBomB01po05mU1DTH_!!6000000005406-2-tps-128-128.png",
        "https://img.alicdn.com/imgextra/i4/O1CN01qX9seu1QyeuysOgQY_!!6000000002045-2-tps-128-128.png",
        "https://img.alicdn.com/imgextra/i4/O1CN01UclobX1vr6TIkmQRO_!!6000000006225-2-tps-128-128.png"
    )
    foreach ($url in $imgUrls) {
        $fileName = [regex]::Match($url, "(O1CN01[^!_]+[^_])").Value
        if ($fileName) {
            $localPath = "assets/img/$fileName"
            $escapedUrl = [regex]::Escape($url)
            $c = $c -replace $escapedUrl, $localPath
        }
    }
    [IO.File]::WriteAllText($opMain, $c)
    Write-Host "    Done"
}

Write-Host "`n========================================"
Write-Host "Phase 7: Download additional images"
Write-Host "========================================"

$additionalImages = @(
    @{ url="https://img.alicdn.com/imgextra/i2/O1CN01QcgDct29KUv1JdQ90_!!6000000008049-2-tps-1024-1024.png"; dest="O1CN01QcgDct29KUv1JdQ90_!!6000000008049-2-tps-1024-1024.png" },
    @{ url="https://img.alicdn.com/imgextra/i3/O1CN01x2mwVt1s2m8UbXi9L_!!6000000005709-55-tps-32-32.svg"; dest="O1CN01x2mwVt1s2m8UbXi9L_!!6000000005709-55-tps-32-32.svg" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01lBomB01po05mU1DTH_!!6000000005406-2-tps-128-128.png"; dest="O1CN01lBomB01po05mU1DTH_!!6000000005406-2-tps-128-128.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01qX9seu1QyeuysOgQY_!!6000000002045-2-tps-128-128.png"; dest="O1CN01qX9seu1QyeuysOgQY_!!6000000002045-2-tps-128-128.png" },
    @{ url="https://img.alicdn.com/imgextra/i4/O1CN01UclobX1vr6TIkmQRO_!!6000000006225-2-tps-128-128.png"; dest="O1CN01UclobX1vr6TIkmQRO_!!6000000006225-2-tps-128-128.png" }
)

foreach ($item in $additionalImages) {
    $destPath = Join-Path $imgDir $item.dest
    if (Test-Path $destPath) {
        Write-Host "  Exists: $($item.dest)"
        continue
    }
    try {
        Write-Host "  Downloading: $($item.dest)"
        Invoke-WebRequest -Uri $item.url -OutFile $destPath -TimeoutSec 30 -UseBasicParsing
        if (Test-Path $destPath) {
            Write-Host "  Success: $([math]::Round((Get-Item $destPath).Length/1024,1)) KB"
        }
    } catch {
        Write-Host "  Failed: $_"
    }
}

Write-Host "`n========================================"
Write-Host "Complete!"
Write-Host "========================================"
