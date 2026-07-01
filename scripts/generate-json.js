const fs = require('fs');

const js = fs.readFileSync('website-bundle.js', 'utf8');

function extractBetween(startMarker, endMarker) {
  const start = js.indexOf(startMarker);
  if (start < 0) return null;
  const from = js.indexOf('[', start);
  const end = js.indexOf(endMarker, from);
  if (end < 0) return null;
  // walk back to closing ]
  let depth = 0;
  for (let i = from; i < end + endMarker.length; i++) {
    if (js[i] === '[') depth++;
    else if (js[i] === ']') {
      depth--;
      if (depth === 0) return js.slice(from, i + 1);
    }
  }
  return null;
}

function tplToJson(raw) {
  let s = raw
    .replace(/\bA\(`([^`]+)`\)/g, '"$1"')
    .replace(/`((?:\\.|[^`\\])*)`/g, (_, content) => JSON.stringify(content.replace(/\\`/g, '`')))
    .replace(/(\{|,)([a-zA-Z_$][\w$]*):/g, '$1"$2":')
    .replace(/,\s*]/g, ']')
    .replace(/,\s*}/g, '}');
  return JSON.parse(s);
}

const deRaw = extractBetween('De=', '],ke=[');
const keRaw = extractBetween('ke=[', '],N=[');
const nRaw = extractBetween('N=[', '],Ae=[');
const aeRaw = extractBetween('Ae=[', '],Oe=[') || extractBetween('Ae=[', '],ze=[');
const zeRaw = extractBetween('ze=[', '],Ee=[');
const oeRaw = extractBetween('Oe=[', '],Fe=[');

console.log('Extracted lengths:', {
  de: deRaw?.length,
  ke: keRaw?.length,
  n: nRaw?.length,
  ae: aeRaw?.length,
  ze: zeRaw?.length,
  oe: oeRaw?.length,
});

try {
  const tours = tplToJson(deRaw);
  fs.writeFileSync('scripts/generated/tours-day.json', JSON.stringify(tours, null, 2));
  console.log('tours', tours.length);
} catch (e) {
  console.log('tours err', e.message);
}

try {
  const howWeWork = tplToJson(keRaw);
  fs.writeFileSync('scripts/generated/how-we-work.json', JSON.stringify(howWeWork, null, 2));
} catch (e) {
  console.log('ke err', e.message);
}

try {
  const reviews = tplToJson(nRaw);
  fs.writeFileSync('scripts/generated/reviews.json', JSON.stringify(reviews, null, 2));
  console.log('reviews', reviews.length);
} catch (e) {
  console.log('n err', e.message);
}

try {
  const faq = tplToJson(aeRaw);
  fs.writeFileSync('scripts/generated/faq.json', JSON.stringify(faq, null, 2));
  console.log('faq', faq.length);
} catch (e) {
  console.log('ae err', e.message);
}

try {
  const gallery = tplToJson(zeRaw);
  fs.writeFileSync('scripts/generated/gallery-home.json', JSON.stringify(gallery, null, 2));
  console.log('gallery', gallery.length);
} catch (e) {
  console.log('ze err', e.message);
}

// Birds - find k= array before ve=new Map
const mapIdx = js.indexOf('ve=new Map(k.map');
let birdsStart = js.lastIndexOf('k=[', mapIdx);
const birdsRaw = extractBalancedFrom(birdsStart);

function extractBalancedFrom(startIdx) {
  const from = js.indexOf('[', startIdx);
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

console.log('birds raw len', birdsRaw?.length, 'start', birdsStart);
if (birdsRaw) {
  try {
    // birds array might be huge - try parse
    const birds = tplToJson(birdsRaw);
    fs.mkdirSync('scripts/generated', { recursive: true });
    fs.writeFileSync('scripts/generated/birds.json', JSON.stringify(birds, null, 2));
    console.log('birds', birds.length, birds[0]);
  } catch (e) {
    console.log('birds err', e.message, birdsRaw.slice(0, 500));
  }
}
