// finds motion glitches: node motion.js BASE h|v   Flags any single frame where the monkey's place, size, lean or a limb
// moves far more than in the frames either side of it, and any frame where he is missing.
const {chromium} = require('playwright'); const [,, base, o] = process.argv, V = o === 'v';
(async () => { const b = await chromium.launch(), p = await b.newPage({viewport: V ? {width: 900, height: 1600} : {width: 1600, height: 900}}); p.on('pageerror', e => console.log('ERR', e.message)); await p.goto(base + '/video/film/index.html'); await p.waitForFunction('window.ready');
  const r = await p.evaluate(V => { const a = []; for (let i = 0; i < 3600; i++) { show(i / 60, V); const m = [...document.querySelectorAll('.mk')]; if (m.length !== 1) { a.push({n: m.length}); continue; } const c = m[0].querySelector('g').getCTM(), paws = [...m[0].querySelectorAll('circle[stroke-width="3.5"]')].slice(-4).map(e => { const q = e.getCTM(), x = +e.getAttribute('cx'), y = +e.getAttribute('cy'); return [q.a * x + q.c * y, q.b * x + q.d * y]; }); a.push({n: 1, x: c.e, y: c.f, s: Math.hypot(c.c, c.d), paws}); } return a; }, V);
  const out = [], f = i => (i / 60).toFixed(2), D = (i, get) => { const p = get(r[i - 1]), q = get(r[i]); return Math.hypot(q[0] - p[0], q[1] - p[1]); };
  for (let i = 2; i < 3599; i++) { if (r[i].n !== 1) { out.push(`${f(i)} monkeys: ${r[i].n}`); continue; } if ([-2, -1, 1].some(d => r[i + d].n !== 1)) continue;
    const spike = (name, get, min) => { const d = D(i, get), n = Math.max(D(i - 1, get), D(i + 1, get)); if (d > min + 2.2 * n) out.push(`${f(i)} ${name} ${d.toFixed(0)} vs ${n.toFixed(0)}`); };
    spike('place', m => [m.x, m.y], 7); for (let j = 0; j < 4; j++) spike('limb' + j, m => m.paws[j], 12); const k = r[i].s / r[i - 1].s; if (Math.abs(k - 1) > .04 && Math.abs(r[i - 1].s / r[i - 2].s - 1) < .02) out.push(`${f(i)} size x${k.toFixed(2)}`); }
  console.log(o, out.length ? '\n' + out.join('\n') : 'no glitches'); await b.close(); })();
