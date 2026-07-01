const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

// export Me as T - find Me=
const markers = ['Me=', 'He=', 'Je=', 'Ke=', 'Qe=', 'Ue='];
for (const m of markers) {
  const i = js.indexOf(m);
  if (i >= 0) console.log(m, js.substring(i, Math.min(i + 200, js.length)));
}

// count items in De
const deRaw = js.slice(js.indexOf('De=['), js.indexOf('],ke=[') + 1);
const ids = [...deRaw.matchAll(/id:`([^`]+)`/g)].map(x => x[1]);
console.log('\nDe ids:', ids);
