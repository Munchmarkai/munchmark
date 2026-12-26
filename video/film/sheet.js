// contact sheet: node sheet.js BASE OUT.jpg v|h t0 t1 step cols
const {chromium} = require('playwright'); const [,, base, out, o, a, b, st, cols] = process.argv, V = o === 'v', cp = require('child_process'), fs = require('fs'), os = require('os');
(async () => { const d = fs.mkdtempSync(os.tmpdir() + '/sh'), br = await chromium.launch(), p = await br.newPage({viewport: V ? {width: 360, height: 640} : {width: 640, height: 360}}); p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log(m.text().slice(0, 300)));
  await p.goto(base + '/video/film/index.html'); await p.waitForFunction('window.ready'); let i = 0;
  for (let t = +a; t < +b - 1e-6; t += +st) { await p.evaluate(([t, V]) => show(t, V), [t, V]); await p.screenshot({path: `${d}/${String(i++).padStart(3, 0)}.jpg`, type: 'jpeg', quality: 85}); }
  await br.close(); cp.execSync(`ffmpeg -y -loglevel error -i ${d}/%03d.jpg -frames:v 1 -vf "pad=iw+6:ih+6:3:3:white,tile=${cols}x${Math.ceil(i / cols)}" ${out}`); })();
