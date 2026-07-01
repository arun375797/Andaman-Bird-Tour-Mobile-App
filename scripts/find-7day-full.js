const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');
['We={','Xe={','Ve={','Ge={title:`07'].forEach(m => {
  const i = js.indexOf(m);
  if (i >= 0) console.log(m, js.substring(i, i+400));
});
