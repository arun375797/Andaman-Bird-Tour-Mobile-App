const fs = require('fs');
const js = fs.readFileSync('website-bundle.js', 'utf8');

['meetGuideDesc', 'meetGuideTitle', 'sinceTourism', 'missionTitle', 'visionTitle'].forEach(k => {
  const i = js.indexOf(k);
  if (i >= 0) console.log('\n===', k, '===\n', js.substring(i, i + 500));
});

const i = js.indexOf('about/hero');
if (i >= 0) console.log('\n=== about/hero ===\n', js.substring(i - 50, i + 400));
