import {monkey} from '../storyboard/monkey.js';
export const K = '#16201A', G = '#2E7A4D', Y = '#FFD23F', R = '#FF6B6B', B = '#4CB5F5', B2 = '#9AD8FB', P = '#B79CFF', L = '#6FD08C', C = '#FFF8E8', O = '#FF9F1C';
export const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, k) => a + (b - a) * k;
export const pr = (s, a, b) => cl((s - a) / (b - a));
export const lin = pr;   // straight-line progress; films use sm(), which is always eased
export const sm = (s, a, b) => { const k = pr(s, a, b); return k * k * (3 - 2 * k); };
export const out = k => 1 - (1 - k) ** 3, inn = k => k ** 3, io = k => k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
export const ss = k => k * k * (3 - 2 * k), hump = (s, a, b) => s <= a || s >= b ? 0 : Math.abs(Math.sin((s - a) / .5 * Math.PI));   // hump: hops of half a second, so a and b must be whole hops apart
export const back = k => k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
// a springy pop: 0 before `at`, settles on 1
export const pop = (s, at, d = .5) => { const x = s - at; return x <= 0 ? 0 : 1 - Math.exp(-x * 5.2 / d) * Math.cos(x * 9 / d * .75); };
export const E = (s, a, b, f = io) => f(pr(s, a, b));
// keyframes: [[time, value, easing into it], ...]
export const kf = (s, ks) => { if (s <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (s < ks[i][0]) return lerp(ks[i - 1][1], ks[i][1], (ks[i][2] || io)(pr(s, ks[i - 1][0], ks[i][0]))); return ks[ks.length - 1][1]; };
export const rnd = i => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const mc = {};
const measure = (cls, s, size) => { const k = cls + s; if (!mc[k]) { const e = document.getElementById('ms'); e.setAttribute('class', cls); e.textContent = s; mc[k] = e.getComputedTextLength(); } return mc[k] * size / 100; };
export const T = (cls, s, x, y, size, fill = K, a = 'middle', x2 = '') => `<text class="${cls}" x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${a}" ${x2}>${s}</text>`;
// a counter whose digits each keep their own cell, so the number never shifts sideways as it runs
export const N = (cls, str, x, y, size, fill = K, a = 'middle') => { const cell = Math.max(...'023456789'.split('').map(d => measure(cls, d, size))), cs = [...str], w = cs.map(c => /\d/.test(c) ? cell : c === ' ' ? size * .27 : measure(cls, c, size)), tot = w.reduce((p, q) => p + q, 0); let cx = a === 'middle' ? x - tot / 2 : a === 'end' ? x - tot : x; return cs.map((c, i) => { const X = cx + w[i] / 2; cx += w[i]; return c === ' ' ? '' : T(cls, c, X, y, size, fill); }).join(''); };
export const hexmix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), cl(k))).toString(16).padStart(2, '0')).join('');
// a line whose words rise out of a slot one after another, and drop away again at `off`
let cid = 0;
export const title = (cls, line, x, y, size, s, at, {fill = K, off = 99, a = 'middle', max = 0} = {}) => {
  if (s < at || s > off + .35) return '';
  let full = measure(cls, line, size); if (max && full > max) { size *= max / full; full = max; }
  const words = line.split(' '), sp = size * .27, ws = words.map(w => measure(cls, w, size)), tot = ws.reduce((p, q) => p + q + sp, -sp);
  let cx = a === 'middle' ? x - tot / 2 : x; const id = 'c' + (cid = (cid + 1) % 9999);
  const body = words.map((w, i) => { const k = back(pr(s, at + i * .07, at + i * .07 + .42)), q = inn(pr(s, off + i * .02, off + .28)), X = cx; cx += ws[i] + sp; return T(cls, w, X, y + (1 - k) * size * 1.25 - q * size * 1.25, size, fill, 'start'); }).join('');
  return `<clipPath id="${id}"><rect x="${x - 1400}" y="${y - size * .98}" width="2800" height="${size * 1.3}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
};
export const g = (x, y, s, r, body, o = 1) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"${o < 1 ? ` opacity="${cl(o)}"` : ''}>${body}</g>`;
export const gxy = (x, y, sx, sy, r, body) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${sx} ${sy})">${body}</g>`;
export const rect = (x, y, w, h, f, r = 0, x2 = '') => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${r}" fill="${f}" ${x2}/>`;
export const card = (x, y, w, h, f = '#fff', r = 34) => rect(x + 7, y + 10, w, h, K, r, 'opacity=".15"') + rect(x, y, w, h, f, r);
export const circ = (x, y, r, f, x2 = '') => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}" fill="${f}" ${x2}/>`;
export const check = (x, y, s) => g(x, y, s, 0, circ(0, 0, 26, G) + '<path d="M-12 1 L-3 10 L13 -8" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>');
// the logo, with the three bites as their own values (0 = whole, 1 = bitten)
export const BITES = [[108.2, 40.5], [96.8, 23.2], [79.5, 11.8]];
export const mark = (cx, cy, w, c, k, b = [1, 1, 1], ck = 1) => { const id = 'b' + (cid = (cid + 1) % 9999); return `<g transform="translate(${cx} ${cy}) scale(${w / 120}) translate(-60 -60)"><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120"><rect width="120" height="120" fill="#fff"/>${BITES.map(([x, y], i) => circ(x, y, 14 * b[i], '#000')).join('')}</mask><circle cx="60" cy="60" r="50" fill="${c}" mask="url(#${id})"/><path d="M34 62 L51 78 L81 46" fill="none" stroke="${k}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" ${ck < 1 ? `stroke-dasharray="${67 * ck} 99" opacity="${ck > .02 ? 1 : 0}"` : ''}/></g>`; };
// a burst of bits: colors, count, speed; falls with gravity
export const burst = (s, at, x, y, n, cols, sp = 420, seed = 1, grav = 1500, size = 13, life = .8) => { const u = s - at; if (u <= 0 || u > life) return ''; let r = ''; for (let i = 0; i < n; i++) { const a = -Math.PI * (.08 + .84 * rnd(seed + i)), v = sp * (.5 + .7 * rnd(seed + i + 50)); r += circ(x + Math.cos(a) * v * u, y + Math.sin(a) * v * u + grav * u * u / 2, size * (.5 + .7 * rnd(seed + i + 90)) * (1 - (u / life) ** 3), cols[i % cols.length], `stroke="${K}" stroke-width="${3.5 * (1 - (u / life) ** 3)}"`); } return r; };
export const ring = (s, at, x, y, r, col, w = 12, d = .45) => { const k = pr(s, at, at + d); return k <= 0 || k >= 1 ? '' : `<circle cx="${x}" cy="${y}" r="${r * (.5 + .7 * out(k))}" fill="none" stroke="${col}" stroke-width="${w * (1 - ss(k))}"/>`; };

