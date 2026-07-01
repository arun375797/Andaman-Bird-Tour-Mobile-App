const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

function extractArray(varName, uniqueHint) {
  let start;
  if (uniqueHint) {
    const hintIdx = js.indexOf(uniqueHint);
    if (hintIdx >= 0) start = js.lastIndexOf(`${varName}=`, hintIdx);
  }
  if (start === undefined || start < 0) start = js.indexOf(`${varName}=`);
  const from = js.indexOf('[', start);
  let depth = 0;
  for (let i = from; i < js.length; i++) {
    if (js[i] === '[') depth++;
    else if (js[i] === ']') {
      depth--;
      if (depth === 0) return js.slice(from, i + 1);
    }
  }
  return null;
}

['fe', 'pe', 'me', 'he'].forEach((v) => {
  const hints = {
    fe: 'endemic-andaman',
    pe: 'endemic-nicobar',
    me: 'Nicobar Pigeon',
    he: 'migratory',
  };
  const raw = extractArray(v, hints[v]);
  const count = (raw.match(/O\(`/g) || []).length;
  console.log(v, count, raw?.slice(0, 80));
});
