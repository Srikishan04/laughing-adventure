$files = Get-ChildItem -Path "c:\Users\sriki\Kishan's stuff\Portfolio\*.html" -Exclude "index.html"

foreach ($file in $files) {
    $content = Get-Content -Raw -Path $file.FullName
    
    # Replace Fonts
    $content = $content -replace '<!-- Fontshare API for Clash Display -->', '<!-- Google Fonts for Outfit and Alex Brush -->'
    $content = $content -replace '<link href="https://api.fontshare.com/v2/css\?f\[\]=clash-display@200,400,500,600,700&display=swap" rel="stylesheet">', '<link rel="preconnect" href="https://fonts.googleapis.com">`n  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`n  <link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Outfit:wght@200;400;500;600;700;800&display=swap" rel="stylesheet">'

    # Replace bold to cool in footer
    $content = $content -replace "<h2 class=`"footer-title`">Let’s build something bold\.</h2>", "<h2 class=`"footer-title`">Let’s build something cool.</h2>"

    Set-Content -Path $file.FullName -Value $content -NoNewline
}
