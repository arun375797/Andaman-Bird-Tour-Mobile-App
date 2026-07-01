const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
console.log('nicobar', (js.match(/O\(`endemic-nicobar`/g) || []).length);
console.log('andaman', (js.match(/O\(`endemic-andaman`/g) || []).length);
console.log('resident', (js.match(/O\(`resident`/g) || []).length);
console.log('migratory', (js.match(/O\(`migratory`/g) || []).length);
