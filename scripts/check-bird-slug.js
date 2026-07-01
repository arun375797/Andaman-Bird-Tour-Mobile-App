const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const oIdx = js.indexOf('function O(');
console.log(js.substring(oIdx, oIdx + 400));

// sample bird entries - look for slug field inside object
const feStart = js.indexOf('fe=[O(');
console.log('\nfe sample:', js.substring(feStart, feStart + 800));
