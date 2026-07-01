const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

const mapIdx = js.indexOf('ve=new Map(k.map');
console.log('k definition:', js.substring(mapIdx - 120, mapIdx + 80));

['fe=[', 'pe=[', 'me=[', 'he=[', 'k=['].forEach(marker => {
  const idx = js.indexOf(marker);
  if (idx >= 0 && idx < mapIdx) {
    console.log('\n', marker, 'at', idx, js.substring(idx, idx + 300));
  }
});

// Fix tours - replace j("...") pattern
const deStart = js.indexOf('De=[');
const deEnd = js.indexOf('],ke=[');
const deRaw = js.slice(deStart + 3, deEnd + 1);
const fixed = deRaw
  .replace(/\bj\(`([^`]+)`\)/g, '"$1"')
  .replace(/\bj\("([^"]+)"\)/g, '"$1"')
  .replace(/\bA\(`([^`]+)`\)/g, '"$1"')
  .replace(/`((?:\\.|[^`\\])*)`/g, (_, c) => JSON.stringify(c))
  .replace(/(\{|,)([a-zA-Z_$][\w$]*):/g, '$1"$2":')
  .replace(/,\s*]/g, ']')
  .replace(/,\s*}/g, '}');
try {
  const tours = JSON.parse(fixed);
  console.log('\nParsed tours:', tours.length, tours.map(t => t.path));
} catch (e) {
  console.log('\nTours parse error:', e.message);
  console.log(fixed.slice(0, 500));
}
