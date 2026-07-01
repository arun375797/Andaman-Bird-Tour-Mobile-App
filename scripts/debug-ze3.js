const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const zeStart = js.indexOf('ze=[{src:A(`home/hero/forest-birding.jpg`)');
let depth = 0;
const from = js.indexOf('[', zeStart);
for (let i = from; i < js.length; i++) {
  if (js[i] === '[') depth++;
  else if (js[i] === ']') {
    depth--;
    if (depth === 0) {
      console.log('end at', i, js.substring(i, i + 30));
      break;
    }
  }
}
