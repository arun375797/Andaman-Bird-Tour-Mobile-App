const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('07 Nights');
console.log(js.substring(idx - 100, idx + 500));
