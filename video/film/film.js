import {pic, venueSVG, potSVG} from '../../js/art.js';
import {K, G, Y, R, B, B2, P, L, C, O, cl, lerp, pr, out, inn, io, back, pop, E, kf, rnd, T, title, g, gxy, rect, card, circ, check, BITES, mark, burst, ring, POSE, mix, run, M, land, arc, ss, hump, N, hexmix, PB, settle, lin, sm} from './lib.js';
export const PLANS = [['Lite', '$5.99'], ['Premium', '$11.99'], ['Pro', '$15.99']], PLANS_LINE = 'Add Google Gemini. Yearly plans:';   // from the business plan, Dec 26 2026; change here if prices change
export const SITE = 'munchmarkai.app';
const put = (html, x, y, w, h) => html.replace(/<svg([^>]*?)viewBox="([^"]+)"/, `<svg$1 x="${x}" y="${y}" width="${w}" height="${h}" style="width:${w}px;height:${h}px;max-width:none" viewBox="$2"`);
const pc = {}, p = (n, x, y, w, r = 0, s = 1) => g(x, y, s, r, pc[n + w] ||= put(pic(n), -w / 2, -w / 2, w, w));
const I = `stroke="${K}" stroke-linecap="round" stroke-linejoin="round"`;
const num = n => Math.round(n).toLocaleString('en-US');
const wave = (y, W, H, t, amp = 14, sp = 160, col = B) => { let d = `M0 ${H + 60} L0 ${y}`; for (let x = 0; x <= W + 20; x += 20) d += ` L${x} ${y + amp * Math.sin((x + t * sp) / 62) + amp * .4 * Math.sin((x - t * sp * .7) / 29)}`; return `<path d="${d} L${W + 20} ${H + 60} Z" fill="${col}"/>`; };

/* ---- shared pieces ---- */
const tag = (px, ang, sc, front, sxf = 1, y0 = 0) => `<g transform="translate(${px} ${y0 - 40}) rotate(${ang})"><path d="M0 -300 V${150 * sc}" ${I} stroke-width="5" fill="none"/><g transform="translate(0 ${110 * sc}) scale(${sc * sxf} ${sc})"><path d="M-190 130 L0 10 L190 130 V610 H-190z" fill="${front ? L : R}" ${I} stroke-width="7"/><circle cx="0" cy="92" r="20" fill="${C}" ${I} stroke-width="5"/>${front
  ? T('hd', '$0', 0, 370, 205) + T('d', 'Free to use.', 0, 480, 46)
  : T('hd', '$$$', 0, 330, 150) + `<rect x="-50" y="440" width="100" height="84" rx="14" fill="${Y}" ${I} stroke-width="5"/><path d="M-30 440 v-26 a30 30 0 0 1 60 0 v26" fill="none" ${I} stroke-width="9"/><circle cx="0" cy="482" r="9" fill="${K}"/>`}</g></g>`;

const G2 = '#1F5C3B', S1X = V => (V ? 500 - 190 * .98 - 26 * 1.75 : 800 - 190 * .96 - 52) + 15;
/* 1 · 0-4 s · the price wall */
function s1(s, t, V, W, H){
  const gy = V ? 1150 : 760, px = V ? 500 : 800, sc = V ? .98 : .96, y0 = V ? 260 : 0, ms = V ? 1.75 : 2, yank = E(s, 3.5, 3.92, inn), wipe = E(s, 3.55, 3.97);
  const dropY = -760 * (1 - pop(s, -.17, .55)), u = s - 3, hit = u > 0 ? -13 * Math.exp(-u * 2.6) * Math.sin(u * 11) : 0, ang = hit + 1.6 * Math.sin(s * 2.2) + 16 * E(s, 3.44, 3.62, out);
  const x0 = V ? 70 : 170, x1 = V ? 185 : 420, xh = px - 190 * sc - 26 * ms;
  let o = {}, x, face = 'happy', dy = 0, look = [3, 0];
  if (s < 2) { const st = cl((s - .25) / 1.5) * 4, k = Math.floor(st), f = st - k; x = lerp(V ? 10 : 40, x1, (k + io(cl(f * 1.6))) / 4); dy = -16 * Math.sin(Math.PI * cl(f * 1.6)); o = mix({...POSE.stand, aL: [-26, -34, 14], aR: [26, -34, -14]}, {...POSE.leap, aL: [-26, -34, 14], aR: [26, -34, -14]}, Math.sin(Math.PI * cl(f * 1.6)) * .7); o.rot = 4; }
  else if (s < 2.42) { x = x1 - 30 * E(s, 2, 2.4); o = {...mix(POSE.stand, POSE.point, E(s, 2, 2.2)), rot: -8 * E(s, 2.2, 2.4), ...land(s, 1.75)}; face = 'open'; }
  else if (s < 3) { const k = lin(s, 2.42, 3); x = lerp(x1 - 30, xh, k * k); o = run((x - x1 + 30) / (V ? 100 : 150), .7); face = 'open'; }
  else { const q = E(s, 3, 3.2, out); x = xh - 55 * q + 70 * E(s, 3.42, 3.55); o = {...mix(POSE.ouch, POSE.point, E(s, 3.4, 3.52)), rot: -17 * q * (1 - E(s, 3.36, 3.5)), ...land(s, 3, .16)}; face = s < 3.4 ? 'bonk' : 'open'; look = [3, -1]; }
  const apX = V ? 790 : 1190;
  return rect(0, 0, W, H, C) + rect(0, gy, W, H, '#F0E4C4') + p('apple', apX, gy - 74 - 6 * Math.abs(Math.sin(s * Math.PI * 2)), 170, 5 * Math.sin(s * 6))
    + `<g transform="translate(0 ${dropY - 1300 * yank})">${tag(px, ang, sc, false, 1, y0)}</g>`
    + (V ? title('d', 'Tracking food', 450, 1262, 78, s, -1) + title('d', 'got expensive.', 450, 1350, 78, s, -1) : title('d', 'Tracking food got expensive.', 800, 852, 58, s, -1))
    + (wipe ? `<clipPath id="w1"><circle cx="${x}" cy="${gy}" r="${Math.hypot(W, H) * wipe}"/></clipPath><g clip-path="url(#w1)">${rect(0, 0, W, H, G) + rect(0, gy, W, H, G2)}</g>` : '') + M(t, {x, gy, s: ms, dy: dy - 70 * Math.sin(sm(s, 3.42, 3.95) * Math.PI), face, look, ...o}) + burst(s, 3, xh + 60, gy - 190, 9, [Y, O, '#fff'], 520, 3) + ring(s, 3, xh + 60, gy - 190, 90, O, 18);
}

/* taking bites out of the logo: he stands on the floor beside it, grips it, and turns it so each bite comes to his mouth */
const eat = (s, bt, [cx, cy, w], ms, roll) => { const u = w / 120, r = 50 * u, F = cy + r, psi = Math.asin(cl((F - 107 * ms - cy) / (52 * u), -.9, .9)), deg = 180 / Math.PI, ph = BITES.map(([x, y]) => psi * deg - Math.atan2(y - 60, x - 60) * deg), last = bt[2];
  const shift = roll ? r * ph[2] / deg : 0, home = E(s, last + .2, last + .75); let a = 0, l = 0; for (const b of bt) { a += E(s, b - .34, b - .12) * (1 - E(s, b - .12, b - .02)); l += E(s, b - .12, b, inn) * (1 - E(s, b + .08, b + .28)); }
  const phi = kf(s, [[bt[0] + .14, ph[0]], [bt[1] - .12, ph[1]], [bt[1] + .14, ph[1]], [bt[2] - .12, ph[2]], [last + .2, ph[2]], [last + .75, 0]]), grip = Math.max(a, l);
  const face = bt.some(b => s > b - .3 && s < b) ? 'chomp' : s >= bt[0] && s < last + .55 ? 'munch' : 'open', chew = s > bt[0] + .1 && s < last + .55 ? Math.sin(s * 30) * (1 - grip) : 0;
  return {F, r, shift, ph, phi, home, cx: cx + shift * (1 - home), x: cx + shift + 52 * u * Math.cos(psi) + 25 * ms, mouth: [cx + shift + 52 * u * Math.cos(psi), F - 107 * ms], b: bt.map(b => E(s, b - .02, b + .04)), face,
    o: {aL: [lerp(-30, -50, grip), lerp(-34, -14, grip), 10], aR: [lerp(30, -30, grip), lerp(-32, -8, grip), -12], lL: [-18, 46, 4], lR: [16, 46, -4], rot: 3 * a - 5 * l, headX: 9 * a - 22 * l, headRot: 7 * a - 9 * l, sx: 1 - .015 * chew, sy: 1 + .015 * chew}}; };
const crumbs = (s, bt, m) => bt.map((b, i) => burst(s, b, ...m, 11, ['#fff', '#fff', '#D8F2DF'], 430, 20 + i * 9, 1300, 15)).join('');

