// Send to MatFuel: what's logged here (foods, water, the morning weigh-in) goes to MatFuel's team server under a
// link code MatFuel made, and MatFuel picks it up, so a wrestler using both apps only logs once.
// Only when the person connects it. Only the last 7 days are sent, as numbers and food names (no photos).
import { MATFUEL_SERVER } from './config.js';

export const matfuelOffered = () => !!MATFUEL_SERVER;
export const cleanCode = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
export const validCode = v => /^[A-HJKMNP-Z2-9]{20}$/.test(cleanCode(v));
export const prettyCode = v => cleanCode(v).replace(/(.{5})(?=.)/g, '$1-');

const DAYS = 7;
const pad = n => String(n).padStart(2, '0');
const isoDay = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const r1 = n => Math.round(n * 10) / 10;

/** The last 7 days as MatFuel wants them. totalsOf(entry) gives an entry's totals; waterOz(date) the day's water. */
export function buildDays(days, totalsOf, waterOz, now = new Date()){
  const out = {};
  for (let i = 0; i < DAYS; i++){
    const d = new Date(now); d.setDate(d.getDate() - i);
    const date = isoDay(d), day = days[date] || {};
    const foods = (day.entries || []).map(e => {
      const t = totalsOf(e), at = new Date(e.time);
      const f = {id: String(e.id || '').slice(0, 40), name: String(e.name || 'Food').slice(0, 60), meal: e.meal || 'snack',
        kcal: Math.round(t.calories || 0), P: r1(t.protein_g || 0), C: r1(t.carbs_g || 0), F: r1(t.fat_g || 0),
        fiber: r1(t.fiber_g || 0), Na: Math.round(t.sodium_mg || 0)};
      if (!isNaN(at)) f.min = at.getHours() * 60 + at.getMinutes();
      if (e.portionG) f.amount = `${Math.round(e.portionG)} g`;
      return f;
    }).filter(f => f.id);
    const out1 = {foods};
    const oz = waterOz(date); if (oz > 0) out1.water = r1(oz);
    const lb = Number(day.weights && day.weights.morning); if (lb >= 50 && lb <= 600) out1.weight = r1(lb);
    out[date] = out1;
  }
  return out;
}

async function post(path, body, keepalive = false){
  let r;
  try { r = await fetch(`${MATFUEL_SERVER}${path}`, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body), keepalive}); }
  catch { throw new Error(navigator.onLine === false ? 'You’re offline. It’ll send when you’re back online.' : 'Couldn’t reach MatFuel’s server.'); }
  let j = null; try { j = await r.json(); } catch {}
  if (!r.ok) throw new Error((j && j.error) || 'MatFuel’s server had a problem.');
  return j;
}
export const sendDays = (code, days, keepalive) => post('/link/put', {link: cleanCode(code), days}, keepalive);
export const forgetDays = code => post('/link/forget', {link: cleanCode(code)});

const hash = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };

/** Sends a little after something changes (and right away when the app goes to the background), skipping unchanged weeks. */
export function makeSender({getCode, build, onSent, onError}){
  let timer = 0, last = '';
  async function flush(keepalive = false){
    clearTimeout(timer);
    const code = getCode(); if (!code || !matfuelOffered()) return;
    const days = build(), h = hash(code + JSON.stringify(days));
    if (h === last) return;
    try { const j = await sendDays(code, days, keepalive); last = h; onSent && onSent(j && j.at); }
    catch (e) { onError && onError(e.message); }
  }
  const soon = (ms = 4000) => { if (!getCode()) return; clearTimeout(timer); timer = setTimeout(() => flush(), ms); };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); else soon(500); });
  return {soon, flush, reset: () => { last = ''; }};
}
