const fs = require('fs');
const files = [
  'album.html', 'artworks.html', 'branding-ethnic.html', 'branding-logo.html', 
  'branding.html', 'index.html', 'live_index.html', 'ux-sip.html', 
  'ux-stuart.html', 'ux.html', 'video.html'
];
files.forEach(file => {
  if (fs.existsSync(file)) {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/href="assets\/images\/logo\.png"/g, 'href="assets/images/logo 2.png"');
    fs.writeFileSync(file, content);
  }
});
console.log('Favicon replaced successfully.');
