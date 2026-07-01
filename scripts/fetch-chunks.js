const fs = require('fs');
const path = require('path');

const BASE = 'https://www.andamantour.xyz/assets/';
const CHUNKS = [
  'TargetBirds-4mH1DyAa.js',
  'BirdDetail-LReWRW5n.js',
  'Tour5Days-C5ApypAi.js',
  'Tour7Days-0CDMhBJZ.js',
  'GreatNicobarTour-Yex3zCSE.js',
  'DayTripDetail-DDXr_0kw.js',
  'TourDetails-BfcDY6Co.js',
  'Gallery-64jC__k2.js',
  'Reviews-DgumraZt.js',
  'AboutUs-8qP7FaGv.js',
  'TripReport-BXUMTRMT.js',
  'Accommodation-B4a4WMKx.js',
  'FerryBooking-CsZy_Wzn.js',
  'LegalPages-DtdElGye.js',
  'ContactUs-BDJ1ekjU.js',
  'DayTrips-DyiR4Lax.js',
];

async function main() {
  fs.mkdirSync('scripts/chunks', { recursive: true });
  for (const chunk of CHUNKS) {
    const url = BASE + chunk;
    try {
      const res = await fetch(url);
      if (!res.ok) {
        console.log('FAIL', chunk, res.status);
        continue;
      }
      const text = await res.text();
      fs.writeFileSync(path.join('scripts/chunks', chunk), text);
      console.log('OK', chunk, text.length);
    } catch (e) {
      console.log('ERR', chunk, e.message);
    }
  }
}

main();
