const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'style.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');

// 1. Update :root variables
cssContent = cssContent.replace(/--black-900: #050505;/g, '--black-900: #0B0D17;');
cssContent = cssContent.replace(/--black-800: #0B0B0B;/g, '--black-800: #0F1523;');
cssContent = cssContent.replace(/--black-700: #121212;/g, '--black-700: #151A2C;');
cssContent = cssContent.replace(/--black-600: #1A1A1A;/g, '--black-600: #1E243B;');

// Replace Red with Purple
cssContent = cssContent.replace(/--red-500: #FF2A2A;/g, '--purple-500: #BD00FF;');
cssContent = cssContent.replace(/--red-600: #E31212;/g, '--purple-600: #9333EA;');
cssContent = cssContent.replace(/--red-700: #B50F0F;/g, '--purple-700: #7E22CE;');
cssContent = cssContent.replace(/--red-800: #6D0A0A;/g, '--purple-800: #6B21A8;');

// Replace Green with Cyan
cssContent = cssContent.replace(/--green-500: #25FF6A;/g, '--cyan-500: #00F0FF;');
cssContent = cssContent.replace(/--green-600: #12D452;/g, '--cyan-600: #06B6D4;');
cssContent = cssContent.replace(/--green-700: #0E8F3A;/g, '--cyan-700: #0891B2;');
cssContent = cssContent.replace(/--green-800: #0A5B26;/g, '--cyan-800: #164E63;');

// Replace variable usages
cssContent = cssContent.replace(/var\(--red-/g, 'var(--purple-');
cssContent = cssContent.replace(/var\(--green-/g, 'var(--cyan-');

// Replace specific RGBA glowing colors
cssContent = cssContent.replace(/rgba\(37, 255, 106,/g, 'rgba(0, 240, 255,'); // Cyan glow
cssContent = cssContent.replace(/rgba\(227, 18, 18,/g, 'rgba(189, 0, 255,'); // Purple glow
cssContent = cssContent.replace(/rgba\(109, 10, 10,/g, 'rgba(126, 34, 206,');

// Replace Font Families
cssContent = cssContent.replace(/--font-primary: 'Clash Display', sans-serif;/g, "--font-primary: 'Outfit', sans-serif;");
cssContent = cssContent.replace(/--font-accent: 'Edwardian Script ITC', 'Brush Script MT', cursive;/g, "--font-accent: 'Alex Brush', cursive;");

fs.writeFileSync(cssPath, cssContent);
console.log('CSS updated successfully.');
