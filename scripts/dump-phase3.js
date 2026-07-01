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
console.log(js.substring(neStart, findArrayEnd(neStart)));

const jeStart = js.indexOf('je=[{title:`Endemic Birds`');
console.log('\n---JE---\n', js.substring(jeStart, findArrayEnd(jeStart)));

const jeAccStart = js.indexOf('Je=[{id:`sea-lounge`');
console.log('\n---Je acc---\n', js.substring(jeAccStart, findArrayEnd(jeAccStart)).slice(0, 1200));

const xeStart = js.indexOf('Xe=[{id:`pb-havelock`');
console.log('\n---Xe ferry---\n', js.substring(xeStart, findArrayEnd(xeStart)));

// ferry operators c=
const cStart = js.indexOf('],c=[{name:');
if (cStart < 0) {
  const alt = js.indexOf('c=[{name:`Makruzz`');
  console.log('\n---c ops---\n', js.substring(alt, findArrayEnd(alt)));
} else {
  console.log('\n---c ops---\n', js.substring(cStart + 2, findArrayEnd(cStart + 2)));
}

// ferry tips s=
const sStart = js.indexOf('],s=[{title:');
console.log('\n---s tips---\n', js.substring(sStart + 2, findArrayEnd(sStart + 2)));

// about images n=
const nStart = js.indexOf('n=[A(`about/');
console.log('\n---about n---\n', js.substring(nStart, js.indexOf('],l=[', nStart)));