/* 2 · 4-8 s · the bite */
function s2(s, t, V, W, H){
  const cx = W / 2, cy = V ? 520 : 355, w = V ? 540 : 520, u = w / 120, ms = V ? 1.7 : 1.6, bt = [1, 1.5, 2], e = eat(s, bt, [cx, cy, w], ms, !V), wy = cy + w / 2 + (V ? 150 : 92), fs = V ? 106 : 118;
  const inK = E(s, 0, .72), F = lerp(V ? 1150 : 760, e.F, E(s, 0, .6)), dX = lerp(-e.r - 60, e.cx, inK), phi = e.phi + (dX - e.cx) / e.r * 57.3, dy = F - e.F;
  let x, y = null, o, face = e.face, sm2 = ms, hop = 0;
  if (s < .68) { const k = sm(s, 0, .68); x = lerp(S1X(V), e.x, k); sm2 = lerp(V ? 1.75 : 2, ms, k); const r = run((x - S1X(V)) / (V ? 190 : 250), .9), q = sm(s, 0, .1) * (1 - sm(s, .55, .68)); o = {...mix(POSE.stand, r, q), rot: 9 * q, tailRot: r.tailRot * q}; hop = r.dy * q; }
  else { x = e.x + (V ? 42 : 0) * sm(s, 2.25, 2.6); o = e.o; if (s > 2.5) { hop = -46 * hump(s, 2.5, 3.5) / ms; o = mix(POSE.stand, POSE.cheer, sm(s, 2.5, 2.7)); } }
  const z = Math.exp(2.8 * E(s, 3.35, 3.99, k => k ** 2.2)), fx = cx + 20 * u, fy = cy + 26 * u, fade = E(s, 3.76, 3.99);
  const scene = rect(-2000, F, 6000, 3000, G2) + g(dX, cy + dy, 1, phi, mark(0, 0, w, '#fff', G, e.b, E(s, 2.5, 2.95))) + title('d', 'munchmark', cx, wy, fs, s, 2.3, {fill: '#fff'}) + title('b', 'Calories without the markup.', cx, wy + (V ? 92 : 78), V ? 54 : 50, s, 2.6, {fill: '#D8F2DF'}) + crumbs(s, bt, e.mouth) + M(t, {x, gy: F, s: sm2, dy: hop, face, ...o});
  return rect(0, 0, W, H, G) + `<g transform="translate(${lerp(fx, W / 2, 1 - 1 / z)} ${lerp(fy, H / 2, 1 - 1 / z)}) scale(${z}) translate(${-fx} ${-fy})">${scene}</g>` + (fade ? rect(0, 0, W, H, '#fff', 0, `opacity="${fade}"`) : '');
}

/* 3 · 8-12 s · one button */
const FAN = [['Food', 'apple', -1, 0], ['Water', 'drop', -.45, 1], ['Weight', 'sun', .45, 1], ['Activity', 'shoe', 1, 0]];
function s3(s, t, V, W, H){
  const cx = W / 2, by = V ? 1130 : 735, up = (1 - out(lin(s, 0, .4))) * 900, pw = V ? W : 940, ms = V ? 1.6 : 1.5, rx = V ? 305 : 370, br = 92;
  const sq = land(s, .5, .3), hop = [1, 1.5, 2].reduce((a, q) => a + (s > q - .2 && s < q + .2 ? Math.cos((s - q) / .4 * Math.PI) : 0), 0);
  const pos = FAN.map(([, , x, hi]) => [cx + x * rx, by - (hi ? (V ? 480 : 405) : (V ? 265 : 205))]);
  const top = by - br * sq.sy + 10; let x = cx, y = top - 55 * ms, o = POSE.cheer, face = 'open', rot = 0, look = [0, 0], sp = {};
  if (s < .5) { const k = lin(s, .1, .5); y = lerp(-160, top - 55 * ms, k * k); o = POSE.leap; rot = -20 * (1 - k); }
  else if (s < 2.75) { y -= 50 * hop; const i = Math.min(3, Math.floor((s - .5) / .5)); look = [[-4, -1], [-2, -3], [2, -3], [4, -1]][i]; o = mix(POSE.cheer, POSE.leap, hop); sp = land(s, .5); rot = [-8, -4, 4, 8][i] * .8; }
  else { const k = lin(s, 2.75, 3.2); [x, y] = arc(k, cx, top - 55 * ms, pos[0][0], pos[0][1] - 76 - 40 * ms, 150); rot = -360 * io(k); o = mix(POSE.leap, POSE.cheer, k); sp = land(s, 3.2); y += 26 * E(s, 3.35, 3.7); }
  const grow = E(s, 3.35, 3.95, inn);
  const items = FAN.map(([n, ic, , ], i) => { const k = pop(s, .5 + i * .5, .5); if (!k) return ''; const X = lerp(cx, pos[i][0], k), Yy = lerp(by, pos[i][1], k), gone = i ? 1 - E(s, 3.3, 3.5) : 1; return circ(X + 6, Yy + 8, 78 * k * gone, K, 'opacity=".14"') + circ(X, Yy, 78 * k * gone, i ? C : Y) + p(ic, X, Yy, 94, 0, k * gone * (1 + .12 * Math.sin(cl((s - .5 - i * .5) / .5) * Math.PI))) + (k > .7 ? T('d', n, X, Yy + 120, V ? 36 : 32, K, 'middle', `opacity="${cl((k - .7) * 5) * (1 - E(s, 3.2, 3.4))}"`) : ''); }).join('');
  const nav = `<g transform="translate(0 ${up})">${V ? '' : `<path d="M${cx - pw / 2 + 60} 60 h${pw - 120} a60 60 0 0 1 60 60 V${H} H${cx - pw / 2} V120 a60 60 0 0 1 60 -60z" fill="#F4F8F2"/>`}${rect(cx - pw / 2, by - 12, pw, H, G)}${['Today', 'History', '', 'Foods', 'Profile'].map((n, i) => n ? T('b', n, cx + (i - 2) * pw * .2, by + 98, V ? 32 : 30, '#fff') : '').join('')}${gxy(cx, by, sq.sx, sq.sy, 0, circ(0, 0, br, Y) + g(0, 0, 1, 45 * pop(s, .5, .5), `<path d="M0 -38v76M-38 0h76" ${I} stroke-width="13"/>`))}</g>`;
  return rect(0, 0, W, H, V ? hexmix('#ffffff', '#F4F8F2', sm(s, 0, .4)) : '#fff') + nav + (V ? title('d', 'One button', cx, 330, 92, s, 1.0) + title('d', 'for everything.', cx, 430, 92, s, 1.12) : title('d', 'One button for everything.', cx, 155, 56, s, 1.0))
    + ring(s, .5, cx, by, 190, Y, 26) + items + (grow ? circ(pos[0][0], pos[0][1], 78 + grow * Math.hypot(W, H), Y) + p('apple', pos[0][0], pos[0][1], 94) : '') + M(t, {x, y, s: ms, rot, face, look, ...o, ...sp});
}

