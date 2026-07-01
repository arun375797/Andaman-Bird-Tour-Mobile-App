const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('je=[{title:`Endemic Birds`');
console.log(js.substring(idx, idx + 1500));

// ferry routes u=
const uIdx = js.indexOf('u=[{id:');
console.log('\n\nFERRY u:', js.substring(uIdx, uIdx + 800));
