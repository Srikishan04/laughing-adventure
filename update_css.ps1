$path = "c:\Users\sriki\Kishan's stuff\Portfolio\style.css"
$content = Get-Content -Raw -Path $path

$content = $content -replace '--black-900: #050505;', '--black-900: #0B0D17;'
$content = $content -replace '--black-800: #0B0B0B;', '--black-800: #0F1523;'
$content = $content -replace '--black-700: #121212;', '--black-700: #151A2C;'
$content = $content -replace '--black-600: #1A1A1A;', '--black-600: #1E243B;'

$content = $content -replace '--red-500: #FF2A2A;', '--purple-500: #BD00FF;'
$content = $content -replace '--red-600: #E31212;', '--purple-600: #9333EA;'
$content = $content -replace '--red-700: #B50F0F;', '--purple-700: #7E22CE;'
$content = $content -replace '--red-800: #6D0A0A;', '--purple-800: #6B21A8;'

$content = $content -replace '--green-500: #25FF6A;', '--cyan-500: #00F0FF;'
$content = $content -replace '--green-600: #12D452;', '--cyan-600: #06B6D4;'
$content = $content -replace '--green-700: #0E8F3A;', '--cyan-700: #0891B2;'
$content = $content -replace '--green-800: #0A5B26;', '--cyan-800: #164E63;'

$content = $content -replace 'var\(--red-', 'var(--purple-'
$content = $content -replace 'var\(--green-', 'var(--cyan-'

$content = $content -replace 'rgba\(37, 255, 106,', 'rgba(0, 240, 255,'
$content = $content -replace 'rgba\(227, 18, 18,', 'rgba(189, 0, 255,'
$content = $content -replace 'rgba\(109, 10, 10,', 'rgba(126, 34, 206,'

$content = $content -replace "--font-primary: 'Clash Display', sans-serif;", "--font-primary: 'Outfit', sans-serif;"
$content = $content -replace "--font-accent: 'Edwardian Script ITC', 'Brush Script MT', cursive;", "--font-accent: 'Alex Brush', cursive;"

Set-Content -Path $path -Value $content -NoNewline
