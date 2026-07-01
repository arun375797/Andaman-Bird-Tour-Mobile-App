const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('Ae=[{question:');
console.log(js.substring(idx + 3700, idx + 3850));
