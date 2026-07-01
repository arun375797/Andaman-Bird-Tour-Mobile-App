const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('ze=[{src:');
console.log('ze idx', idx);
console.log(js.substring(idx + 800, idx + 900));
