const fs = require('fs');

async function main() {
  const html = await (await fetch('https://www.andamantour.xyz/')).text();
  const jsMatch = html.match(/src="(\/assets\/index-[^"]+\.js)"/);
  if (!jsMatch) throw new Error('JS bundle not found');
  const jsUrl = `https://www.andamantour.xyz${jsMatch[1]}`;
  console.log('Fetching', jsUrl);
  const js = await (await fetch(jsUrl)).text();
  fs.writeFileSync('website-bundle.js', js);
  console.log('Saved bundle:', js.length);
}

main().catch(console.error);
