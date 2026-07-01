const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
['Be={','Te={','He={','We={','Xe={','Ye={'].forEach(m => {
  const i = js.indexOf(m);
  if (i >= 0) console.log('\n', m, '\n', js.substring(i, i + 600));
});
