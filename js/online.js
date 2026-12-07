// Online nutrition search: Open Food Facts (worldwide packaged foods) plus USDA FoodData Central
// (US branded labels and typical dishes, public domain). FoodData Central needs a free api.data.gov key. In order:
// the person's own key from Settings, then Munchmark's server (it holds the app's key and caches answers),
// then USDA's shared DEMO_KEY, which allows only about 30 searches an hour per internet connection.
import { searchProducts, offP100, displayName } from './off.js';

const FDC = 'https://api.nal.usda.gov/fdc/v1/foods/search';
// FoodData Central nutrient numbers -> the app's nutrient order
const NUM = {'208':0,'203':1,'205':2,'204':3,'291':4,'269':5,'606':6,'601':7,'307':8,'306':9,'301':10,'303':11,'304':12,'309':13,'320':14,'401':15,'328':16,'418':17,'435':18,'255':19};
const toks = s => String(s || '').toLowerCase().replace(/[’']/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').split(' ').filter(w => w.length >= 2 && !/^(and|the|with|of|in)$/.test(w));
const title = s => String(s || '').toLowerCase().replace(/\b([a-z])([a-z']*)/g, (m, a, b) => a.toUpperCase() + b).replace(/\b(Oz|Fl|Pk|Ct)\b/g, x => x.toLowerCase());

let blockedUntil = 0, defaultKey = '', proxy = '', proxyState = 'unknown', proxyBlockedUntil = 0;
// the person's own api.data.gov key from Settings, used when a caller doesn't pass one
export function setFdcKey(k){ defaultKey = String(k || '').trim(); }
// Munchmark's server ('' for none); proxyState becomes 'nokey' once it says it has no USDA key
export function setFdcProxy(url){ proxy = String(url || '').trim().replace(/\/+$/, ''); proxyState = 'unknown'; }
// enough USDA searches to spend some on search-as-you-type (not the shared DEMO_KEY)
export const fdcRoomy = () => !!defaultKey || (!!proxy && proxyState !== 'nokey' && Date.now() >= proxyBlockedUntil);
const CK = 'macrolens.fdccache.v1';
function cacheGet(k){ try { const c = JSON.parse(localStorage.getItem(CK) || '{}'), e = c[k]; return e && Date.now() - e.t < 7 * 864e5 ? e.v : null; } catch { return null; } }
function cacheSet(k, v){
  try {
    const c = JSON.parse(localStorage.getItem(CK) || '{}'); c[k] = {t:Date.now(), v};
    const keys = Object.keys(c); if (keys.length > 80) for (const x of keys.sort((a, b) => c[a].t - c[b].t).slice(0, keys.length - 80)) delete c[x];
    localStorage.setItem(CK, JSON.stringify(c));
  } catch {}
}
export function fdcItem(f){
  const p = new Array(20).fill(0);
  let kj = 0, folTot = 0, vitDiu = 0;
  for (const n of f.foodNutrients || []){
    const num = String(n.nutrientNumber ?? ''), v = Number(n.value);
    if (!Number.isFinite(v)) continue;
    if (num === '268') { kj = v; continue; }
    if (num === '417') { folTot = v; continue; }
    if (num === '324') { vitDiu = v; continue; }
    const k = NUM[num]; if (k != null) p[k] = v;
  }
  if (!p[0] && kj) p[0] = kj / 4.184;
  if (!p[18] && folTot) p[18] = folTot;
  if (!p[16] && vitDiu) p[16] = vitDiu / 40;
  const unit = String(f.servingSizeUnit || '').toLowerCase();
  const sg = /^(g|grm|ml|mlt)$/.test(unit) ? Number(f.servingSize) || 0 : 0;
  const hh = String(f.householdServingFullText || '').trim();
  return {src:'fdc', id:'fdc' + f.fdcId, fdcId:f.fdcId, dataType:f.dataType, name:title(f.description), brand:title(f.brandName || f.brandOwner || ''), upc:f.gtinUpc || '',
    servingG:sg, servingD:sg ? (hh && !/^\d+(\.\d+)?\s*(g|ml)$/i.test(hh) ? `${hh.toLowerCase()} (${Math.round(sg)} ${unit.startsWith('m') ? 'ml' : 'g'})` : `${Math.round(sg)} ${unit.startsWith('m') ? 'ml' : 'g'}`) : '', p};
}
async function getWithTimeout(url, ms = 12000){
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), ms);
  try { return await fetch(url, {signal:ctl.signal}); } finally { clearTimeout(t); }
}
// Munchmark's server: the foods, or null when it can't help (no key, down) so the caller asks USDA itself
async function viaProxy(q){
  if (!proxy || proxyState === 'nokey' || Date.now() < proxyBlockedUntil) return null;
  let r;
  // unreachable, too slow, or an older server whose "not found" the browser blocks: leave it alone for a while
  try { r = await getWithTimeout(`${proxy}/usda/search?q=${encodeURIComponent(q.toLowerCase().trim())}`, 8000); } catch { proxyBlockedUntil = Date.now() + 10 * 60e3; return null; }
  // 501: no USDA key there yet · 404: an older server without this route · 403: this copy of the app isn't on its list
  if (r.status === 501 || r.status === 404 || r.status === 403) { proxyState = 'nokey'; return null; }
  if (r.status === 429) { proxyBlockedUntil = Date.now() + 10 * 60e3; return null; }
  if (!r.ok) return null;
  try { const j = await r.json(); proxyState = 'ok'; return j.foods || []; } catch { return null; }
}
// demo:false never falls back to the shared DEMO_KEY (search-as-you-type would use it up)
export async function searchFDC(q, key = defaultKey, {demo = true} = {}){
  const k = 'q:' + q.toLowerCase().trim();
  const hit = cacheGet(k); if (hit) return hit;
  let foods = key ? null : await viaProxy(q);
  if (!foods) {
    if (!key && !demo) throw new Error('skip');
    if (!key && Date.now() < blockedUntil) throw new Error('rate');
    const url = `${FDC}?api_key=${encodeURIComponent(key || 'DEMO_KEY')}&query=${encodeURIComponent(q)}&dataType=${encodeURIComponent('Branded,Survey (FNDDS)')}&pageSize=20`;
    let r;
    // USDA's "too many requests" can come without the header browsers need, so it looks like a failed connection
    try { r = await getWithTimeout(url); } catch (e) { if (!key) blockedUntil = Date.now() + 5 * 60e3; throw e; }
    if (key && (r.status === 401 || r.status === 403)) throw new Error('key');   // the person's own key was turned down
    if (r.status === 429 || r.status === 403) { if (!key) blockedUntil = Date.now() + 15 * 60e3; throw new Error('rate'); }
    if (!r.ok) throw new Error('http ' + r.status);
    foods = (await r.json()).foods || [];
  }
  const items = foods.map(fdcItem).filter(x => x.p[0] > 0 || x.p[1] + x.p[2] + x.p[3] > 0);
  cacheSet(k, items);
  return items;
}
export function offItem(p){
  return {src:'off', id:'off' + p.code, code:p.code, name:displayName(p), brand:p.brands || '', servingG:p.servingG || 0, servingD:p.servingG ? (p.servingSize || '1 serving') : '', p:offP100(p.nutriments), image:p.image || ''};
}
// both sources at once, merged and ranked by how well the name and brand match the words typed
export async function searchOnline(q, {fdcKey = '', fdc = true, demo = true} = {}){
  const errors = []; let a = [], b = [];
  await Promise.all([
    searchProducts(q, {fallback:false}).then(r => { a = r.map(offItem); }).catch(() => errors.push('off')),
    fdc ? searchFDC(q, fdcKey || defaultKey, {demo}).then(r => { b = r; }).catch(e => { if (e.message !== 'skip') errors.push(e.message === 'rate' ? 'fdc-rate' : e.message === 'key' ? 'fdc-key' : 'fdc'); }) : Promise.resolve(),
  ]);
  const qt = toks(q);
  const score = it => {
    const t = toks(`${it.brand} ${it.name}`);
    const hit = qt.filter(w => t.some(x => x === w || (w.length >= 4 && (x.startsWith(w) || w.startsWith(x)) && x.length >= 4))).length;
    let s = qt.length ? hit / qt.length : 0;
    s += 0.15 * (t.length ? qt.filter(w => t.includes(w)).length / t.length : 0);
    if (it.servingG) s += 0.04;
    if (!(it.p[0] > 0)) s -= 0.3;
    return s;
  };
  const seen = new Set();
  const items = [...a, ...b].map(it => ({...it, score:score(it)})).filter(it => it.score >= 0.34).sort((x, y) => y.score - x.score)
    .filter(it => { const k = toks(`${it.brand} ${it.name}`).join(' ') + '|' + Math.round(it.p[0]); if (seen.has(k)) return false; seen.add(k); return true; });
  return {items:items.slice(0, 20), errors};
}
// For a food named in general terms ("pad thai", "oat milk latte"): of the products carrying every typed word, the one
// with calories closest to their median, so one odd entry (a dry kit, a per-serving number typed as per-100 g) doesn't
// decide it. null when none carries every word.
export function typicalPick(items){
  const all = (items || []).filter(it => it.score >= 1 && it.p[0] > 0);
  if (all.length < 3) return all[0] || null;
  const ks = all.map(it => it.p[0]).sort((a, b) => a - b), n = ks.length;
  const mid = n % 2 ? ks[(n - 1) / 2] : (ks[n / 2 - 1] + ks[n / 2]) / 2;
  // near the median wins; a listed serving size counts for a little, since without one the app has to guess 100 g
  const off = it => Math.abs(it.p[0] - mid) / Math.max(mid, 1) + (it.servingG ? 0 : 0.15);
  return all.slice().sort((a, b) => off(a) - off(b) || b.score - a.score)[0];
}
export const webSearchURL = q => `https://www.google.com/search?q=${encodeURIComponent(`${q} nutrition facts`)}`;
