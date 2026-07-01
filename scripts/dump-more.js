const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

function findArrayEnd(startIdx) {
  const from = js.indexOf('[', startIdx);
  let depth = 0;
  for (let i = from; i < js.length; i++) {
    if (js[i] === '[') depth++;
    else if (js[i] === ']') {
      depth--;
      if (depth === 0) return i + 1;
    }
  }
  return -1;
}

// n= about carousel - search export
const exportLine = js.match(/export\{[^}]+\}/);
console.log('exports sample:', exportLine?.[0]?.slice(0, 500));

// find n=[ with about images
const nIdx = js.indexOf('n=[A(`about/');
console.log('n about:', js.substring(nIdx, findArrayEnd(nIdx)));

// trip report hero a=
const aIdx = js.indexOf('a=[A(`trip-reports/');
if (aIdx < 0) {
  const alt = js.indexOf('Through our lens');
  console.log('trip intro', js.substring(alt - 200, alt + 300));
}

// accommodation intro from chunk - search in bundle for accommodation page text
const accIdx = js.indexOf('Tour Base Camps');
console.log('acc', js.substring(accIdx - 100, accIdx + 400));

// full Je
const jeAccStart = js.indexOf('Je=[{id:`sea-lounge`');
console.log('\nFULL Je:\n', js.substring(jeAccStart, findArrayEnd(jeAccStart)));
