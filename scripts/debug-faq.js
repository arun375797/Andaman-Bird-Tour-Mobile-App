const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('Ae=[{question:');
console.log('idx', idx);
console.log(js.substring(idx, idx + 100));
const end = js.indexOf('],Oe=[', idx);
console.log('end', end, js.substring(end, end+20));
