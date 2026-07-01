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

const neStart = js.indexOf('Ne=[{id:`TR-01`');
const neEnd = findArrayEnd(neStart);
console.log('Ne:', js.substring(neStart, neEnd).slice(-80));

const jeStart = js.indexOf('je=[{title:`Endemic Birds`');
const jeEnd = findArrayEnd(jeStart);
console.log('je len:', jeEnd - jeStart);

const xeStart = js.indexOf('Xe=[{id:`pb-havelock`');
const xeEnd = findArrayEnd(xeStart);
console.log('Xe len:', xeEnd - xeStart);

const jeAccStart = js.indexOf('Je=[{id:`sea-lounge`');
const jeAccEnd = findArrayEnd(jeAccStart);
console.log('Je len:', jeAccEnd - jeAccStart);

// legal - search Company Terms
const legalIdx = js.indexOf('Company Terms');
console.log('legal ctx:', js.substring(legalIdx - 200, legalIdx + 400));
