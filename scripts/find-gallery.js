const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
// export y as K - find y=[ with gallery items
const exportLine = js.slice(js.lastIndexOf('export{'));
const yIdx = js.indexOf(',y=[');
console.log('y idx', yIdx);
if (yIdx >= 0) console.log(js.substring(yIdx, yIdx + 1200));

// Also check ze for home gallery (already have)
const zeIdx = js.indexOf('ze=[');
console.log('\nze len', js.substring(zeIdx, zeIdx+200));
