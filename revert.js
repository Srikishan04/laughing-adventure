const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'style.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

cssContent = cssContent.replace(/--black-900: #0B0D17;/g, '--black-900: #050505;');
cssContent = cssContent.replace(/--black-800: #0F1523;/g, '--black-800: #0B0B0B;');
cssContent = cssContent.replace(/--black-700: #151A2C;/g, '--black-700: #121212;');
cssContent = cssContent.replace(/--black-600: #1E243B;/g, '--black-600: #1A1A1A;');

cssContent = cssContent.replace(/--purple-500: #BD00FF;/g, '--red-500: #FF2A2A;');
cssContent = cssContent.replace(/--purple-600: #9333EA;/g, '--red-600: #E31212;');
cssContent = cssContent.replace(/--purple-700: #7E22CE;/g, '--red-700: #B50F0F;');
cssContent = cssContent.replace(/--purple-800: #6B21A8;/g, '--red-800: #6D0A0A;');

cssContent = cssContent.replace(/--cyan-500: #00F0FF;/g, '--green-500: #25FF6A;');
cssContent = cssContent.replace(/--cyan-600: #06B6D4;/g, '--green-600: #12D452;');
cssContent = cssContent.replace(/--cyan-700: #0891B2;/g, '--green-700: #0E8F3A;');
cssContent = cssContent.replace(/--cyan-800: #164E63;/g, '--green-800: #0A5B26;');

cssContent = cssContent.replace(/var\(--purple-/g, 'var(--red-');
cssContent = cssContent.replace(/var\(--cyan-/g, 'var(--green-');

cssContent = cssContent.replace(/rgba\(0, 240, 255,/g, 'rgba(37, 255, 106,'); 
cssContent = cssContent.replace(/rgba\(189, 0, 255,/g, 'rgba(227, 18, 18,'); 
cssContent = cssContent.replace(/rgba\(126, 34, 206,/g, 'rgba(109, 10, 10,');

cssContent = cssContent.replace(/--font-primary: 'Outfit', sans-serif;/g, "--font-primary: 'Clash Display', sans-serif;");
cssContent = cssContent.replace(/--font-accent: 'Alex Brush', cursive;/g, "--font-accent: 'Edwardian Script ITC', 'Brush Script MT', cursive;");

fs.writeFileSync(cssPath, cssContent);

const htmlPath = path.join(__dirname, 'index.html');
let htmlContent = fs.readFileSync(htmlPath, 'utf8');

htmlContent = htmlContent.replace(/<!-- Google Fonts for Outfit and Alex Brush -->[\s\S]*?<link\s*href="https:\/\/fonts\.googleapis\.com\/css2\?family=Alex\+Brush&family=Outfit:wght@200;400;500;600;700;800&display=swap"\s*rel="stylesheet">/, '<!-- Fontshare API for Clash Display -->\n  <link href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap" rel="stylesheet">');

htmlContent = htmlContent.replace(/<h1 class="intro-heading glowing-edges">Exploring, experimenting,<br>and figuring things out as I go\.<\/h1>/, '<h1 class="intro-heading glowing-edges">I love to mix things up.</h1>');
htmlContent = htmlContent.replace(/Let’s build something cool\./, 'Let’s build something bold.');
fs.writeFileSync(htmlPath, htmlContent);

console.log('Reverted successfully.');
