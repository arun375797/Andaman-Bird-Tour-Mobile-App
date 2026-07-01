const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
const idx = js.indexOf('05 Nights & 06 Days');
const before = js.substring(idx - 800, idx);
console.log(before);

// Find Pe array with multi-day cards
const peIdx = js.indexOf('Pe=[{title:`05 Nights');
console.log('\nPe:', peIdx >= 0 ? js.substring(peIdx, peIdx + 2000) : 'not found');

// Try Oe for home featured tours  
const oeIdx = js.indexOf('Oe=[{title:`05 Nights');
console.log('\nOe:', oeIdx >= 0 ? js.substring(oeIdx, oeIdx + 2000) : 'not found');

// Search any array containing 05 Nights
const regex = /[A-Za-z_$][\w$]*=\[\{title:`05 Nights[\s\S]{0,2500}?\}\]/;
const m = js.match(regex);
console.log('\nmatch:', m ? m[0].slice(0, 1500) : 'none');
