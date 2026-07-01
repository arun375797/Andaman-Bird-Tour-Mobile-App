const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

['Makruzz', 'Green Ocean', 'about/arun', 'pages.about', 'mission', 'vision'].forEach(k => {
  const i = js.indexOf(k);
  if (i >= 0) console.log('\n===', k, '===\n', js.substring(Math.max(0, i - 100), i + 500));
});

// find c array after Xe
const xeEnd = js.indexOf('Xe=[{id:`pb-havelock`');
const afterXe = js.substring(xeEnd, xeEnd + 2000);
console.log('\n=== after Xe ===\n', afterXe);