/* ---- the monkey's body language ---- */
export const POSE = {
  stand: {aL: [-42, 0, 8], aR: [42, 0, -8], lL: [-16, 46, 4], lR: [16, 46, -4]},
  cheer: {aL: [-46, -58, 8], aR: [46, -58, -8], lL: [-18, 46, 2], lR: [18, 46, -2]},
  leap: {aL: [-48, -46, 8], aR: [48, -46, -8], lL: [-32, 32, -14], lR: [32, 32, 14]},
  tuck: {aL: [-30, 8, 14], aR: [30, 8, -14], lL: [-26, 14, 26], lR: [26, 14, -26]},
  ouch: {aL: [-46, -50, 10], aR: [46, -52, -10], lL: [-30, 44, 8], lR: [22, 48, -4]},
  sit: {aL: [-44, 6, -8], aR: [44, 6, 8], lL: [-32, 32, 12], lR: [32, 32, -12]},
  point: {aL: [-40, 2, 8], aR: [56, -44, -6], lL: [-16, 46, 4], lR: [16, 46, -4]},
  eat: {aL: [-34, 4, 10], aR: [30, -46, -16], lL: [-16, 46, 4], lR: [16, 46, -4]},
};
export const mix = (a, b, k) => { const r = {}; for (const j of ['aL', 'aR', 'lL', 'lR']) r[j] = a[j].map((v, i) => lerp(v, b[j][i], k)); return r; };
// facing right; ph counts strides
export const run = (ph, amp = 1) => { const a = ph * 2 * Math.PI, s = Math.sin(a), c = Math.cos(a); return {
  lL: [-4 + 34 * amp * c, 42 - 20 * Math.max(0, -s), 12 * s], lR: [4 - 34 * amp * c, 42 - 20 * Math.max(0, s), -12 * s], aL: [-22 - 30 * c, -10 - 14 * Math.max(0, c), 14], aR: [22 + 30 * c, -10 - 14 * Math.max(0, -c), -14], rot: 9, tailRot: -150 + 14 * s, dy: -9 * Math.abs(s)}; };
// Every pose is blended over a few neighbouring frames (see frame() in film.js), so when one move hands over to the
// next the arms, legs, tail, lean and facing swing across instead of snapping. Position is left alone: landings stay crisp.
export const PB = {probe: null, blend: null};
export const settle = ps => { const c = ps.find(p => p.d === 0).o, out = {}; let W = 0; for (const p of ps) W += p.w = 1 - Math.abs(p.d) / 5; const av = get => ps.reduce((a, p) => a + p.w * get(p.o), 0) / W;
  for (const j of ['aL', 'aR', 'lL', 'lR']) out[j] = [0, 1, 2].map(i => av(o => (o[j] || POSE.stand[j])[i] || 0));
  const near = (v, ref) => ref + ((((v - ref) % 360) + 540) % 360 - 180);
  out.rot = av(o => near(o.rot || 0, c.rot || 0)); out.tailRot = av(o => o.tailRot); out.look = [0, 1].map(i => av(o => (o.look || [0, 0])[i]));
  const f = av(o => o.flip ? -1 : 1); out.turn = Math.sign(f || 1) * Math.max(.2, Math.abs(f)); return out; };
// feet on the ground at gy
export const M = (t, {gy, y, s = 1, dy = 0, tailRot, ...o}) => { const blink = o.blink ?? (t % 2.7 > 2.58); let q = {...o, y: (gy != null ? gy - 55 * s * (o.sy || 1) : y) + dy * s, s, tailRot: tailRot ?? 9 * Math.sin(t * Math.PI * 2), blink};
  if (PB.probe) { PB.probe.push(q); return ''; }
  if (PB.blend) { const {turn, ...b} = PB.blend; q = {...q, ...b, flip: turn < 0, sx: (q.sx || 1) * Math.abs(turn)}; }
  return '<g class="mk">' + monkey(q) + '</g>'; };
// squash on landing at time `at`
export const land = (s, at, amt = .28) => { const u = s - at; if (u < 0 || u > .6) return {sx: 1, sy: 1}; const q = amt * Math.exp(-u * 9) * Math.cos(u * 22) * ss(cl(u / .06)); return {sx: 1 + q, sy: 1 - q}; };
// a jump: travel eases out and in, height follows gravity
export const arc = (k, x0, y0, x1, y1, h) => [lerp(x0, x1, ss(k)), lerp(y0, y1, k) - h * 4 * k * (1 - k)];
