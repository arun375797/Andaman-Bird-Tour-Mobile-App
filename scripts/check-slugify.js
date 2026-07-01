const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const dIdx = js.indexOf('function D(');
console.log(js.substring(dIdx, dIdx + 200));

function slugifyName(name) {
  return name
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

console.log('test', slugifyName('Andaman Wood Pigeon'));
console.log('test2', slugifyName('Beach Thick-knee'));
