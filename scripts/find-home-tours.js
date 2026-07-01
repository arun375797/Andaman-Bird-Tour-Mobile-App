const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('05 Nights & 06 Days');
console.log(js.substring(idx - 300, idx + 1200));
