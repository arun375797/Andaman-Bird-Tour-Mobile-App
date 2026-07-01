const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

function extractBalanced(from, openChar = '[', closeChar = ']') {
  const start = js.indexOf(from);
  if (start < 0) return null;
  const bracketStart = js.indexOf(openChar, start);
  let depth = 0;
  for (let i = bracketStart; i < js.length; i++) {
    if (js[i] === openChar) depth++;
    else if (js[i] === closeChar) {
      depth--;
      if (depth === 0) return js.slice(bracketStart, i + 1);
    }
  }
  return null;
}

function evalBackticks(code) {
  // Convert template literals in extracted JS arrays to evaluable JSON-ish form
  return code
    .replace(/\bA\(`([^`]+)`\)/g, '"$1"')
    .replace(/`([^`\\]|\\.)*`/g, (m) => JSON.stringify(m.slice(1, -1)))
    .replace(/(\{|,)([a-zA-Z_$][\w$]*):/g, '$1"$2":')
    .replace(/,\s*]/g, ']')
    .replace(/,\s*}/g, '}');
}

const markers = [
  ['De', 'tours-day'],
  ['ke=[', 'tours-multiday'],
  ['N=[', 'reviews'],
  ['Pe=[', 'faq'],
  ['k=[', 'birds'],
  ['Oe=[', 'gallery-home'],
  ['Ce=`', 'address'],
];

for (const [marker, name] of markers) {
  const raw = marker.endsWith('[') 
    ? extractBalanced(marker.slice(0, -1) + '=') || extractBalanced(marker.slice(0, -2) + '=[')
    : null;
  if (marker === 'De') {
    const de = extractBalanced('De=');
    console.log(name, de ? de.length : 0, de?.slice(0, 200));
  }
}

// Find ke= multi day tours
const keIdx = js.indexOf('ke=[');
if (keIdx >= 0) console.log('\nke snippet:', js.substring(keIdx, keIdx + 1500));

// Birds k array - search backwards from ve=new Map(k.map
const mapIdx = js.indexOf('ve=new Map(k.map');
console.log('\nk birds before map:', js.substring(mapIdx - 500, mapIdx + 50));

// Reviews N array
const nIdx = js.indexOf('N=[{name:`Jeffrey');
console.log('\nN reviews:', js.substring(nIdx, nIdx + 2000));

// FAQ Pe
const peIdx = js.indexOf('Pe=[{question:');
console.log('\nPe faq:', js.substring(peIdx, peIdx + 1500));

// Gallery on gallery page
const galIdx = js.indexOf('galleryImages');
console.log('\ngallery:', galIdx >= 0 ? js.substring(galIdx, galIdx + 800) : 'not found');

// Home hero stats
const homeIdx = js.indexOf('statSpecies:');
console.log('\nhome stats:', js.substring(homeIdx - 200, homeIdx + 600));
