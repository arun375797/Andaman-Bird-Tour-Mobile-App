const fs = require('fs');
const vm = require('vm');

const js = fs.readFileSync('website-bundle.js', 'utf8');

// Extract image helper pattern - images use A(`path`) 
function findArrayStart(marker) {
  const idx = js.indexOf(marker);
  if (idx < 0) return null;
  const start = js.indexOf('[', idx);
  if (start < 0) return null;
  let depth = 0;
  for (let i = start; i < js.length; i++) {
    const ch = js[i];
    if (ch === '[') depth++;
    else if (ch === ']') {
      depth--;
      if (depth === 0) return js.slice(start, i + 1);
    }
  }
  return null;
}

// Tours array is assigned to De=
const deIdx = js.indexOf('De=[');
const toursRaw = findArrayStart('De=');
console.log('tours found:', !!toursRaw, toursRaw?.length);

// Birds - find k=[ with endemic
const birdsIdx = js.indexOf('slug:');
// Search for pattern var k=[
const kMatch = js.match(/,k=\[(\{slug:`[^`]+`[\s\S]{0,500}?)\],/);
// Better: count birds via slug entries
const birdSlugs = [...js.matchAll(/slug:`([a-z0-9-]+)`,name:`([^`]+)`,scientificName:`([^`]+)`/g)];
console.log('bird slug matches:', birdSlugs.length);
if (birdSlugs.length) {
  console.log('sample birds:', birdSlugs.slice(0, 3).map(m => ({ slug: m[1], name: m[2], scientific: m[3] })));
}

// Reviews
const reviewAuthors = [...js.matchAll(/author:`([^`]+)`,(?:rating:[^,]*,)?comment:`([^`]{20,400})`/g)];
console.log('reviews:', reviewAuthors.length);

// FAQ
const faqQuestions = [...js.matchAll(/question:`([^`]+)`,answer:`([^`]+)`/g)];
console.log('faq:', faqQuestions.length);

// Gallery paths
const images = [...js.matchAll(/A\(`([^`]+)`\)/g)].map(m => m[1]);
const uniqueImages = [...new Set(images)];
console.log('A() images:', uniqueImages.length);
console.log('sample images:', uniqueImages.slice(0, 15));

// Tour paths from De if we can parse
if (toursRaw) {
  const tourPaths = [...toursRaw.matchAll(/path:`([^`]+)`/g)].map(m => m[1]);
  const tourTitles = [...toursRaw.matchAll(/cardTitle:`([^`]+)`/g)].map(m => m[1]);
  console.log('tours:', tourPaths.map((p, i) => ({ path: p, title: tourTitles[i] })));
}

// Home reviews section - look for Jeffrey
const jeffIdx = js.indexOf('Jeffrey Linkinhoker');
console.log('\nJeffrey review context:', js.substring(jeffIdx - 100, jeffIdx + 400));
