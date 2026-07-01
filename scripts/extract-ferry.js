const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
['Xe=[', 'p=[{id:', 'ferry/port', 'Neil Island'].forEach(m => {
  const i = js.indexOf(m);
  if (i >= 0) console.log('\n', m, js.substring(i, i + 600));
});
