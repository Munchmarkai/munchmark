// node render.js http://localhost:8123 OUTDIR  (serve the repo root first)
const {chromium} = require('playwright'); const [,, base, out] = process.argv;
(async () => { const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1600, height: 900}}); p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto(base + '/video/storyboard/frames.html'); await p.waitForFunction('window.show');
  for (const n of [...Array(12).keys()].map(i => i + 1).concat('model')) { await p.evaluate(n => window.show(n), n); await p.waitForTimeout(80); await p.screenshot({path: `${out}/frame-${n}.jpg`, type: 'jpeg', quality: 86}); }
  await b.close(); })();
