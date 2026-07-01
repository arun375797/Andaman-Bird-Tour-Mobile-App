const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

['Ne=[{id:', 'Je=[{id:', 'Qe=[', 'pages.about', 'pages.tripReport', 'pages.accommodation', 'pages.ferry'].forEach(m => {
  const i = js.indexOf(m);
  if (i >= 0) console.log('\n===', m, '===\n', js.substring(i, i + 1200));
});
