const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

// Find export line at end
const exportIdx = js.lastIndexOf('export{');
console.log('export:', js.substring(exportIdx, exportIdx + 500));

// Find birds array - search for endemic category
const endemicIdx = js.indexOf('category:`endemic`');
console.log('\nendemic bird:', js.substring(endemicIdx - 200, endemicIdx + 300));

// Find gallery array y=
const galExport = js.match(/,y=\[/);
const yIdx = js.indexOf(',y=[');
console.log('\ny gallery:', yIdx, js.substring(yIdx, yIdx + 800));

// Multi-day tours - search Me= or similar
['Me=[','Fe=[','Le=[','multiDay','05-nights','great-nicobar'].forEach(s => {
  const i = js.indexOf(s);
  if (i >= 0) console.log('\n', s, ':', js.substring(i, i+400));
});

// FAQ array
const faqIdx = js.indexOf('question:`When is the best');
console.log('\nfaq:', js.substring(faqIdx - 50, faqIdx + 1200));

// Full De array length - also find if only 3 items
const de = js.match(/De=\[([\s\S]*?)\],ke=\[/);
if (de) {
  const paths = [...de[1].matchAll(/path:`([^`]+)`/g)].map(m => m[1]);
  console.log('\nDe tour paths:', paths);
}

// Export N reviews fully
const nMatch = js.match(/N=\[([\s\S]*?)\],/);
if (nMatch) {
  const names = [...nMatch[1].matchAll(/name:`([^`]+)`/g)].map(m => m[1]);
  console.log('\nReview names:', names);
}