/* 4 · 12-18 s · snap, scan, type */
const plate = `<circle r="140" fill="${C}" ${I} stroke-width="5"/><circle r="108" fill="#fff" ${I} stroke-width="4"/><path d="M-88 -20 a92 92 0 0 1 88 -70 l0 74z" fill="${L}" ${I} stroke-width="5"/><path d="M10 -90 a92 92 0 0 1 84 86 l-84 6z" fill="${Y}" ${I} stroke-width="5"/><path d="M-92 4 h186 a94 90 0 0 1 -186 0z" fill="${O}" ${I} stroke-width="5"/><path d="M-50 30 q22 -14 44 0 M10 44 q22 -14 44 0" fill="none" ${I} stroke-width="5"/><path d="M-60 -36 q8 -18 24 -22 M-34 -28 q6 -18 18 -24" fill="none" ${I} stroke-width="4"/>`;
const BARS = [0, 14, 34, 46, 66, 90, 102, 122, 136, 152].map((d, i) => rect(-82 + d, 0, i % 3 ? 7 : 13, 98, K)).join('');
const LINE1 = '2 eggs, 2 slices', LINE2 = 'toast, 1 tbsp butter';
function s4(s, t, V, W, H){
  const cyc = V ? 700 : 410, X = V ? k => 450 + (k - kf(s, [[1.72, 0], [2.12, 1], [3.72, 1], [4.12, 2]])) * 860 : k => 300 + k * 500, z = V ? 1.42 : 1, cz = V ? 1 : kf(s, [[3.75, 1.15], [4.3, 1]]), ccx = V ? 450 : kf(s, [[0, 330], [1.7, 330], [2.15, 760], [3.75, 760], [4.3, 800]]), ccy = V ? 800 : kf(s, [[3.75, 418], [4.3, 450]]);
  const names = ['Snap it', 'Scan it', 'Type it'], res = ['Chicken bowl · 653 kcal', 'Granola · 280 kcal', '3 foods · 402 kcal'];
  const typed = Math.floor(cl((s - 4.35) / 1.0) * (LINE1.length + LINE2.length)), flash = s > 1 ? 1 - E(s, 1, 1.3, out) : 0, beam = kf(s, [[2.4, 0], [2.9, 1], [3.4, 0]]);
  const hopT = [4.3, 4.6, 4.9, 5.2], inner = [
    (() => { const f = 1 + .1 * (1 - out(lin(s, .4, 1))); return g(0, -25, 1, 0, plate) + `<path transform="translate(0 -25) scale(${f})" d="M-190 -130v-45h45M190 -130v-45h-45M-190 130v45h45M190 130v45h-45" fill="none" stroke="${G}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + rect(-240, -260, 480, 520, '#fff', 34, `opacity="${flash}"`); })(),
    rect(-140, -200, 280, 350, P, 22, `${I} stroke-width="5"`) + T('d', 'Granola', 0, -120, 48) + p('banana', 0, -62, 70) + rect(-100, -20, 200, 130, '#fff', 0, `${I} stroke-width="5"`) + `<g transform="translate(0 -4)">${BARS}</g>` + (s > 2.4 && s < 3.5 ? rect(-125, -14 + 118 * beam, 250, 10, R, 5) + rect(-125, -30 + 118 * beam, 250, 42, R, 12, 'opacity=".2"') : ''),
    rect(-205, -205, 410, 170, '#E8EFE5', 24) + T('hd', LINE1.slice(0, typed) + (typed < LINE1.length && s * 4 % 1 < .6 ? '|' : ''), -182, -140, 36, K, 'start') + T('hd', LINE2.slice(0, Math.max(0, typed - LINE1.length)), -182, -78, 36, K, 'start') + [0, 1, 2].map(r => Array.from({length: 7 - r}, (_, i) => { const hit = hopT.findIndex((h, j) => s > h - .02 && s < h + .16 && r === 2 && i === [0, 2, 3, 4][j]) >= 0; return rect(-194 + r * 28 + i * 56, -5 + r * 66 + (hit ? 7 : 0), 46, 54, hit ? L : '#E8EFE5', 10); }).join('')).join('')];
  const cards = [0, 1, 2].map(k => { const at = V ? -1 : k * 2 - .1, a = V ? (k ? 1 : pop(s, .03, .5)) : pop(s, at + .15, .5); if (!a) return ''; const st = pop(s, k * 2 + 1.5, .4); return g(X(k), cyc, z * a, (1 - a) * 8, card(-240, -260, 480, 520) + inner[k] + (st > 0 ? g(0, 210, cl(st, 0, 1.2), 0, rect(-190, -34, 380, 68, G, 34) + T('b', res[k], 0, 11, 30, '#fff')) + check(222, -238, st * 1.5) : '')) + (V ? title('d', names[k], X(k), 280, 104, s, Math.max(.1, k * 2 - .1)) : title('d', names[k], X(k), 112, 58, s, k * 2 + .15)); }).join('');
  // the monkey: photographer, scanner, typist
  const ms = V ? 1.7 : 1.35, kz = V ? 1.45 : 1.08, gy = V ? 1395 : 700; let siz = ms, x, y, o = POSE.stand, face = 'happy', rot = 0, flip = false, hold = '', sp = {};
  const P0 = [V ? 165 : -25, gy - 55 * ms], P1 = [V ? 165 : 1130, gy - 55 * ms], key = j => [X(2) + z * [-115, -3, 53, 109][j], cyc + z * 130 - 50 * kz];
  if (s < .45) { const k = lin(s, 0, .45); [x, y] = arc(k, V ? 145 : 8, V ? 751 : 392, ...P0, 200); siz = lerp(V ? 1.6 : 1.5 / 1.15, ms, k); o = POSE.leap; rot = 360 * io(k); }
  else if (s < 1.6) { [x, y] = P0; o = {...POSE.point, aR: [40, -46, -8]}; hold = `<g transform="translate(44 -55) scale(${pop(s, .45, .3) * (1 - E(s, 1.45, 1.6))}) translate(-44 55)"><rect x="20" y="-72" width="48" height="34" rx="7" fill="${K}"/><circle cx="44" cy="-55" r="10" fill="${B}" stroke="#fff" stroke-width="3"/></g>`; sp = land(s, 1, .12); if (s > 1.05) face = 'open'; }
  else if (s < 2.35) { const k = lin(s, 1.6, 2.35); if (V) { x = P0[0]; const r = run(s * 3.2); o = r; o = {...r, dy: 0}; y = P0[1] + r.dy * ms * sm(s, 1.6, 1.75) * (1 - sm(s, 2.2, 2.35)); rot = r.rot; } else { const j = k < .5 ? 0 : 1, m = [550, P0[1]]; [x, y] = j ? arc(k * 2 - 1, ...m, ...P1, 150) : arc(k * 2, ...P0, ...m, 150); o = mix(POSE.stand, POSE.leap, Math.sin((k * 2 % 1) * Math.PI)); face = 'open'; rot = 8; sp = j ? land(s, 1.975, .14) : {}; } }
  else if (s < 3.7) { [x, y] = P1; o = {...POSE.point, aR: V ? [lerp(46, 34, beam), -62, -6] : [58, lerp(-64, -18, beam), -6]}; flip = !V; face = s > 3.4 ? 'open' : 'happy'; if (s > 3.45) { o = POSE.cheer; y -= 40 * Math.sin(sm(s, 3.45, 3.7) * Math.PI); } }
  else if (s < 4.3) { const k = lin(s, 3.75, 4.3); siz = lerp(ms, kz, k); [x, y] = arc(k, ...P1, ...key(0), V ? 60 : 210); o = POSE.leap; face = 'open'; rot = 360 * io(k); }
  else { siz = kz; const j = Math.min(3, Math.floor((s - 4.3) / .3)), a = 4.3 + j * .3, k = j < 3 ? sm(s, a + .06, a + .3) : 0; [x, y] = k ? arc(k, ...key(j), ...key(j + 1), 70) : key(j); o = mix(POSE.cheer, POSE.leap, Math.sin(k * Math.PI)); face = 'open'; sp = land(s, a, .16); const q = lin(s, 5.45, 6); if (q) { [x, y] = arc(q, ...key(3), V ? 278 : 887, H + (V ? 491 : 136), 200); siz = lerp(kz, V ? 1.15 : 1.02, q); o = POSE.leap; rot = -360 * io(q); } }
  const fly = s > 5.4 ? ['apple', 'banana', 'popcorn'].map((n, i) => { const q = lin(s, 5.4 + i * .06, 6), [a, b] = arc(q, V ? 250 + i * 200 : X(i), cyc, (V ? 420 : 912) - 90 + i * 90, H - 60, 220); return p(n, a, b, 120, ss(q) * 300, pop(s, 5.4 + i * .06, .3)); }).join('') : '';
  const a0 = 1 - E(s, 0, .3, inn), fl4 = gy + 400 * (1 - E(s, 0, .35, out));
  return rect(0, 0, W, H, Y) + `<g transform="translate(${W / 2 - ccx * cz} ${H / 2 - ccy * cz}) scale(${cz})">` + rect(-1500, fl4, 5000, Math.max(0, H - fl4), '#F2B92B') + (a0 ? p('apple', V ? 145 : 8.3, V ? 865 : 487.6, V ? 94 : 82, 0, a0) : '') + cards + (flash ? ring(s, 1, X(0), cyc, 330, '#fff', 40, .4) : '') + (V ? '' : title('d', 'Every way to log a meal.', 800, 850, 54, s, 4.1)) + (V ? title('b', ['A plate, a package, a menu', 'Matched to the real product', 'In plain words'][s < 1.9 ? 0 : s < 3.9 ? 1 : 2], s < 3.9 ? 575 : 450, 1270, s < 3.9 ? 42 : 50, s, s < 1.9 ? .3 : s < 3.9 ? 2 : 4) : '') + fly + M(t, {x, y, s: siz, rot, face, flip, hold, ...o, ...sp}) + '</g>';
}

/* 5 · 18-24 s · the stomach fills */
const STOM = 'M78 12 L78 50 C78 84 64 104 38 108 L16 108 L16 138 L34 138 C48 138 56 150 66 164 C80 184 108 192 136 180 C170 166 186 128 182 92 C178 56 160 34 136 34 C118 34 104 42 98 54 L98 12 Z';
const LEVEL = [185.5,177,172,168,164,160.5,157,154,151,148,145,142.5,139.5,137,135,133,131,129,126.5,124.5,122.5,120.5,118.5,116.5,114.5,112,110,108,105.5,103,100.5,97.5,95,92,89,86,83,79.5,76.5,73,70,66.5,63,59.5,55.5,52,48,44,39,29,12];
const lvl = f => { if (f <= 0) return 200; const x = Math.min(1, f) * 50, i = Math.min(49, Math.floor(x)); return LEVEL[i] + (LEVEL[i + 1] - LEVEL[i]) * (x - i); };
const swave = (y, t, ph, col) => { let d = `M0 230 L0 ${y}`; for (let x = 0; x <= 210; x += 6) d += ` L${x} ${y + 2.1 * Math.sin((x + t * 26 + ph) / 6.4)}`; return `<path d="${d} L210 230 Z" fill="${col}"/>`; };
const FL5 = V => V ? 1090 : 790;   // the floor shared by the stomach and the label
function s5(s, t, V, W, H, persist = true){
  const k = V ? 3.1 : 3.72, ox = V ? 5 : 560, oy = V ? 500 : 132, f1 = .153 * E(s, .35, 1.6), f2 = .25 * E(s, 2.1, 3.6), f3 = .153 * E(s, 4.1, 5.1), F = f1 + f2 + f3, gulp = [0, 1, 2, 3, 4].reduce((a, i) => a + (s > .5 + i && s < .9 + i ? Math.sin((s - .5 - i) / .4 * Math.PI) : 0), 0);
  const joy = s > 5, mouth = joy ? 'M130 70 q10 12 20 0 z' : F > .04 ? 'M132 71 q8 7 16 0' : 'M134 74 q6 -4 12 0', bl = t % 3.1 > 2.98;
  const lab = (a, py, px, ly, name, val, col) => { const q = out(lin(s, a, a + .35)); return q ? `<path d="M${px} ${py} L${lerp(px, 196, q)} ${lerp(py, ly - 4, q)} H${lerp(px, 203, q)}" fill="none" ${I} stroke-width="1.6"/><circle cx="${px}" cy="${py}" r="3.2" fill="${K}"/>` + g(211, ly - 8, pop(s, a + .2, .4), 0, circ(0, 0, 5, col, `${I} stroke-width="1.5"`)) + `<g opacity="${sm(s, a + .25, a + .4)}">${T('hd', name, 220, ly - 4, 10, K, 'start')}${T('hd', num(val) + ' g', 220, ly + 9, 13, K, 'start')}</g>` : ''; };
  const body = `<g transform="translate(${ox} ${oy}) translate(${100 * k} ${190 * k}) scale(${1 + .02 * gulp} ${1 - .02 * gulp}) translate(${-100 * k} ${-190 * k}) scale(${k})"><path d="${STOM}" transform="translate(1.5 2.5)" fill="none" stroke="${K}" stroke-opacity=".18" stroke-width="11" stroke-linejoin="round"/><path d="${STOM}" fill="${C}" stroke="${C}" stroke-width="11" stroke-linejoin="round"/><clipPath id="stc"><path d="${STOM}"/></clipPath><g clip-path="url(#stc)">${f3 ? swave(lvl(F), t, 60 - 30 * sm(f2, 0, .1) - 21 * sm(f3, 0, .1), B) : ''}${f2 ? swave(lvl(f1 + f2), t, 60 - 30 * sm(f2, 0, .1), Y) : ''}${f1 ? swave(lvl(f1), t, 60, R) : ''}</g><path d="M173 106 C173 124 167 141 157 153" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><path d="${STOM}" fill="none" ${I} stroke-width="4"/>
    <ellipse cx="121" cy="69" rx="6" ry="4" fill="#FF8FA3" opacity=".7"/><ellipse cx="159" cy="69" rx="6" ry="4" fill="#FF8FA3" opacity=".7"/>${bl ? '<path d="M125 59h8M147 59h8" class="mo"/>' : `<circle cx="129" cy="59" r="4.2" fill="${K}"/><circle cx="151" cy="59" r="4.2" fill="${K}"/><circle cx="130.4" cy="57.6" r="1.4" fill="#fff"/><circle cx="152.4" cy="57.6" r="1.4" fill="#fff"/>`}<path d="${mouth}" fill="${joy ? '#C2283C' : 'none'}" ${I} stroke-width="3.4"/>
    ${s > 3.2 ? T('hd', 'Carbs 150 g', 116, 134, 11.5, K, 'middle', `opacity="${sm(s, 3.2, 3.5)}"`) : ''}${s > 5.42 ? '' : lab(1.4, 162, 146, 156, 'Protein', 92 * E(s, .35, 1.7), R)}${lab(4.8, 112, 166, 112, 'Fat', 41 * E(s, 4.1, 5.1), B)}</g>`;
  const pipe = [ox + 88 * k, oy + 12 * k], ms = V ? 1.15 : 1.02, FOODS = ['apple', 'banana', 'popcorn', 'pretzel', 'candy', 'chip', 'banana', 'apple', 'bottle', 'chip'].map(n => n === 'pretzel' ? 'apple' : n);
  const foods = FOODS.map((n, i) => { const a = i * .5 + .05, q = lin(s, a, a + .5); if (q <= 0 || q >= 1) return ''; const side = i % 2 ? 1 : -1, [x, y] = arc(q, pipe[0] + side * (V ? 330 : 360), pipe[1] + 40, pipe[0], pipe[1] + 10, V ? 90 : 150); return p(n, x, y, 92, ss(q) * 260 * side, 1 - .45 * inn(q)); }).join('');
  const kcal = 2400 - 1335 * F / .556, nx = V ? 600 : 270, ny = V ? 310 : 330;
  let x = pipe[0], y = pipe[1] - 40 * ms, o, rot = 0, face = 'open', flip = false, strip = '', sp = {};
  const LB = [ox + 232 * k, oy + 150 * k], FY = FL5(V) - 55 * ms;
  if (s < 5) { const h = Math.abs(Math.sin(s * Math.PI * 2)); const z = .12 * (1 - h) * sm(s, 0, .12); o = mix(POSE.sit, {...POSE.sit, aL: POSE.cheer.aL, aR: POSE.cheer.aR}, h); y += 40 * ms * z; sp = {sy: 1 - z, sx: 1 + z}; }
  else if (s < 5.45) { const q = lin(s, 5, 5.42); [x, y] = arc(q, x, y, LB[0], FY, 130); o = POSE.leap; const z = .12 * (1 - sm(s, 5, 5.12)); y += 40 * ms * z; sp = {sy: 1 - z, sx: 1 + z}; rot = 360 * io(q); }
  else { const q = inn(lin(s, 5.45, 6)); x = LB[0] + q * (V ? 500 : 700); y = FY; const r = {...run(s * 3.4), dy: 0}; o = {...r, aL: [-50, -44, 0]}; rot = 10; sp = land(s, 5.42, .14); }
  if (s > 5.42) strip = rect(LB[0] - 60, LB[1] - 38, x - LB[0] + 20, 56, '#fff', 4, `${I} stroke-width="5"`) + `<clipPath id="stp"><rect x="${LB[0] - 56}" y="${LB[1] - 38}" width="${x - LB[0] + 12}" height="56"/></clipPath><g clip-path="url(#stp)">${T('d', 'Protein 92 g', LB[0] - 40, LB[1] + 2, 30, K, 'start')}</g>`;
  return rect(0, 0, W, H, '#fff') + rect(0, FL5(V), W, H, '#E3F1E6') + body + foods + `<g>${N('hd', num(kcal), nx, ny, 150)}${T('b', 'kcal left', nx, ny + (V ? 68 : 60), V ? 50 : 46, '#55625A')}</g>`
    + (V ? title('d', 'See what', 450, 1240, 88, s, 1) + title('d', 'fills you up.', 450, 1335, 88, s, 1.12) : title('d', 'See what', 270, 560, 62, s, 1) + title('d', 'fills you up.', 270, 632, 62, s, 1.12)) + strip + (persist ? M(t, {x, y, s: ms, rot, face, flip, ...o, ...sp}) : '');
}

/* 6 · 24-28 s · down to the vitamins */
const NUT = [['Protein', '92 g'], ['Carbs', '150 g'], ['Fat', '41 g'], ['Saturated fat', '9 g'], ['Fiber', '18 g'], ['Sugar', '46 g'], ['Cholesterol', '178 mg'], ['Sodium', '1,240 mg'], ['Potassium', '2,610 mg'], ['Calcium', '480 mg'], ['Iron', '9 mg'], ['Magnesium', '290 mg'], ['Zinc', '8 mg'], ['Vitamin A', '410 mcg'], ['Vitamin C', '61 mg'], ['Vitamin D', '4 mcg'], ['Vitamin B12', '2.1 mcg'], ['Folate', '265 mcg']];
function s6(s, t, V, W, H, persist = true){
  const X6 = V ? [324, 1090 - 63] : [523, 790 - 56], strY = V ? 927 : 652, end = s > 3.25, rr = end ? lerp(52, 0, E(s, 3.25, 3.5)) : lerp(74, 52, sm(s, 0, 3.25)), cx = V ? 450 : 840, ry = FL5(V) - rr, fl6 = FL5(V) + 700 * E(s, 3.2, 3.55, inn), pw = V ? 600 : 500, rh = V ? 66 : 56, ms = V ? 1.75 : 1.5, len = 230 + NUT.length * rh, sc = kf(s, [[0, 120], [3.25, len, ss]]), top = ry - sc;
  const rows = NUT.map(([a, b], i) => { const y = top + 238 + i * rh; if (y < -80 || y > ry + 40) return ''; const age = (ry - y) / 260, hot = cl(1 - age); return (hot > 0 ? rect(-pw / 2 + 16, y - rh * .74, pw - 32, rh * .98, Y, 8, `opacity="${hot * .9}"`) : '') + T('b', a, -pw / 2 + 30, y, V ? 40 : 35, K, 'start') + T('b', b, pw / 2 - 30, y, V ? 40 : 35, K, 'end') + rect(-pw / 2 + 30, y + 14, pw - 60, 2.5, K); }).join('');
  const roll = sc * .9, spin = -s * 9;
  const paper = `<g transform="translate(${cx} 0) rotate(-5 0 ${ry})">${rect(-pw / 2, top, pw, sc, '#fff', 0, `${I} stroke-width="5"`)}<clipPath id="pp"><rect x="${-pw / 2}" y="-200" width="${pw}" height="${ry + 200}"/></clipPath><g clip-path="url(#pp)">${T('d', 'Nutrition Facts', 0, top + 66, pw * .105)}${rect(-pw / 2 + 30, top + 84, pw - 60, 14, K)}${T('d', 'Calories', -pw / 2 + 30, top + 156, pw * .086, K, 'start')}${T('d', '1,335', pw / 2 - 30, top + 156, pw * .1, K, 'end')}${rect(-pw / 2 + 30, top + 176, pw - 60, 8, K)}${rows}</g>
    ${rr > 1 ? rect(-pw / 2 - 24, ry - rr, pw + 48, rr * 2, '#F1F1EA', rr, `${I} stroke-width="5"`) + [0, 1, 2].map(i => { const a = ((spin * .12 + i / 3) % 1 + 1) % 1, yy = ry - rr * Math.cos(a * Math.PI); return `<path d="M${-pw / 2 + 24} ${yy} H${pw / 2 - 40}" stroke="${K}" stroke-width="3" opacity="${.25 * Math.sin(a * Math.PI)}"/>`; }).join('') + `<ellipse cx="${pw / 2 + 6}" cy="${ry}" rx="${rr * .42}" ry="${rr * .92}" fill="#fff" ${I} stroke-width="5"/><g transform="translate(${pw / 2 + 6} ${ry}) scale(.42 1) rotate(${spin * 40})"><path d="M0 0 C${rr * .3} ${-rr * .3} ${rr * .5} ${rr * .2} ${rr * .1} ${rr * .5}" fill="none" ${I} stroke-width="4"/></g>` : ''}</g>`;
  let siz = ms, x = cx - 10, gy = ry - rr + 6, o, face = 'open', look = [2, 1], rot = 6, sp = {}, dy = 0;
  if (s < .4) { const q = lin(s, 0, .4); siz = lerp(V ? 1.15 : 1.02, ms, q); x = lerp(X6[0], cx - 10, ss(q)); gy = lerp(X6[1] + 55 * siz, gy, q) - 150 * Math.sin(q * Math.PI); }
  const pull = E(s, 0, .28), rl = lerp(X6[0] - 780, cx - pw / 2, pull), reel = s < .28 && persist ? rect(rl, strY, lerp(X6[0] + 20, cx - pw / 2 + 20, pull) - rl, 56, '#fff', 4, `${I} stroke-width="5"`) : '';
  const r = run(s * 3.7); o = r; dy = r.dy * sm(s, 0, .4) * (1 - sm(s, 3.35, 3.5));
  if (s > 3.3) { gy = ry - 46; if (s > 3.5) { face = 'wow'; look = [0, 4]; o = {...POSE.leap}; rot = 0; dy = 0; } }
  const tt = V ? title('d', 'Right down to', 450, 1215, 80, s, .5) + title('d', 'the vitamins.', 450, 1305, 80, s, .62) : title('d', 'Right down', 275, 420, 64, s, .5) + title('d', 'to the vitamins.', 275, 490, 50, s, .62);
  return rect(0, 0, W, H, P) + rect(0, fl6, W, H, '#9C7DF0') + reel + paper + tt + (persist ? M(t, {x, gy, s: siz, dy, face, look, ...o, rot, ...sp}) : '');
}

/* 7 · 28-32 s · the splash */
const GL = 'M38 24 L55 176 Q56 187 68 187 L140 187 Q152 187 153 176 L170 24 Z';
function s7(s, t, V, W, H, persist = true){
  const k = V ? 4.1 : 3.4, ox = V ? 450 - 104 * k : 850 - 104 * k, oy = V ? 330 : 150, slow = t * .5, f = (.193 * E(s, .5, 1.1, back) + .241 * E(s, 1.5, 2.1, back) + .193 * E(s, 2.35, 2.95, back)), gx = ox + 104 * k, ly = q => 187 - 163 * q * .985, oz = 16 * E(s, .5, 1) + 20 * E(s, 1.5, 2) + 16 * E(s, 2.35, 2.85), fl = E(s, 3.25, 3.97, ss), surfG = oy + ly(f) * k, fy = lerp(H + 40, -60, fl);
  const bands = (a, c, ph) => { let d = `M0 230 L0 ${a}`; for (let x = 0; x <= 210; x += 6) d += ` L${x} ${a + 2.6 * Math.sin((x + slow * 40 + ph) / 8)}`; return `<path d="${d} L210 230Z" fill="${c}"/>`; }, p1 = .193 * E(s, .5, 1.1, back), p2 = .241 * E(s, 1.5, 2.1, back), p3 = .193 * E(s, 2.35, 2.95, back), fa = [p1, p1 + p2, p1 + p2 + p3], w2 = sm(p2, 0, .08), w3 = sm(p3, 0, .08);
  const ms = V ? 1.55 : 1.4; let x = gx, y, o, rot = 0, face = 'wow', sp = {};
  if (s < .5) { const q = lin(s, 0, .5); y = lerp(110, surfG - 40, .3 * q + .7 * q * q); o = POSE.tuck; rot = 200 * q - 200; }
  else { const bob = 7 * Math.sin(s * 4) * sm(s, .5, .9), dive = 14 * Math.sin(sm(s, .5, .95) * Math.PI); y = fl > 0 ? Math.min(surfG + 10 + bob, fy + 6 + bob) : surfG - (s < .9 ? 40 * (1 - sm(s, .5, .9)) : 0) + 10 * sm(s, .5, .9) + bob + dive; o = mix(POSE.tuck, POSE.cheer, E(s, .9, 1.2)); face = s > .95 ? 'open' : 'wow'; rot = 5 * Math.sin(s * 3); if (fl > 0) { x = lerp(gx, V ? 450 : 420, fl); } }
  const lab = (i, yy, a, b) => { const q = lin(s, a, a + .3); return q ? T('hd', b, 104, yy, 9.5, K, 'middle', `opacity="${q}"`) : ''; };
  const glass = `<g transform="translate(${ox} ${oy}) scale(${k})"><path d="M186 2 L148 60" stroke="${R}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="${GL}" transform="translate(1.5 2.5)" fill="none" stroke="${K}" stroke-opacity=".16" stroke-width="11" stroke-linejoin="round"/><path d="${GL}" fill="${C}" stroke="${C}" stroke-width="11" stroke-linejoin="round"/></g>`;
  const water = `<g transform="translate(${ox} ${oy}) scale(${k})"><clipPath id="glc"><path d="${GL}"/></clipPath><g clip-path="url(#glc)">${p3 ? bands(ly(fa[2]), B, 40 - 40 * w2 + 20 * w3) : ''}${p2 ? bands(ly(fa[1]), B2, 40 - 40 * w2) : ''}${fa[0] ? bands(ly(fa[0]), B, 40) : ''}</g>${lab(0, ly(.08), 1.0, '16 oz · 8 AM')}${lab(1, ly(.31), 2.0, '20 oz · 11 AM')}${lab(2, ly(.53), 2.8, '16 oz · 2 PM')}<path d="M54 44 L64 138" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/><path d="${GL}" fill="none" ${I} stroke-width="4"/></g>`;
  const drops = Array.from({length: 16}, (_, i) => { const u = s - .48; if (u <= 0 || u > .9) return ''; const a = -Math.PI * (.16 + .68 * rnd(i + 5)), v = 620 + 420 * rnd(i + 30), X = gx + Math.cos(a) * (70 + v * u * .55), Yy = surfG - 10 + Math.sin(a) * v * u * 1.15 + 1150 * u * u; return p('drop', X, Yy, 46 + 40 * rnd(i + 70), Math.cos(a) * 40, sm(u, 0, .08) * (1 - sm(u, .6, .88))); }).join('');
  const mk = persist ? `<clipPath id="cw"><rect width="${W}" height="${fl > 0 ? Math.max(0, y - 6 + 260 * ss(lin(fl, .45, .8))) : oy + 184 * k}"/></clipPath><g clip-path="url(#cw)">${M(t, {x, y, s: ms, rot, face, ...o, ...sp})}</g>` : '', over = fl > 0;
  return rect(0, 0, W, H, '#D9F0FF') + glass + drops + (over ? '' : mk) + water
    + (V ? title('d', 'Water counts too.', 450, 250, 76, s, .9) + `<g opacity="${sm(s, 1, 1.3)}">${N('hd', `${Math.round(oz)} / 83 oz`, 450, 1255, 120, '#0B63B0')}</g>` : title('d', 'Water', 300, 360, 78, s, .9) + title('d', 'counts too.', 300, 440, 78, s, 1) + `<g opacity="${sm(s, 1.1, 1.4)}">${N('hd', `${Math.round(oz)} / 83 oz`, 300, 540, 80, '#0B63B0')}</g>`)
    + (over ? wave(fy + 40, W, H, t, 18, 260) + mk : '');
}

/* 8 · 32-38 s · kitchen to diner */
const pot = put(potSVG(), -260, -156, 520, 312), diner = put(venueSVG('Diner'), -265, -194, 530, 388);
const pick = (x, y, s, r, a, b, col) => g(x, y, s, r, card(-130, -44, 260, 88, '#fff', 20) + circ(-100, 0, 13, col, `${I} stroke-width="3"`) + T('b', a, -76, -6, 25, K, 'start') + T('hd', b, -76, 27, 25, G, 'start'));
// one long jump that starts on the diner and lands on Monday's bar, across the cut
const LEAP = (V, W, q) => { const z = V ? 1.38 : 1.1, m = V ? 1.1 : 1.3, bar = V ? [97, 1190 - 395 * HT[0] - 55 * m] : [137, 800 - 430 * HT[0] - 55 * m]; return [...arc(q, W / 2 + (1325 - (V ? 1310 : 985)) * z, (V ? 1190 : 690) + (352 - 55 * 1.32 - 700) * z, ...bar, V ? 260 : 130), lerp(1.32 * z, m, ss(q))]; };
function s8(s, t, V, W, H){
  const gy = 700, z = V ? 1.38 : 1.1, cam = kf(s, [[1.9, 0], [2.5, 1], [3.85, 1], [4.45, 2]]), cX = V ? [250, 835, 1310] : [670, 800, 985], camX = cam < 1 ? lerp(cX[0], cX[1], cam) : lerp(cX[1], cX[2], cam - 1), gY = V ? 1190 : 690;
  const door = back(lin(s, .55, .85)) * (1 - E(s, 2, 2.4)), dx = 300 * (1 - .82 * door), cnt = [84, 79, 90, 71, 88].reduce((a, w, i) => a + w * E(s, 2.98 + i * .16, 3.1 + i * .16, out), 0), lid = land(s, 2.98, .12);
  const inside = rect(70, 190, 300, 520, '#DDF1FA', 34, `${I} stroke-width="5"`) + `<path d="M74 350H366M74 520H366" ${I} stroke-width="4"/>` + p('bottle', 185, 290, 90) + p('apple', 300, 295, 86) + p('banana', 185, 450, 90) + p('apple', 300, 455, 84) + p('bottle', 185, 620, 90) + p('banana', 300, 620, 88);
  const doorG = `<g transform="translate(70 0) scale(${dx / 300} 1)">${rect(0, 190, 300, 520, '#fff', 34, `${I} stroke-width="5"`)}<path d="M0 370H300M262 260v60M262 420v110" ${I} stroke-width="6" fill="none"/>${dx > 190 ? T('d', 'Pantry', 140, 640, 46, K, 'middle', `opacity="${sm(dx, 200, 285)}"`) : ''}</g>`;
  const tray = s < 2.5 ? [] : [L, R, Y, L, O].map((n, i) => { const a = 2.5 + i * .16, q = lin(s, a, a + .5); if (q <= 0 || q >= 1) return ''; const [x, y] = arc(q, 985, gy - 150, 790 + (i - 2) * 34, 500, 190); return circ(x, y, 24, n, `${I} stroke-width="5"`); });
  let ms = 1.32; const F0 = [455, gy - 55 * ms], PT = [1050, gy - 55 * ms], DN = [1325, 352 - 55 * ms]; let x, y, o, face = 'open', rot = 0, flip = false, sp = {};
  if (s < .5) { const q = lin(s, 0, .5); ms = lerp((V ? 1.55 : 1.4) / z, 1.32, q); const sx0 = V ? camX : camX - 380 / z, sy0 = gy + (200 - gY) / z; x = lerp(sx0, F0[0], ss(q)); y = Math.min(F0[1], gy + (lerp(-20, H + 60, sm(s, 0, .8)) - 34 - gY) / z); o = POSE.cheer; rot = 6 * Math.sin(s * 9) * (1 - q); }
  else if (s < 1.95) { [x, y] = F0; const h = hump(s, 1, 1.5); flip = true; o = s < .95 ? POSE.point : mix(POSE.cheer, POSE.leap, h * .4); y -= 26 * h; sp = land(s, .5); }
  else if (s < 2.5) { const q = lin(s, 1.95, 2.5); [x, y] = arc(q, ...F0, ...PT, 350); o = POSE.leap; rot = 360 * io(q); }
  else if (s < 3.85) { const h = Math.abs(Math.sin((s - 2.5) / .45 * Math.PI)); [x, y] = PT; y -= 30 * h; flip = true; o = mix(POSE.point, POSE.leap, h * .5); sp = land(s, 2.5); }
  else if (s < 4.45) { const q = lin(s, 3.85, 4.45); [x, y] = arc(q, ...PT, ...DN, 190); o = POSE.leap; rot = 360 * io(q); }
  else { [x, y] = DN; o = mix(POSE.cheer, POSE.point, E(s, 5, 5.3)); sp = land(s, 4.45); y -= 22 * hump(s, 4.5, 5); }
  const idea = pop(s, 1, .45) * (1 - E(s, 2.1, 2.35)), ix = V ? 250 : 660, iy = V ? 800 : 320;
  const world = rect(-1400, gy, 4400, 1200, '#3F9A62') + inside + doorG + (idea > 0 ? g(ix, iy, idea, 0, card(-190, -72, 380, 144, '#fff', 28) + T('d', 'Meal idea', -162, -18, 32, G, 'start') + T('b', 'Banana oats, 380 kcal', -162, 34, 33, K, 'start')) : '')
    + rect(620, 700, 340, 66, C, 14, `${I} stroke-width="5"`) + N('hd', `${Math.round(cnt)} g`, 790, 747, 46) + tray.join('') + gxy(790, 700, lid.sx, lid.sy, 0, g(0, -144, 1, 0, pot)) + gxy(1325, 700, 1 + .04 * (land(s, 4.45, .5).sx - 1), 1, 0, g(0, -182, 1, 0, diner)) + '';
  const cam8 = b => `<g transform="translate(${W / 2 - camX * z} ${gY - gy * z}) scale(${z})">${b}</g>`, jq = lin(s, 5.6, 6.5); if (jq) { const [a, b, c] = LEAP(V, W, jq); x = camX + (a - W / 2) / z; y = gy + (b - gY) / z; o = POSE.leap; rot = -360 * io(jq); ms = c / z; }
  const pk = (s > 4.5 ? pick(V ? 1112 : 1118, V ? 235 : 195, (V ? .92 : 1.18) * pop(s, 4.5, .4), -4, 'Grilled wrap', '440 kcal', L) + pick(V ? 1510 : 1552, V ? 200 : 170, (V ? .92 : 1.18) * pop(s, 4.7, .4), 4, 'Chili bowl', '330 kcal', O) + pick(V ? 1310 : 1130, V ? 800 : 318, (V ? 1 : 1.18) * pop(s, 4.9, .4), V ? 2 : 3, 'Side salad', '120 kcal', Y) : ''), mk = cam8(M(t, {x, y, s: ms, rot, face, flip, ...o, ...sp}));
  const ti = [['Meal ideas from', 'what you have.', .7, 1.85], ['Weigh the pot.', 'Log your bowl.', 2.4, 3.8], ['Eating out? Picks', 'that fit your day.', 4.4, 5.3]].map(([a, b, on, off]) => V ? title('d', a, 450, 235, 82, s, on, {off, max: 800}) + title('d', b, 450, 325, 82, s, on + .1, {off, max: 800}) : title('d', a + ' ' + b, 800, 852, 58, s, on, {off, fill: '#fff'})).join('');
  const dr = sm(s, 0, .8), st = Array.from({length: 7}, (_, i) => { const q = E(s, 5.4 + i * .035, 5.78 + i * .035, inn); return q ? rect(i * W / 7 - 1, H - H * q, W / 7 + 2, H + 5, i % 2 ? L : '#5CC27B') : ''; }).join('');
  return rect(0, 0, W, H, '#BDEBCB') + cam8(world + pk) + (s > .8 && s <= 5.4 ? mk : '') + ti + (s < .8 ? wave(lerp(-20, H + 60, dr), W, H, t, 18, 260) + mk : '') + st + (s > 5.4 ? mk : '');
}

/* 9 · 38-42 s · your week */
const HT = [.6, .84, .68, .86, .9, .94, 1], GOAL = .78;
const FL10 = V => V ? 1000 : 757;
const HOLD = (V, W) => [W / 2, V ? 880 : 640, V ? 2.1 : 2.05];
function s9(s, t, V, W, H){
  const cw = V ? 114 : 134, x0 = V ? 50 : 80, base = V ? 1190 : 800, hh = V ? 395 : 430, bw = cw - 20, fall = E(s, 3.4, 3.85, inn) * H, [hx, hy, hs] = HOLD(V, W), barY = hy - 146 * hs, goalY = base - hh * GOAL;
  const bx = i => x0 + i * cw + bw / 2, bt = i => base - hh * HT[i];
  const bars = HT.map((h, i) => { const k = E(s, i * .25 - .01, i * .25 + .36, k => back(ss(k))), H0 = H + 10; return rect(lerp(i * W / 7 - 1, x0 + i * cw, cl(k)), lerp(-5, bt(i), k) + fall, lerp(W / 7 + 2, bw, cl(k)), lerp(H0, hh * h, k), hexmix(i % 2 ? L : '#5CC27B', h >= GOAL ? G : L, sm(k, .15, .95)), 16 * cl(k)) + (k > .7 ? T('d', 'MTWTFSS'[i], bx(i), base + 52 + fall, 36, K, 'middle', `opacity="${sm(k, .7, 1)}"`) : ''); }).join('');
  const ln = E(s, 1.6, 2.1), mo = E(s, 3.35, 3.95), ly = lerp(goalY, barY, mo), lx0 = lerp(x0 - 20, hx - (V ? 315 : 440), mo), lx1 = lerp(x0 + cw * 7, hx + (V ? 315 : 440), mo);
  const line = `<path d="M${lx0} ${ly} H${lerp(lx0, lx1, ln)}" ${I} stroke-width="${lerp(5, 20, mo)}" stroke-dasharray="4 16" fill="none"/>` + (mo ? `<path d="M${lx0} ${ly} H${lx1}" ${I} stroke-width="${lerp(5, 20, mo)}" opacity="${sm(mo, 0, .3)}"/>` : '');
  const ms = V ? 1.1 : 1.3; let x, y, o, face = 'open', rot = 0, scl = ms, sp = {};
  if (s < 1.3) { const q = lin(s + 4 + 2, 5.6, 6.5), h = s > .5 && s < 1.3 ? Math.abs(Math.sin((s - .5) / .4 * Math.PI)) : 0; [x, y, scl] = LEAP(V, W, q); rot = q < 1 ? -360 * io(q) : 0; y -= 40 * h; o = mix(POSE.cheer, POSE.leap, q < 1 ? 1 : h); sp = land(s, .5, .18); }
  else if (s < 3.05) { const st = Math.min(6, (s - 1.3) / .28), i = Math.floor(st), f = st - i, j = Math.min(6, i + 1); [x, y] = i < 6 ? arc(f, bx(i), bt(i) - 55 * ms, bx(j), bt(j) - 55 * ms, V ? 46 : 34) : [bx(6), bt(6) - 55 * ms]; o = i < 6 ? mix({...POSE.stand, aL: [-34, -30, 10], aR: [34, -30, -10]}, POSE.leap, Math.sin(f * Math.PI)) : POSE.cheer; rot = i < 6 ? 6 * Math.sin(f * Math.PI) : 0; if (i < 6) o = {...o, dy: 0}; sp = i === 6 ? land(s, 2.98) : {}; }
  else if (s < 3.4) { [x, y] = [bx(6), bt(6) - 55 * ms]; y -= (V ? 10 : 40) * Math.abs(Math.sin((s - 3.05) / .35 * Math.PI)); o = POSE.cheer; }
  else { const q = lin(s, 3.4, 3.95); [x, y] = arc(q, bx(6), bt(6) - 55 * ms, hx, hy, 120); scl = lerp(ms, hs, io(q)); o = mix(POSE.cheer, {aL: [-64, -146, -14], aR: [64, -146, 14], lL: [-26, 48, -4], lR: [26, 48, 4]}, io(q)); }
  const rc = pop(s, 2.3, .55), rx = V ? 50 : 1110, ryy = V ? 390 : 270, rw = V ? 800 : 420, rh = V ? 200 : 520, off = (1 - rc) * 700, days = Math.round(lerp(3, 7, E(s, 2.4, 2.9))), hp = Math.round(lerp(2, 5, E(s, 2.7, 3.2)));
  const recap = rc ? `<g transform="translate(${off} ${fall})">${card(rx, ryy, rw, rh, '#1F5C3B', 40)}${V ? T('hd', `${days} days`, 110, 490, 76, '#fff', 'start') + T('b', 'logged', 112, 545, 38, '#CFE9D8', 'start') + T('hd', `${hp} of 7`, 460, 490, 76, '#fff', 'start') + T('b', 'protein goal hit', 462, 545, 38, '#CFE9D8', 'start') + p('trophy', 780, 490, 100, 0, pop(s, 3, .4)) : T('d', 'Weekly recap', 1155, 345, 38, '#9FDDB3', 'start') + T('hd', `${days} days`, 1155, 465, 92, '#fff', 'start') + T('b', 'logged', 1157, 515, 38, '#CFE9D8', 'start') + T('hd', `${hp} of 7`, 1155, 640, 92, '#fff', 'start') + T('b', 'hit protein goal', 1157, 690, 38, '#CFE9D8', 'start') + p('trophy', 1470, 738, 72, 0, pop(s, 3, .4))}</g>` : '';
  const oc = E(s, 3.5, 3.97, inn) * Math.hypot(W, H);
  return rect(0, 0, W, H, '#fff') + bars + recap + (V ? title('d', 'Your week,', 450, 235, 88, s, 1.5, {off: 3.35}) + title('d', 'at a glance.', 450, 330, 88, s, 1.6, {off: 3.35}) : title('d', 'Your week, at a glance.', 80, 120, 56, s, 1.6, {a: 'start', off: 3.35})) + (oc ? `<clipPath id="w9"><circle cx="${hx}" cy="${hy - 100}" r="${oc}"/></clipPath><g clip-path="url(#w9)">${rect(0, 0, W, H, O) + rect(0, FL10(V), W, H, '#F08C0A')}</g>` : '') + (ln ? line + (mo < .3 ? T('b', 'goal', bx(0), goalY - 16, 34, K, 'middle', `opacity="${ln * (1 - sm(s, 3.3, 3.45))}"`) : '') : '') + M(t, {x, y, s: scl, rot, face, ...o, ...sp});
}

/* 10 · 42-46 s · goals and sport */
function s10(s, t, V, W, H){
  const [hx, hy, hs] = HOLD(V, W), up = kf(s, [[.02, 1], [.28, 0, out], [.5, 1, back], [1.0, 1], [1.3, 0, out], [1.5, 1, back]]), thump = s < 3.4 ? [0, 1, 2, 3].reduce((a, q) => a + (s > q ? 9 * Math.exp(-(s - q) * 9) * Math.sin((s - q) * 26) * (1 - sm(s - q, .25, .45)) : 0), 0) : 0, dead = sm(s, 3.42, 3.95), fall = inn(dead) * (H + 700), hand = lerp(-74, -146, up), by = hy + hand * hs + thump, hw = V ? 315 : 440;
  const pk = pop(s, .5, .45), cardW = V ? 210 : 240, plates = [[-1, R, 'Protein', Math.round(165 * E(s, .5, 1.2)) + ' g'], [1, B, 'Water', Math.round(83 * E(s, .5, 1.2)) + ' oz']].map(([d, c, a, b]) => g(hx + d * hw, by, lerp(.55, 1, pk), 0, card(-cardW / 2, -125, cardW, 250, c, 40) + T('b', a, 0, -30, 40) + N('hd', b, 0, 52, V ? 62 : 70))).join('');
  const kc = pop(s, 1.5, .45), kcal = kc ? g(hx, by - 100, kc, 0, card(-190, -70, 380, 140, '#fff', 30) + N('hd', num(2400 * E(s, 1.5, 2.1)), -45, 26, 80) + T('b', 'kcal', 130, 24, 38)) : '';
  const ic = [['medal', -1.35, -.1, 1], ['shoe', -.82, .32, 1.25], ['whistle', .82, .32, 2], ['trophy', 1.35, -.1, 2.25]].map(([n, x, y, a]) => { const u = pop(s, a, .35); return u ? circ(hx + x * (V ? 270 : 440), hy + (V ? 10 : 30) + y * 160, 68 * u, C) + p(n, hx + x * (V ? 270 : 440), hy + (V ? 10 : 30) + y * 160, 116, (1 - u) * 60, u) : ''; }).join('');
  const drop = `<g transform="translate(0 ${fall}) rotate(${dead * 9} ${hx} ${H})">${rect(-400, -400, W + 800, H + 900, O)}${rect(-400, FL10(V), W + 800, H + 900, '#F08C0A')}${ic}<path d="M${hx - hw} ${by} H${hx + hw}" ${I} stroke-width="20"/>${plates}${kcal}${V ? title('d', 'Goals built', 450, 270, 82, s, .1) + title('d', 'from your stats.', 450, 358, 82, s, .2) + title('d', 'Sport tools when', 450, 1190, 74, s, 2) + title('d', 'you want them.', 450, 1272, 74, s, 2.1) : title('d', 'Goals built from your stats.', 800, 112, 62, s, .1) + title('d', 'Sport tools when you want them.', 800, 858, 54, s, 2)}</g>`;
  const legs = {lL: [lerp(-34, -28, up), lerp(40, 48, up), lerp(16, 2, up)], lR: [lerp(34, 28, up), lerp(40, 48, up), lerp(-16, -2, up)]}; let o = {aL: [-64, hand, lerp(20, -14, up)], aR: [64, hand, lerp(-20, 14, up)], ...legs}, x = hx, y = hy + (1 - up) * 8, face = up > .8 ? 'open' : 'happy', scl = hs;
  const e = lin(s, 3.4, 4); if (e) { o = mix(o, POSE.stand, E(s, 3.4, 3.6)); const EX = V ? 730 : 1190, EG = V ? 1150 : 760, es = V ? 1.7 : 1.9; [x, y] = arc(e, hx, hy, EX, EG - 55 * es, 130); scl = lerp(hs, es, ss(e)); face = 'wow'; }
  return rect(0, 0, W, H, C) + rect(0, V ? 1150 : 760, W, H, '#F0E4C4') + drop + M(t, {x, y: y + thump, s: scl, face, ...o});
}

/* 11 · 46-52 s · the price, flipped */
const stamp = (s, at, tx, x, y, r, c, fs = 40) => { const u = s - at; if (u < 0) return ''; const k = u < .1 ? lerp(2.1, .93, ss(u / .1)) : lerp(.93, 1, ss(cl((u - .1) / .1))), w = tx.length * fs * .66 + 64; return g(x, y, k, r, rect(-w / 2, -46, w, 92, c, 22, `${I} stroke-width="5"`) + T('d', tx, 0, fs * .36, fs), sm(u, 0, .05)); };
const COIN = (V, W) => [W / 2, V ? 560 : 265, V ? 520 : 340], MS12 = V => V ? 1.65 : 1.5;
function s11(s, t, V, W, H){
  const gy = V ? 1150 : 760, px = W / 2, sc = V ? .9 : .9, y0 = V ? 130 : -10, dropY = -900 * (1 - pop(s, .02, .55)), fk = E(s, .92, 1.36), sxf = Math.cos(fk * Math.PI), [cx, cy, cw] = COIN(V, W), end = E(s, 5.2, 5.75), ms = V ? 1.7 : 1.9, gX = V ? 730 : 1190, near = px + 190 * sc + 40;
  const E12 = eat(0, [9, 9.5, 10], [cx, cy, cw], MS12(V), !V);
  const ang = ((s > 1 ? 7 * Math.exp(-(s - 1) * 2.4) * Math.sin((s - 1) * 9) : 0) + 1.2 * Math.sin(s * 2)) * (1 - E(s, 4.7, 5.15)), midY = y0 - 40 + (110 + 330) * sc;
  const tg = s < 5.2 ? `<g transform="translate(0 ${dropY})">${tag(px, ang, sc, fk > .5, Math.max(.03, Math.abs(sxf)), y0)}</g>` : g(lerp(px, cx + E12.shift, end), lerp(midY, cy, end), 1, 720 * end, circ(0, 0, cw * .417 * back(lin(end, .5, 1)), '#fff', end > .5 ? `stroke="${K}" stroke-width="7" stroke-opacity="${1 - sm(s, 5.4, 5.7)}"` : '') + (end < .85 ? `<g transform="scale(${1 - (end / .85) ** 1.5}) translate(0 ${-330 * sc})"><g transform="scale(${sc})"><path d="M-190 130 L0 10 L190 130 V610 H-190z" fill="${L}" ${I} stroke-width="7"/><circle cx="0" cy="92" r="20" fill="${C}" ${I} stroke-width="5"/>${T('hd', '$0', 0, 370, 205)}${T('d', 'Free to use.', 0, 480, 46)}</g></g>` : '')) + (s < 5.6 ? `<path d="M${px} -100 V${lerp(150, -120, sm(s, 5.2, 5.5))}" ${I} stroke-width="5"/>` : '');
  let x = gX, o, face = 'open', rot = 0, flip = false, dy = 0, sp = {};
  if (s < .7) { o = {...POSE.stand, aL: [-26, -56, 14], aR: [26, -56, -14]}; face = s < .15 ? 'wow' : 'bonk'; if (s > .3) face = 'wow'; sp = land(s, .32, .12); flip = true; }
  else if (s < 1.05) { const q = E(s, .7, .95); x = lerp(gX, near + (V ? -40 : 0), q); dy = -30 * Math.sin(sm(s, .88, 1.05) * Math.PI); if (q < 1) { const r = run(s * 3.6); o = {...r, dy: r.dy * (1 - sm(s, .82, .88)) + dy}; } else o = {...POSE.point, aR: [54, -60, 0]}; flip = true; }
  else { x = near + (V ? -40 : 0) + (V ? 60 : 130) * E(s, 1.05, 1.4); const h = [1.5, 1.75, 2].reduce((a, q) => a + (s > q - .12 && s < q + .12 ? Math.cos((s - q) / .24 * Math.PI) : 0), 0); dy = -34 * h; flip = s < 1.5; o = mix(POSE.cheer, POSE.leap, h); sp = land(s, 1.4, .15); if (s > 2.3 && s < 5.1) { o = {...POSE.stand, aL: [-52, 14 + 7 * Math.sin(s * 9), 4]}; face = 'happy'; flip = false; } if (s > 5.1) { face = 'wow'; o = POSE.cheer; } }
  let y; if (s > 5.1) { const q = lin(s, 5.1, 5.9); [x, y] = arc(q, x, gy - 55 * ms, E12.x, E12.F - 55 * MS12(V), V ? 200 : 170); o = q < 1 ? POSE.leap : POSE.stand; sp = land(s, 5.9); rot = -360 * io(q); dy = 0; flip = false; }
  const oc = E(s, 5.35, 5.9) * Math.hypot(W, H), bye = E(s, 5.1, 5.45, inn);
  const st = V ? stamp(s, 1.5, 'No account', 215, 812, -7, Y, 42) + stamp(s, 1.75, 'No ads', 190, 930, 5, B, 42) + stamp(s, 2, 'Log stays on your phone', 302, 1050, -3, P, 32) : stamp(s, 1.5, 'No account', 300, 240, -8, Y, 44) + stamp(s, 1.75, 'No ads', 290, 420, 5, B, 44) + stamp(s, 2, 'Log stays on your phone', 1290, 250, 5, P, 35);
  const plus = title('b', PLANS_LINE, W / 2, V ? 1222 : 806, V ? 46 : 38, s, 2.4) + PLANS.map(([n, c], k) => { const u = pop(s, 2.5 + k * .25, .4), col = [Y, P, L][k]; return !u ? '' : V ? g(155 + k * 295, 1306, u, 0, rect(-134, -58, 268, 116, col, 28, `${I} stroke-width="5"`) + T('d', n, 0, -14, 34) + T('hd', c, 0, 38, 52)) : g(425 + k * 375, 854, u, 0, rect(-177, -32, 354, 64, col, 32, `${I} stroke-width="5"`) + T('d', n, -148, 11, 28, K, 'start') + T('hd', c, 150, 13, 38, K, 'end')); }).join('');
  const out2 = bye ? `transform="translate(0 ${bye * H})"` : '';
  return rect(0, 0, W, H, C) + rect(0, gy, W, H, '#F0E4C4') + `<g ${out2}>${st}${plus}</g>` + (oc ? `<clipPath id="w11"><circle cx="${cx + E12.shift}" cy="${cy}" r="${oc}"/></clipPath><g clip-path="url(#w11)">${rect(0, 0, W, H, G) + rect(0, E12.F, W, H, G2)}</g>` : '') + tg + burst(s, 1.14, px, midY, 16, [Y, B, P, '#fff', O], 760, 40, 1300, 15, 1) + M(t, {x, ...(y == null ? {gy} : {y}), s: lerp(ms, MS12(V), sm(s, 5.1, 5.9)), dy, face, flip, ...o, rot: rot || o.rot || 0, ...sp});
}

/* 12 · 52-60 s · the sign-off */
// a peeled banana held in his hand; n = how many bites are gone
const banana = (hx, hy, rot, n, k) => `<g transform="translate(${hx} ${hy}) rotate(${rot}) scale(${k})"><mask id="bn" maskUnits="userSpaceOnUse" x="-40" y="-60" width="80" height="90"><rect x="-40" y="-60" width="80" height="90" fill="#fff"/>${n ? [-6, 6].map(d => circ(d, -44 + n * 12, 8, '#000')).join('') + rect(-20, -60, 40, 14 + n * 12, '#000') : ''}</mask><g mask="url(#bn)"><path d="M-8 4 Q-11 -20 -5 -38 Q0 -46 5 -38 Q11 -20 8 4z" fill="#FFF3C4" ${I} stroke-width="3.2"/></g>${n ? `<path d="M-9 ${-37 + n * 12} q4.500 6 9 0 q4.500 6 9 0" fill="none" ${I} stroke-width="3"/>` : ''}<path d="M-8 -6 Q-22 -6 -21 12 Q-12 10 -5 4z M8 -6 Q22 -6 21 12 Q12 10 5 4z" fill="${Y}" ${I} stroke-width="3.2"/><path d="M-8 -8 Q0 0 8 -8 L7 14 Q0 20 -7 14z" fill="${Y}" ${I} stroke-width="3.2"/></g><circle cx="${hx}" cy="${hy + 4}" r="8" fill="${C}" stroke="${K}" stroke-width="3.6"/>`;
function s12(s, t, V, W, H){
  const [cx, cy, cw] = COIN(V, W), wy = V ? 950 : 565, by = V ? 1150 : 755, ms = MS12(V), bt = [.5, 1, 1.5], e = eat(s, bt, [cx, cy, cw], ms, !V), bp = (s * 2) % 1, beat = s < 4 ? .025 * (bp < .14 ? ss(bp / .14) : Math.exp(-(bp - .14) * 5)) * sm(s, 2.4, 2.6) : 0;
  const ICO = V ? [['apple', 150, 300], ['drop', 770, 290], ['popcorn', 95, 520], ['trophy', 140, 710], ['sun', 450, 210], ['shoe', 170, 1370], ['bottle', 450, 1420], ['medal', 730, 1370]] : [['apple', 170, 150], ['drop', 340, 300], ['popcorn', 150, 400], ['sun', 420, 110], ['shoe', 1450, 150], ['trophy', 1270, 110], ['bottle', 1430, 370], ['medal', 1350, 520]];
  const icons = ICO.map(([nm, x, y], i) => { const k = E(s, 1.6 + i * .09, 2.7 + i * .09, out); if (!k) return ''; const a = (1 - k) * .8, dx = x - cx, dy = y - cy, r = 1 + (1 - k) * 1.9, X = cx + (dx * Math.cos(a) - dy * Math.sin(a)) * r, Yy = cy + (dx * Math.sin(a) + dy * Math.cos(a)) * r, bob = 7 * Math.sin(s * Math.PI * .75 + i); return p(nm, X, Yy + bob, V ? 104 : 112, (1 - k) * 160 + (i % 2 ? 6 : -6), .4 + .6 * k); }).join('');
  const u = pop(s, 2.5, .5); let o, face = e.face, x = e.x, hop = 0, sp = {}, front = '', wink = false;
  if (s < 2.05) o = e.o;
  else if (s < 4) { x += (V ? 48 : -30) * sm(s, 2.05, 2.45); hop = -26 * hump(s, 2.5, 4) / ms; o = mix(POSE.stand, {...POSE.cheer, aL: [-54, 4, 8]}, sm(s, 2.05, 2.4)); }
  else { x += V ? 48 : -30; const got = E(s, 4.1, 4.45), B1 = 5, B2x = 6; let near = 0, l = 0; for (const b of [B1, B2x]) { near += E(s, b - .4, b - .08) * (1 - E(s, b + .3, b + .65)); l += E(s, b - .12, b) * (1 - E(s, b + .06, b + .24)); } const n = s < B1 ? 0 : s < B2x ? 1 : 2, chew = (s > 5.1 && s < 5.75) || (s > 6.1 && s < 7) ? Math.sin(s * 26) : 0, br = .012 * Math.sin((s - 4.4) * 3.2) * sm(s, 4.4, 5);
    const hx = lerp(50, 27, near), hy = lerp(-16, -20 - n * 5, near); o = mix({...POSE.cheer, aL: [-54, 4, 8]}, {...POSE.stand, aL: [-46, 2, 8], aR: [hx, hy, -14]}, got); o.headX = 4 * near + 3 * l; o.headRot = 5 * near; sp = s < 4.4 ? land(s, 4, .2) : {sy: 1 + .02 * chew + br, sx: 1 - .02 * chew - br};
    face = [B1, B2x].some(b => s > b - .28 && s < b) ? 'chomp' : (s >= 5 && s < 5.75) || (s >= 6 && s < 7) ? 'munch' : s > 7 ? 'happy' : 'open'; wink = s > 5.2 && s < 5.65; if (got > .02) front = banana(o.aR[0], o.aR[1], lerp(12, -32, near), n, got); }
  const quiet = s > 7;
  return rect(0, 0, W, H, G) + rect(0, e.F, W, H, G2) + icons + g(e.cx, cy, 1 + beat, e.phi, mark(0, 0, cw, '#fff', G, e.b, E(s, 2, 2.45))) + title('d', 'munchmark', cx, wy, V ? 106 : 130, s, 1.75, {fill: '#fff'}) + title('b', 'Calories without the markup.', cx, wy + (V ? 92 : 78), V ? 54 : 48, s, 2.05, {fill: '#D8F2DF'})
    + (u ? g(cx, by, u * (1 + beat), 0, rect(-(V ? 330 : 280), -58, V ? 660 : 560, 116, Y, 58) + T('d', SITE, 0, 17, V ? 56 : 48)) : '') + burst(s, 4, cx, cy, 26, [Y, R, B, P, L, '#fff'], V ? 1000 : 950, 60, 1100, 17, 1.5)
    + crumbs(s, bt, e.mouth) + M(t, {x, gy: e.F, s: ms, dy: hop, face, wink, front, ...o, ...sp, blink: quiet ? t > 59.2 && t < 59.32 : undefined, tailRot: quiet ? 6 * Math.sin(t * 3) : undefined});
}

export const CUTS = [0, 4, 8, 12, 18, 24, 28, 32, 38, 42, 46, 52, 60], SC = [s1, s2, s3, s4, s5, s6, s7, s8, s9, s10, s11, s12];
const mv = (x, y, b) => `<g transform="translate(${x} ${y})">${b}</g>`;
const memo = new Map();
const pose = (i, V) => { const k = i + (V ? 1e5 : 0); if (!memo.has(k)) { if (memo.size > 400) memo.clear(); PB.probe = []; shot(i / 60, V); memo.set(k, PB.probe.pop()); PB.probe = null; } return memo.get(k); };
export function frame(t, V){ const i = t * 60, ps = []; for (let d = -4; d <= 4; d++) if (i + d >= 0 && i + d < 3600) ps.push({d, o: pose(Math.round((i + d) * 1e4) / 1e4, V)}); PB.blend = settle(ps); const r = shot(t, V); PB.blend = null; return r; }
function shot(t, V){
  const W = V ? 900 : 1600, H = V ? 1600 : 900; let i = CUTS.findIndex((c, k) => t >= c && t < CUTS[k + 1]); if (i < 0) i = 11; const s = t - CUTS[i];
  const base = SC[i](s, t, V, W, H);
  // the three cuts where the camera itself travels: both worlds are on screen at once
  if (t > 17.45 && t < 18) { const k = ss(lin(t, 17.45, 18)); return mv(0, (1 - k) * H, s5(0, t, V, W, H, false)) + mv(0, -k * H, base); }
  if (t > 23.62 && t < 24) { const k = ss(lin(t, 23.62, 24)); return mv((1 - k) * W, 0, s6(0, t, V, W, H, false)) + mv(-k * W, 0, base); }
  if (t > 27.6 && t < 28) { const k = ss(lin(t, 27.6, 28)); const m6 = V ? 1.75 : 1.5, m7 = V ? 1.55 : 1.4, j = io(lin(t, 27.6, 28)), y6 = FL5(V) - 46 - 55 * m6; return mv(0, -k * H, s6(s, t, V, W, H, false)) + mv(0, (1 - k) * H, s7(0, t, V, W, H, false)) + M(t, {x: lerp(V ? 440 : 830, 850 - (V ? 400 : 0), j), y: lerp(y6, 110, j), s: lerp(m6, m7, j), rot: -200 * j, face: 'wow', ...mix(POSE.leap, POSE.tuck, j)}); }
  return base;
}
