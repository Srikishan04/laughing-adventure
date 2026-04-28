$cssPath = "c:\Users\sriki\Kishan's stuff\Portfolio\style.css"
$cssContent = Get-Content -Raw -Path $cssPath

$cssContent = $cssContent -replace '--black-900: #0B0D17;', '--black-900: #050505;'
$cssContent = $cssContent -replace '--black-800: #0F1523;', '--black-800: #0B0B0B;'
$cssContent = $cssContent -replace '--black-700: #151A2C;', '--black-700: #121212;'
$cssContent = $cssContent -replace '--black-600: #1E243B;', '--black-600: #1A1A1A;'

$cssContent = $cssContent -replace '--purple-500: #BD00FF;', '--red-500: #FF2A2A;'
$cssContent = $cssContent -replace '--purple-600: #9333EA;', '--red-600: #E31212;'
$cssContent = $cssContent -replace '--purple-700: #7E22CE;', '--red-700: #B50F0F;'
$cssContent = $cssContent -replace '--purple-800: #6B21A8;', '--red-800: #6D0A0A;'

$cssContent = $cssContent -replace '--cyan-500: #00F0FF;', '--green-500: #25FF6A;'
$cssContent = $cssContent -replace '--cyan-600: #06B6D4;', '--green-600: #12D452;'
$cssContent = $cssContent -replace '--cyan-700: #0891B2;', '--green-700: #0E8F3A;'
$cssContent = $cssContent -replace '--cyan-800: #164E63;', '--green-800: #0A5B26;'

$cssContent = $cssContent -replace 'var\(--purple-', 'var(--red-'
$cssContent = $cssContent -replace 'var\(--cyan-', 'var(--green-'

$cssContent = $cssContent -replace 'rgba\(\s*0,\s*240,\s*255,', 'rgba(37, 255, 106,'
$cssContent = $cssContent -replace 'rgba\(\s*189,\s*0,\s*255,', 'rgba(227, 18, 18,'
$cssContent = $cssContent -replace 'rgba\(\s*126,\s*34,\s*206,', 'rgba(109, 10, 10,'

$cssContent = $cssContent -replace "--font-primary: 'Outfit', sans-serif;", "--font-primary: 'Clash Display', sans-serif;"
$cssContent = $cssContent -replace "--font-accent: 'Alex Brush', cursive;", "--font-accent: 'Edwardian Script ITC', 'Brush Script MT', cursive;"

Set-Content -Path $cssPath -Value $cssContent -NoNewline


$htmlPath = "c:\Users\sriki\Kishan's stuff\Portfolio\index.html"
$htmlContent = Get-Content -Raw -Path $htmlPath

$htmlContent = $htmlContent -replace '<!-- Google Fonts for Outfit and Alex Brush -->\s*<link rel="preconnect" href="https://fonts\.googleapis\.com">\s*<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>\s*<link\s*href="https://fonts\.googleapis\.com/css2\?family=Alex\+Brush&family=Outfit:wght@200;400;500;600;700;800&display=swap"\s*rel="stylesheet">', '<!-- Fontshare API for Clash Display -->`n  <link href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap" rel="stylesheet">'

$htmlContent = $htmlContent -replace '<h1 class="intro-heading glowing-edges">Exploring, experimenting,<br>and figuring things out as I go\.</h1>', '<h1 class="intro-heading glowing-edges">I love to mix things up.</h1>'
$htmlContent = $htmlContent -replace "Let’s build something cool\.", "Let’s build something bold."

Set-Content -Path $htmlPath -Value $htmlContent -NoNewline

Write-Host "Reverted successfully."
