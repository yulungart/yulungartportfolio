// Oyunun kuralları: bölümler, fizik, düğmeler, rüzgâr. Ekrana hiçbir şey çizmez.
// Birim: 1 kare = 40. Ekran 32x18 kare. Karakterin x'i ortası, y'si ayağıdır.
(function (root) {
const K = 40, HW = 14, HH = 56, GRAV = 1900, ZIPLA = 632, HIZ = 240, SUNK = 12;
const RUZGAR = { sakin: 5.5, uyari: 1.6, esinti: 2.4 };

// ---- bölümler
// zemin(satır, boşluklar) bir kat çizer. havuz: 's' su, 'a' ateş, 'd' diken, 'u' çukur düğme yuvası.
function harita(kur) {
  const g = Array.from({ length: 18 }, (_, r) => Array.from({ length: 32 }, (_, c) => (!r || r == 17 || !c || c == 31 ? '#' : '.')));
  const koy = (r, a, b, ch) => { for (let c = a; c <= b; c++) g[r][c] = ch; };
  kur({
    kat: (r, a, b) => koy(r, a, b, '#'), bos: (r, a, b) => koy(r, a, b, '.'),
    havuz: (r, a, b, ch) => koy(r, a, b, ch), blok: (c, r0, r1) => { for (let r = r0; r <= r1; r++) g[r][c] = '#'; }
  });
  return g;
}
const sis = (r, a, b) => Array.from({ length: b - a + 1 }, (_, i) => ({ x: (a + i) * K, y: r * K, w: K }));

const BOLUM = [
{ ad: 'Bahçe', sure: 75, renk: 0, bas: { f: 2, l: 4 }, kapi: { f: 26, l: 29 },
  g: harita(h => {
    h.kat(12, 1, 27); h.bos(12, 14, 20); h.kat(7, 5, 30);
    h.havuz(17, 7, 8, 's'); h.havuz(17, 11, 12, 'a'); h.havuz(17, 21, 22, 'd');
    h.havuz(7, 9, 11, 's'); h.havuz(7, 15, 17, 'a');
  }),
  tet: [{ id: 'a1', tip: 'dugme', c: 25, r: 17 }, { id: 'a2', tip: 'dugme', c: 25, r: 12 }, { id: 'p', tip: 'saksi', c: 8, r: 12 }, { id: 'k', tip: 'kandil', c: 19, r: 7 }],
  asansor: [{ x: 28 * K, w: 3 * K, y0: 680, y1: 480, hep: ['a1', 'a2'] }],
  yaprakBasamak: [{ x: 3 * K, y: 400, w: 80, id: 'p' }, { x: K, y: 320, w: 80, id: 'p' }],
  engel: [{ c: 22, r0: 1, r1: 6, hep: ['k'] }],
  sis: sis(12, 14, 20), saat: { c: 23, r: 12 },
  yap: { f: [[7.5, 15], [17, 10], [10, 5]], l: [[11.5, 15], [12, 10.8], [16, 5]] },
  ipucu: [[1, 10, 17, 'Biri suyu geçer, öteki ateşi. Ötekinin yerinden zıpla.'], [18, 23, 17, 'Diken ikinize de zarar verir. Zıplayın.'], [24, 30, 17, 'Biri düğmede dursun, öteki yukarı çıksın.'], [24, 30, 12, 'Düğmeye bas, arkadaşını yukarı al.'],
    [13, 23, 12, 'Sis taşları yalnızca {l} yakındayken tutar.'], [1, 9, 12, '{f} saksıda dursun, basamak büyüsün.'], [12, 21, 7, '{l} kandili yaksın, kapı açılsın.'], [23, 30, 7, 'Herkes kendi kapısına.']] },
{ ad: 'İki yol', sure: 100, renk: 1, bas: { f: 2, l: 4 }, kapi: { f: 27, l: 29 },
  g: harita(h => {
    h.kat(12, 1, 28); h.kat(7, 5, 30);
    h.havuz(17, 7, 12, 's'); h.havuz(17, 16, 21, 'a'); h.blok(23, 16, 16); h.havuz(17, 27, 27, 'u');
    h.havuz(12, 15, 19, 'a'); h.havuz(12, 7, 11, 'd'); h.havuz(7, 17, 19, 's'); h.havuz(7, 22, 24, 'a');
  }),
  tet: [{ id: 't', tip: 'dugme', c: 27, r: 17 }, { id: 'p1', tip: 'dugme', c: 5, r: 12 }, { id: 'p2', tip: 'dugme', c: 2, r: 12 }, { id: 'g', tip: 'dugme', c: 14, r: 7 }],
  tas: { c: 25, r: 17 },
  asansor: [{ x: 29 * K, w: 80, y0: 680, y1: 480, hep: ['t'], dongu: 1 }, { x: 7 * K, x1: 10 * K, w: 80, y0: 440, y1: 440, hep: [], dongu: 1 }],
  yaprakBasamak: [{ x: 3 * K, y: 400, w: 80, id: 'cift' }, { x: K, y: 320, w: 80, id: 'cift' }], cift: ['p1', 'p2'],
  engel: [{ c: 12, r0: 4, r1: 6, hep: ['g'] }],
  sis: sis(10, 15, 19), saat: { c: 25, r: 12 },
  yap: { f: [[10, 15], [17, 8.6], [18, 5]], l: [[19, 15], [17, 11.2], [23, 5]] },
  ipucu: [[1, 13, 17, 'Su çok geniş. {l}, {f:in} başına çıksın.'], [14, 22, 17, 'Şimdi {l} taşısın, {f} üstüne çıksın.'], [23, 30, 17, 'Taşı düğmenin üstüne itin.'],
    [13, 23, 12, '{l} ateşte yürüsün, {f} üstteki sis taşlarında.'], [6, 12, 12, 'Taş gelince zıplayın.'], [1, 5, 12, 'İki düğmeye aynı anda basın.'], [5, 15, 7, 'Duvar yüksek. Biri ötekinin başından zıplasın.'], [25, 30, 7, 'Herkes kendi kapısına.']] },
{ ad: 'Zirve', sure: 120, renk: 2, bas: { f: 2, l: 4 }, kapi: { f: 27, l: 29 }, ruzgar: 1,
  g: harita(h => {
    h.kat(12, 1, 27); h.kat(7, 5, 30); h.bos(7, 19, 23);
    h.blok(6, 16, 16); h.havuz(17, 7, 8, 'd'); h.blok(15, 16, 16); h.havuz(17, 16, 17, 's'); h.havuz(17, 19, 20, 'a'); h.blok(25, 16, 16);
    h.havuz(12, 15, 16, 'a'); h.havuz(12, 9, 10, 's');
    h.blok(9, 5, 6); h.havuz(7, 10, 12, 'd'); h.blok(18, 5, 6);
  }),
  tet: [{ id: 'h1', tip: 'dugme', c: 23, r: 12 }, { id: 'h2', tip: 'dugme', c: 17, r: 12 }, { id: 'h3', tip: 'dugme', c: 19, r: 12, renk: 1 }, { id: 'h4', tip: 'dugme', c: 12, r: 12, renk: 1 }, { id: 'p', tip: 'saksi', c: 6, r: 12 }],
  asansor: [], yaprakBasamak: [{ x: K, y: 320, w: 80, id: 'p' }],
  engel: [{ c: 21, r0: 8, r1: 11, hep: ['h1', 'h2'] }, { c: 14, r0: 8, r1: 11, hep: ['h3', 'h4'], renk: 1 }],
  sis: [{ x: 28 * K, y: 600, w: 80 }, { x: 30 * K, y: 520, w: 40 }, { x: 3 * K, y: 400, w: 80, R: 215 }, ...sis(7, 19, 23)], saat: { c: 25, r: 12 },
  yap: { f: [[16.5, 14.6], [9.5, 10], [21, 5]], l: [[19.5, 15], [15.5, 10], [11, 2]] },
  ipucu: [[1, 14, 17, 'Ejderha üflerken bir taşın arkasına saklanın.'], [26, 30, 17, 'Önce {l} çıksın, sonra {f:e} ışık tutsun.'], [16, 27, 12, 'Biri düğmede dursun, öteki kapıdan geçsin.'], [1, 8, 12, 'Saksıyı büyütün, birlikte tırmanın.'], [13, 24, 7, 'Rüzgâr dinince geçin. {l} önden.'], [25, 30, 7, 'Herkes kendi kapısına.']] }
];

// ---- oyun durumu
function yeni(n) {
  const L = BOLUM[n], kisi = (id, c) => ({ id, x: c * K + 20, y: 680, vx: 0, vy: 0, yer: 1, kd: 0, tb: 0, dir: 1, ph: 0, bin: null, ruz: 0, kapida: 0, ezik: 0 });
  return { n, t: 0, k: { f: kisi('f', L.bas.f), l: kisi('l', L.bas.l) }, sinyal: {}, as: L.asansor.map(a => ({ x: a.x, y: a.y0, w: a.w, u: 0, dx: 0, dy: 0 })), en: L.engel.map(() => 0),
    ys: L.yaprakBasamak.map(() => 0), tas: L.tas ? { x: L.tas.c * K + 20, y: L.tas.r * K, vy: 0 } : null, rz: { t: 0, hal: 'sakin', y: 0 }, saat: 0, yap: { f: L.yap.f.map(() => 0), l: L.yap.l.map(() => 0) }, son: null, olay: [] };
}
const kopya = s => { const o = JSON.parse(JSON.stringify(s, (k, v) => (k == 'bin' ? null : v))); o.olay = []; return o; };

const hucre = (L, x, y) => { const r = Math.floor(y / K), c = Math.floor(x / K); return r < 0 || r > 17 || c < 0 || c > 31 ? '#' : L.g[r][c]; };
const engelKutu = (L, s, i) => { const e = L.engel[i], h = (e.r1 - e.r0 + 1) * K; return { x: e.c * K + 6, y: e.r0 * K + s.en[i] * h, w: 28, b: (e.r1 + 1) * K }; };
// kutu bir katıya değiyor mu? taş için ts=1 verilir ki kendine çarpmasın
function dolu(L, s, x, y, hw, h, ts) {
  const x0 = x - hw, x1 = x + hw, y0 = y - h;
  for (let r = Math.floor(y0 / K); r <= Math.floor((y - .01) / K); r++) for (let c = Math.floor(x0 / K); c <= Math.floor((x1 - .01) / K); c++) {
    const q = r < 0 || r > 17 || c < 0 || c > 31 ? '#' : L.g[r][c];
    if (q == '.') continue; if (q == '#') return 1; if (y > r * K + SUNK) return 1;
  }
  for (let i = 0; i < L.engel.length; i++) { const e = engelKutu(L, s, i); if (e.b - e.y > 1 && x1 > e.x && x0 < e.x + e.w && y > e.y && y0 < e.b) return 1; }
  if (s.tas && !ts && x1 > s.tas.x - 19 && x0 < s.tas.x + 19 && y > s.tas.y - 38 && y0 < s.tas.y) return 2;
  return 0;
}
const sisAcik = (s, p) => { const l = s.k.l, dx = Math.max(p.x - l.x, 0, l.x - p.x - p.w), dy = Math.max(p.y - l.y, 0, l.y - 28 - p.y); return Math.hypot(dx, dy) < (p.R || 165); };
// yalnız üstünden basılan yüzeyler: asansör, sis taşı, büyüyen yaprak, arkadaşın başı
function yuzeyler(L, s, c) {
  const o = s.as.map((a, i) => ({ x: a.x, w: a.w, y: a.y, ref: 'as' + i }));
  L.sis.forEach(p => { if (sisAcik(s, p)) o.push({ x: p.x, w: p.w, y: p.y }); });
  L.yaprakBasamak.forEach((p, i) => { if (s.ys[i] > .9) o.push({ x: p.x, w: p.w, y: p.y }); });
  const d = c == s.k.f ? s.k.l : s.k.f; if (d.bin != 'kisi') o.push({ x: d.x - HW, w: HW * 2, y: d.y - HH, ref: 'kisi' });
  return o;
}
function itX(L, s, c, dx) {
  if (!dx) return;
  const nx = c.x + dx, q = dolu(L, s, nx, c.y, HW, HH);
  if (!q) { c.x = nx; return; }
  if (c.yer && !dolu(L, s, nx, c.y - 14, HW, HH)) { c.x = nx; c.y -= 14; return; }
  if (q == 2 && c.yer) { const m = dx * .6; if (s.tas.x + m >= L.tas.c * K + 20 && !dolu(L, s, s.tas.x + m, s.tas.y, 19, 38, 1)) { s.tas.x += m; s.tas.it = 1; if (!dolu(L, s, c.x + m, c.y, HW, HH)) c.x += m; return; } }
  c.duvar = 1;
}
function itY(L, s, c, dy) {
  const ny = c.y + dy, ust = dy < 0 && c.yuk ? HH : 0;
  if (dy < 0) { if (dolu(L, s, c.x, ny, HW, HH + ust)) c.vy = 0; else c.y = ny; return; }
  let en = null;
  for (const p of yuzeyler(L, s, c)) if (c.x + HW > p.x + 2 && c.x - HW < p.x + p.w - 2 && c.y <= p.y + 3 && ny >= p.y && (!en || p.y < en.y)) en = p;
  if (en && !dolu(L, s, c.x, en.y, HW, HH)) { c.y = en.y; c.vy = 0; c.yer = 1; c.bin = en.ref || null; return; }
  if (!dolu(L, s, c.x, ny, HW, HH)) { c.y = ny; return; }
  let y = c.y; while (!dolu(L, s, c.x, y + .5, HW, HH) && y < ny) y += .5;
  c.y = Math.round(y * 2) / 2; c.vy = 0; c.yer = 1; c.bin = null;
}
const yak = (a, b, k) => a + (b - a) * (1 - Math.exp(-k));

function kisiAdim(L, s, c, g, dt) {
  const d = c == s.k.f ? s.k.l : s.k.f;
  if (c.bin == 'kisi') { itX(L, s, c, d.dx || 0); if (Math.abs(c.x - d.x) < HW * 2 - 2) { if (!dolu(L, s, c.x, d.y - HH, HW, HH)) c.y = d.y - HH; } else c.bin = null; }
  else if (c.bin && c.bin.startsWith('as')) { const a = s.as[+c.bin.slice(2)]; itX(L, s, c, a.dx); if (!dolu(L, s, c.x, a.y, HW, HH)) c.y = a.y; }
  const x0 = c.x, istek = (g.sag ? 1 : 0) - (g.sol ? 1 : 0);
  c.vx = yak(c.vx, istek * HIZ, dt * (c.yer ? 16 : 10)); if (Math.abs(c.vx) < 3 && !istek) c.vx = 0; if (istek) c.dir = istek;
  // rüzgâr: sağında beş kare içinde bir engel varsa korunur
  let es = 0; if (L.ruzgar && s.rz.hal == 'esinti' && katY(c.y) == s.rz.y) { es = 1; for (let i = 0; i <= 200; i += 20) if (hucre(L, c.x + i, c.y - 20) == '#') { es = 0; break; } }
  c.es = es; c.ruz = yak(c.ruz, es ? -330 : 0, dt * 5); if (Math.abs(c.ruz) < 2) c.ruz = 0;
  c.duvar = 0; itX(L, s, c, (c.vx + c.ruz) * dt);
  if (g.zip && !c.bas) c.tb = .12; c.bas = g.zip; c.tb -= dt; c.kd = c.yer ? .09 : c.kd - dt;
  if (c.tb > 0 && c.kd > 0) { c.vy = -ZIPLA; c.yer = 0; c.kd = c.tb = 0; c.bin = null; s.olay.push(['zip', c.id]); }
  if (!g.zip && c.vy < -260) c.vy = -260;
  c.vy = Math.min(900, c.vy + GRAV * dt); const once = c.yer; c.yer = 0; c.yuk = d.bin == 'kisi'; itY(L, s, c, c.vy * dt); if (!c.yer) c.bin = null; else if (!once) s.olay.push(['in', c.id]);
  c.dx = c.x - x0; c.ph += Math.abs(c.dx) * .085; c.ezik = yak(c.ezik, d.bin == 'kisi' ? 1 : 0, dt * 14);
}
const katY = y => (y > 490 ? 2 : y > 290 ? 1 : 0);

function adim(s, gir, dt) {
  const L = BOLUM[s.n], f = s.k.f, l = s.k.l; s.olay = []; if (s.son) return; s.t += dt;
  // düğmeler
  const ust = (t, e, w) => Math.abs(e.x - (t.c * K + 20)) < w && Math.abs(e.y - (t.r * K + (L.g[t.r][t.c] == 'u' ? SUNK : 0))) < 5;
  for (const t of L.tet) {
    const o = s.sinyal[t.id];
    s.sinyal[t.id] = t.tip == 'dugme' ? (ust(t, f, 28) || ust(t, l, 28) || (s.tas && ust(t, s.tas, 14)) ? 1 : 0) : o || (ust(t, t.tip == 'saksi' ? f : l, 26) ? 1 : 0);
    if (!o && s.sinyal[t.id]) s.olay.push([t.tip, t.id]);
  }
  if (L.cift && !s.sinyal.cift && L.cift.every(i => s.sinyal[i])) { s.sinyal.cift = 1; s.olay.push(['saksi', 'cift']); }
  L.yaprakBasamak.forEach((p, i) => { if (s.sinyal[p.id]) s.ys[i] = Math.min(1, s.ys[i] + dt * 1.6); });
  L.asansor.forEach((a, i) => {
    const m = s.as[i], on = !a.hep.length || a.hep.some(h => s.sinyal[h]), ox = m.x, oy = m.y; let v;
    if (a.dongu) { if (on) m.u += dt; const T = a.x1 ? 1.5 : 1.9, D = a.x1 ? .7 : 1.6, u = m.u % (2 * T + 2 * D); v = u < D ? 0 : u < D + T ? (u - D) / T : u < 2 * D + T ? 1 : 1 - (u - 2 * D - T) / T; }
    else { m.u = Math.max(0, Math.min(1, m.u + (on ? dt : -dt) / 1.7)); v = m.u; }
    v = v * v * (3 - 2 * v); m.x = a.x + ((a.x1 || a.x) - a.x) * v; m.y = a.y0 + (a.y1 - a.y0) * v; m.dx = m.x - ox; m.dy = m.y - oy;
  });
  L.engel.forEach((e, i) => { const on = e.hep.some(h => s.sinyal[h]), o = s.en[i]; s.en[i] = Math.max(0, Math.min(1, o + (on ? dt * 2.6 : -dt * 1.5))); if (!on && o > 0) { const b = engelKutu(L, s, i); for (const c of [f, l]) if (c.x + HW > b.x && c.x - HW < b.x + b.w && c.y > b.y && c.y - HH < b.b) s.en[i] = o; } });
  // ejderhanın nefesi
  if (L.ruzgar) {
    const z = s.rz; z.t += dt;
    if (z.hal == 'sakin' && z.t > RUZGAR.sakin) { const k = [f, l].map(c => katY(c.y)); z.y = k.includes(0) ? 0 : k.includes(2) ? 2 : 1; z.t = 0; if (z.y != 1) { z.hal = 'uyari'; s.olay.push(['uyari']); } }
    else if (z.hal == 'uyari' && z.t > RUZGAR.uyari) { z.hal = 'esinti'; z.t = 0; s.olay.push(['esinti']); }
    else if (z.hal == 'esinti' && z.t > RUZGAR.esinti) { z.hal = 'sakin'; z.t = 0; }
  }
  // taş
  if (s.tas) { const q = s.tas; q.it = 0; q.vy = Math.min(700, q.vy + GRAV * dt); if (!dolu(L, s, q.x, q.y + q.vy * dt, 19, 38, 1)) q.y += q.vy * dt; else { while (!dolu(L, s, q.x, q.y + .5, 19, 38, 1)) q.y += .5; q.vy = 0; } }
  // alttaki önce yürür, üstteki ona uyar
  const sira = f.bin == 'kisi' ? [l, f] : [f, l]; for (const c of sira) kisiAdim(L, s, c, gir[c.id], dt);
  // havuzlar
  for (const c of [f, l]) { const q = hucre(L, c.x, c.y - 1); if (q == 'd' || (q == 's' && c == l) || (q == 'a' && c == f)) { s.son = 'dustu'; s.kim = c.id; s.neden = q; s.olay.push(['dustu', c.id]); return; } }
  // yapraklar, saat, kapılar
  for (const c of [f, l]) L.yap[c.id].forEach((p, i) => { if (!s.yap[c.id][i] && Math.abs(c.x - p[0] * K - 20) < 32 && Math.abs(c.y - 28 - p[1] * K - 20) < 46) { s.yap[c.id][i] = 1; s.olay.push(['yaprak', c.id, p]); } });
  if (!s.saat && [f, l].every(c => Math.abs(c.x - L.saat.c * K - 20) < 130 && Math.abs(c.y - L.saat.r * K) < 6)) { s.saat = 1; s.olay.push(['saat']); }
  let ic = 0; for (const c of [f, l]) { const i = Math.abs(c.x - L.kapi[c.id] * K - 20) < 24 && Math.abs(c.y - 280) < 6 ? 1 : 0; c.kapida = Math.max(0, Math.min(1, c.kapida + (i ? dt * 2.5 : -dt * 4))); ic += c.kapida >= 1; }
  if (ic == 2) { s.son = 'kazandi'; s.olay.push(['kazandi']); }
}
const C = { K, HW, HH, SUNK, BOLUM, yeni, kopya, adim, engelKutu, sisAcik, katY, RUZGAR };
if (typeof module != 'undefined') module.exports = C; else root.Core = C;
})(this);
