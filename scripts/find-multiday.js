const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('05-nights-south-andaman-bird-tour');
console.log('context:', js.substring(idx - 400, idx + 800));

// Find Me= or multi day tour objects
['Me=[','Ne=[','qe=[','multiDay'].forEach(m => {
  const i = js.indexOf(m);
  if (i >= 0) console.log('\n', m, js.substring(i, i+300));
});
