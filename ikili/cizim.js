// Çizim: karakterler, zemin, havuzlar, ejderha. Resimler asıl oyundan gelir.
const TAU = Math.PI * 2, lerp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v), ss = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const LACI = '#24406B', BAKIR = '#C9804F', YESIM = '#3FA77C', GUN = '#F6DFA4';
const rgba = (h, a) => `rgba(${[1, 3, 5].map(i => parseInt(h.substr(i, 2), 16))},${a})`;
// genişlik, yükseklik, tutma noktası x, y
const OLCU = { fbody: [60, 76, 30, 96], leaf1: [110, 90, 55, 82], radio: [140, 220, 64, 244], mercan: [260, 350, 130, 336], fpink: [34, 34, 17, 17], fwhite: [34, 34, 17, 17], stone1: [40, 40, 20, 20], ridge: [1260, 520, 610, 170],
  ring2: [960, 960, 480, 480], yapA: [30, 60, 15, 30], yapB: [30, 60, 15, 30], rhead: [900, 800, 330, 400], bighead: [1700, 1100, 850, 550], iris: [540, 540, 270, 270], n_clock: [110, 170, 55, 186], n_lamp: [90, 200, 45, 190], n_key: [100, 180, 46, 170], n_cloud: [120, 170, 56, 162], n_bowl: [120, 160, 60, 150], n_moon: [110, 180, 48, 170] };
const RES = {}, yukle = Promise.all(Object.keys(OLCU).map(n => new Promise(r => { const i = new Image(); i.onload = () => { RES[n] = i; r(); }; i.onerror = r; i.src = 'img/' + n + '.webp'; })));
let cx, T = 0;
function im(n, x, y, s = 1, o = {}) { const i = RES[n], m = OLCU[n]; if (!i) return; cx.save(); if (o.a != null) cx.globalAlpha *= o.a; cx.translate(x, y); if (o.r) cx.rotate(o.r); cx.scale(s * (o.f || 1), s * (o.sy || 1)); cx.drawImage(i, -m[2], -m[3], m[0], m[1]); cx.restore(); }
function cizgi(p, w, c) { cx.strokeStyle = c; cx.lineWidth = w; cx.lineCap = cx.lineJoin = 'round'; cx.beginPath(); cx.moveTo(p[0], p[1]); p.length == 6 ? cx.quadraticCurveTo(p[2], p[3], p[4], p[5]) : cx.lineTo(p[2], p[3]); cx.stroke(); }
function nokta(x, y, r, c) { cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, r, 0, TAU); cx.fill(); }
function parla(x, y, r, c, a) { if (a <= 0) return; const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(c, a)); g.addColorStop(.45, rgba(c, a * .45)); g.addColorStop(1, rgba(c, 0)); cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2); }
function kutu(x, y, w, h, r, c) { cx.fillStyle = c; cx.beginPath(); cx.roundRect(x, y, w, h, r); cx.fill(); }

// ---- karakterler. takim f: suyu sever. takim l: ateşi sever.
const KISI = {
  filiz: { ad: 'Filiz', in: 'Filiz’in', e: 'Filiz’e', son: 'Filiz ateşte soldu.', r: 'fbody', s: .56, bacak: LACI },
  bulut: { ad: 'Bulut', in: 'Bulut’un', e: 'Bulut’a', son: 'Bulut ateşte uçup gitti.', r: 'n_cloud', s: .4, bacak: '#C9A24E' },
  mercan: { ad: 'Mercan', in: 'Mercan’ın', e: 'Mercan’a', son: 'Mercan ateşte kurudu.', r: 'mercan', s: .225, bacak: '#4FA9A6' },
  kase: { ad: 'Kâse', in: 'Kâse’nin', e: 'Kâse’ye', son: 'Kâse’nin suyu ateşte bitti.', r: 'n_bowl', s: .42, bacak: '#B9584A' },
  fener: { ad: 'Fener', in: 'Fener’in', e: 'Fener’e', son: 'Fener suda söndü.', r: 'n_lamp', s: .36, bacak: LACI },
  radyo: { ad: 'Radyo', in: 'Radyo’nun', e: 'Radyo’ya', son: 'Radyo suda sustu.', r: 'radio', s: .33, dy: 40, bacak: LACI },
  ay: { ad: 'Ay', in: 'Ay’ın', e: 'Ay’a', son: 'Ay suda karardı.', r: 'n_moon', s: .39, bacak: LACI },
  anahtar: { ad: 'Anahtar', in: 'Anahtar’ın', e: 'Anahtar’a', son: 'Anahtar suda paslandı.', r: 'n_key', s: .39, bacak: '#6A56A0' }
};
const TAKIM = { f: ['filiz', 'bulut', 'mercan', 'kase'], l: ['fener', 'radyo', 'ay', 'anahtar'] }, TRENK = { f: '#4CC3DE', l: '#F58A45' };
// p: x, y, dir, ph (adım), vx, yer, vy, ezik
function karakter(id, p, o = {}) {
  const k = KISI[id], yur = p.yer === 0 ? 0 : Math.min(1, Math.abs(p.vx || 0) / 110), sw = Math.sin(p.ph || 0) * yur, hop = Math.abs(Math.cos(p.ph || 0)) * yur * 2.6, hava = p.yer === 0;
  cx.save(); cx.translate(p.x, p.y); if (o.s) cx.scale(o.s, o.s); if (o.a != null) cx.globalAlpha *= o.a;
  if (o.isik) parla(0, -34, 48, '#FFE2A0', .6);
  const esn = hava ? cl(-(p.vy || 0) / 4200, -.09, .13) : (Math.sin(T * 2.2) * .012); cx.scale((p.dir || 1) * (1 - esn), 1 + esn); cx.rotate(sw * .03 + (o.egik || 0));
  if (hava) { cizgi([-6, -13, -8, -6, -12, -3], 6, k.bacak); cizgi([6, -13, 9, -9, 11, -6], 6, k.bacak); } else { cizgi([-6, -13, -6 + sw * 9, -2.5 - Math.max(0, -Math.cos(p.ph || 0)) * yur * 5], 6, k.bacak); cizgi([6, -13, 6 - sw * 9, -2.5 - Math.max(0, Math.cos(p.ph || 0)) * yur * 5], 6, k.bacak); }
  cx.translate(0, -hop);
  if (id == 'filiz') { im('leaf1', 0, -47 + (p.ezik || 0) * 6, .5, { r: Math.sin(T * 2) * .04 - (p.vx || 0) * (p.dir || 1) * .0009, sy: 1 - (p.ezik || 0) * .55 }); im('fbody', 0, 1, k.s); }
  else im(k.r, 0, -8 + (k.dy || 0) * k.s, k.s, { sy: 1 - (p.ezik || 0) * .06 });
  cx.restore();
}

// ---- bölüm renkleri
const RENK = [
  { g1: '#F4F6DE', g2: '#A9DCCB', t1: '#58B08E', t2: '#24705F', ust: '#A6E0B4', pul: .16, gece: 0, dis: '#24705F' },
  { g1: '#FFE9BF', g2: '#F6AE8E', t1: '#C0607A', t2: '#73365F', ust: '#F7B79A', pul: .13, gece: 0, dis: '#73365F' },
  { g1: '#1C2452', g2: '#6B62A8', t1: '#5A78C4', t2: '#2B3570', ust: '#A9C4F2', pul: .15, gece: 1, dis: '#2B3570' }];
const K = Core.K;
function tepe(y, a, n, p, c) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(0, 720); for (let x = 0; x <= 1280; x += 16) cx.lineTo(x, y + a * Math.sin(x / 1280 * TAU * n + p) + a * .4 * Math.sin(x / 1280 * TAU * (n * 2 + 1) + p * 2)); cx.lineTo(1280, 720); cx.fill(); }
// durağan katman bir kez çizilir: gök, tepeler, zemin
function zeminKatmani(n, olcek) {
  const L = Core.BOLUM[n], R = RENK[L.renk], t = document.createElement('canvas'), once = cx; t.width = 1280 * olcek; t.height = 720 * olcek; const ark = document.createElement('canvas'); ark.width = t.width; ark.height = t.height;
  // arka
  cx = ark.getContext('2d'); cx.scale(olcek, olcek); let g = cx.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, R.g1); g.addColorStop(1, R.g2); cx.fillStyle = g; cx.fillRect(0, 0, 1280, 720);
  if (R.gece) { for (let i = 0; i < 110; i++) nokta(i * 211.7 % 1280, i * 137.1 % 520, 1 + i % 3 * .6, `rgba(255,255,255,${.3 + i % 5 * .13})`); parla(960, 130, 260, '#F6DFA4', .5); nokta(960, 130, 46, '#FBEFC8'); } else parla(330, 150, 420, '#FFF4C8', .95);
  tepe(330, 34, 1.4, 1, rgba(R.t1, .22)); im('ridge', 760, 340, 1.05, { a: R.gece ? .3 : .75 }); tepe(520, 30, 2, 2.4, rgba(R.t1, .3));
  // zemin
  cx = t.getContext('2d'); cx.scale(olcek, olcek); const q = (r, c) => (r < 0 || r > 17 || c < 0 || c > 31 ? '#' : L.g[r][c]), kati = (r, c) => q(r, c) != '.';
  g = cx.createLinearGradient(0, 0, 0, 720); g.addColorStop(0, R.t1); g.addColorStop(1, R.t2); cx.beginPath();
  for (let r = 0; r < 18; r++) for (let c = 0; c < 32; c++) if (kati(r, c)) { const o = (a, b) => (!kati(r + a, c) && !kati(r, c + b) ? 11 : 0), sk = 'sadu'.includes(q(r, c)) ? Core.SUNK : 0; cx.roundRect(c * K - .3, r * K + sk, K + .6, K + .6 - sk, sk ? 0 : [o(-1, -1), o(-1, 1), o(1, 1), o(1, -1)]); }
  cx.fillStyle = g; cx.save(); cx.shadowColor = rgba(R.t2, .5); cx.shadowBlur = 14 * olcek; cx.shadowOffsetY = 5 * olcek; cx.fill(); cx.restore(); cx.save(); cx.clip();
  // ejderhanın pulları ve kum dokusu
  cx.lineWidth = 1.6; cx.strokeStyle = `rgba(255,255,255,${R.pul})`; for (let r = 0; r < 34; r++) for (let c = -1; c < 34; c++) { cx.beginPath(); cx.arc(c * K + (r % 2) * 20, r * 22, 19, .25, 2.9); cx.stroke(); }
  for (let i = 0; i < 15000; i++) { cx.fillStyle = i % 3 ? `rgba(255,255,255,${.05 + Math.random() * .16})` : 'rgba(15,20,60,.1)'; cx.fillRect(Math.random() * 1280, Math.random() * 720, 1.5, 1.5); }
  cx.restore();
  // üst kenar: açık şerit, çimen, çiçek
  for (let r = 1; r < 18; r++) for (let c = 1; c < 31; c++) if (q(r, c) == '#' && q(r - 1, c) == '.') {
    const l = q(r, c - 1) != '#' || q(r - 1, c - 1) != '.', d = q(r, c + 1) != '#' || q(r - 1, c + 1) != '.'; kutu(c * K + (l ? 1 : -.5), r * K, K + (l ? -1 : .5) + (d ? -1 : .5), 7, [l ? 7 : 0, d ? 7 : 0, d ? 5 : 0, l ? 5 : 0], R.ust);
    const h = Math.abs(Math.sin(r * 91.7 + c * 12.9) * 43758) % 1; for (let i = 0; i < 3; i++) if (h > .35) cizgi([c * K + 6 + h * 24 + i * 4, r * K + 3, c * K + 5 + h * 24 + i * 5, r * K - 4, c * K + 2 + h * 24 + i * 8, r * K - 7 - h * 7], 2.2, i % 2 ? R.ust : R.t1);
    if (h > .9) im(c % 2 ? 'fpink' : 'fwhite', c * K + 14, r * K - 9, .5);
  }
  // dikenler
  for (let r = 0; r < 18; r++) for (let c = 0; c < 32; c++) if (q(r, c) == 'd') for (let i = 0; i < 3; i++) { const x = c * K + 7 + i * 13, y = r * K + 15, h = 27 + (i * 7 + c * 5) % 9; cx.fillStyle = i % 2 ? '#4A1E48' : '#6A2B5C'; cx.beginPath(); cx.moveTo(x - 8, y); cx.quadraticCurveTo(x - 2, y - h * .5, x + (i - 1) * 3, y - h); cx.quadraticCurveTo(x + 3, y - h * .5, x + 8, y); cx.fill(); }
  cx = once; return { ark, on: t };
}
function havuzlar(L) {
  for (let r = 0; r < 18; r++) for (let c = 0; c < 32; c++) {
    const q = L.g[r][c]; if ((q != 's' && q != 'a') || L.g[r][c - 1] == q) continue; let e = c; while (L.g[r][e + 1] == q) e++;
    const x0 = c * K, x1 = (e + 1) * K, y = r * K + 6, su = q == 's', dip = r * K + 27, w = x => Math.sin(x * .07 + T * (su ? 2.4 : 5)) * 2.2;
    parla((x0 + x1) / 2, y, (x1 - x0) * .5 + 34, su ? '#7FE0F0' : '#FFB04A', su ? .28 : .5);
    if (!su) for (let i = 0, n = (x1 - x0) / 13 | 0; i < n; i++) { const x = x0 + 7 + i * 13, h = 17 + 11 * Math.sin(T * 7 + i * 2.1) + 5 * Math.sin(T * 11 + i), s = Math.sin(T * 5 + i) * 4; for (const [k, cc] of [[1, '#EE6A35'], [.58, '#FBC64F']]) { cx.fillStyle = cc; cx.beginPath(); cx.moveTo(x - 9 * k, y + 8); cx.quadraticCurveTo(x - 8 * k, y - h * k * .4, x + s, y - h * k); cx.quadraticCurveTo(x + 9 * k, y - h * k * .4, x + 9 * k, y + 8); cx.fill(); } }
    cx.beginPath(); cx.moveTo(x0, y + w(x0)); for (let x = x0; x <= x1; x += 8) cx.lineTo(x, y + w(x)); cx.lineTo(x1, dip - 9); cx.quadraticCurveTo(x1, dip, x1 - 10, dip); cx.lineTo(x0 + 10, dip); cx.quadraticCurveTo(x0, dip, x0, dip - 9); cx.closePath(); cx.fillStyle = su ? 'rgba(62,184,216,.93)' : '#F07A38'; cx.fill();
    cx.strokeStyle = su ? '#D9F7FB' : '#FFE08A'; cx.lineWidth = 2.6; cx.beginPath(); for (let x = x0 + 2; x <= x1 - 2; x += 6) cx.lineTo(x, y + w(x)); cx.stroke();
    if (su) for (let i = 0; i < (x1 - x0) / 40; i++) { const u = (T * .4 + i * .37) % 1; nokta(x0 + 14 + i * 40, dip - 3 - u * 14, 2, `rgba(255,255,255,${.7 * (1 - u)})`); }
  }
}
const DUGME = [BAKIR, '#9A7BE0'];
function damla(x, y, s, c) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(x, y - s * 1.3); cx.bezierCurveTo(x + s * .3, y - s * .5, x + s, y - s * .1, x + s, y + s * .4); cx.arc(x, y + s * .4, s, 0, Math.PI); cx.bezierCurveTo(x - s, y - s * .1, x - s * .3, y - s * .5, x, y - s * 1.3); cx.fill(); }
function alev(x, y, s, c) { cx.fillStyle = c; cx.beginPath(); cx.moveTo(x + s * .15, y - s * 1.5); cx.bezierCurveTo(x + s * .3, y - s * .7, x + s * 1.1, y - s * .3, x + s, y + s * .5); cx.bezierCurveTo(x + s * .8, y + s * 1.5, x - s * .8, y + s * 1.5, x - s, y + s * .5); cx.bezierCurveTo(x - s * 1.05, y - s * .1, x - s * .6, y - s * .4, x - s * .5, y - s * .8); cx.bezierCurveTo(x - s * .2, y - s * .5, x, y - s * .9, x + s * .15, y - s * 1.5); cx.fill(); }
function esyalar(L, s) {
  // kapılar
  for (const t of ['f', 'l']) { const x = L.kapi[t] * K + 20, y = 280, a = s.k[t].kapida; kutu(x - 27, y - 84, 54, 84, [27, 27, 0, 0], '#F7E7C4'); kutu(x - 21, y - 77, 42, 77, [21, 21, 0, 0], TRENK[t]); if (a > 0) { parla(x, y - 40, 80, '#FFF6D0', a); kutu(x - 21, y - 77, 42, 77, [21, 21, 0, 0], `rgba(255,250,225,${a})`); } (t == 'f' ? damla : alev)(x, y - 46, 11, a > .5 ? TRENK[t] : '#fff'); }
  // Saat Baş: ikiniz de yanına gelince burası saklanır
  { const x = L.saat.c * K + 20, y = L.saat.r * K; if (s.saat) parla(x, y - 36, 80, '#FFF0B8', .8); im('n_clock', x, y + 2, .42); const a = s.saat ? -1.57 : T * 1.6; cizgi([x, y - 55, x + Math.cos(a) * 9, y - 55 + Math.sin(a) * 9], 2, LACI); cizgi([x, y - 55, x + Math.cos(a / 5) * 6, y - 55 + Math.sin(a / 5) * 6], 2.4, BAKIR); }
  for (const t of L.tet) {
    const x = t.c * K + 20, y = t.r * K + (L.g[t.r][t.c] == 'u' ? Core.SUNK : 0), on = s.sinyal[t.id];
    if (t.tip == 'dugme') { const c = DUGME[t.renk || 0]; if (on) parla(x, y - 4, 34, '#FFF3C0', .9); kutu(x - 13, y - (on ? 3 : 9), 26, 10, [7, 7, 0, 0], c); kutu(x - 18, y - 2, 36, 5, 2.5, '#F7E7C4'); }
    else if (t.tip == 'saksi') { if (!on) parla(x, y - 12, 46, '#7FE0F0', .3 + .3 * Math.sin(T * 3)); cx.fillStyle = '#B5603F'; cx.beginPath(); cx.moveTo(x - 22, y - 9); cx.lineTo(x + 22, y - 9); cx.lineTo(x + 17, y + 4); cx.lineTo(x - 17, y + 4); cx.fill(); kutu(x - 25, y - 12, 50, 7, 3.5, '#D9805A'); damla(x, y - 1, 4, '#D9F7FB'); if (on) for (const f of [-1, 1]) im('yapA', x + f * 24, y - 22, .5, { r: f * .6 }); else cizgi([x + 15, y - 12, x + 16, y - 18, x + 20, y - 21], 3, YESIM); }
    else { if (on) parla(x, y - 46, 90, '#FFC867', .8); else parla(x, y - 30, 46, '#FFB04A', .3 + .3 * Math.sin(T * 3)); cizgi([x, y, x, y - 26], 5, BAKIR); kutu(x - 13, y - 34, 26, 9, [2, 2, 8, 8], '#E3A868'); if (on) { alev(x, y - 45 + Math.sin(T * 9), 9, '#EE6A35'); alev(x, y - 42, 5, '#FBC64F'); } else cizgi([x, y - 34, x + 1, y - 40], 2.5, LACI); }
  }
  L.engel.forEach((e, i) => { const b = Core.engelKutu(L, s, i), c = DUGME[e.renk || 0]; if (b.b - b.y < 2) return; cx.save(); cx.beginPath(); cx.rect(b.x - 8, e.r0 * K, 44, b.b - e.r0 * K); cx.clip(); kutu(b.x, b.y, b.w, b.b - b.y + 20, 8, '#F1DDB4'); for (let y = b.y + 18; y < b.b + 20; y += 26) { cizgi([b.x + 6, y, b.x + 14, y + 8, b.x + 22, y], 3.4, rgba(c, .75)); } kutu(b.x - 4, b.y, b.w + 8, 11, 5, c); cx.restore(); });
  L.asansor.forEach((a, i) => { const m = s.as[i], on = !a.hep.length || a.hep.some(h => s.sinyal[h]); if (a.x1) { cx.setLineDash([2, 10]); cizgi([a.x + 40, a.y0 + 8, a.x1 + 40, a.y0 + 8], 3, rgba(BAKIR, .7)); } else for (const x of [m.x + 9, m.x + m.w - 9]) { cx.setLineDash([2, 8]); cizgi([x, a.y1, x, a.y0], 3, rgba('#F7E7C4', .7)); } cx.setLineDash([]); if (on) parla(m.x + m.w / 2, m.y + 6, m.w * .6, '#FFF0B8', .5); kutu(m.x + 1, m.y, m.w - 2, 15, 7, BAKIR); kutu(m.x + 1, m.y, m.w - 2, 6, 3, '#F0BC86'); for (let x = m.x + 14; x < m.x + m.w - 6; x += 18) nokta(x, m.y + 10.5, 1.8, '#8A4E30'); });
  L.yaprakBasamak.forEach((p, i) => { const u = ss(0, 1, s.ys[i]); if (!u) { cx.globalAlpha = .35; cx.setLineDash([4, 6]); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(p.x + 4, p.y, p.w - 8, 12, 6); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; return; } cx.save(); cx.translate(p.x + p.w / 2, p.y); cizgi([(p.x < 80 ? -40 : 0), 60 * u, 6, 30, 0, 6], 6 * u, '#2F8E6B'); cx.scale(u, u); cx.fillStyle = '#3FA77C'; cx.beginPath(); cx.moveTo(-p.w / 2 - 3, 0); cx.quadraticCurveTo(0, 30, p.w / 2 + 3, 0); cx.quadraticCurveTo(0, -3, -p.w / 2 - 3, 0); cx.fill(); cizgi([-p.w / 2, 1, 0, 1, p.w / 2, 1], 4, '#A6E8B8'); cx.restore(); });
  L.sis.forEach((p, i) => { const on = Core.sisAcik(s, p); p.u = lerp(p.u || 0, on ? 1 : 0, .18); const n = Math.round(p.w / 20); if (p.u < .95) { cx.globalAlpha = .55 * (1 - p.u); cx.setLineDash([3, 7]); cx.strokeStyle = '#fff'; cx.lineWidth = 2; cx.beginPath(); cx.roundRect(p.x + 3, p.y + 1, p.w - 6, 14, 7); cx.stroke(); cx.setLineDash([]); cx.globalAlpha = 1; } if (p.u > .05) { cx.globalAlpha = p.u; for (let j = 0; j <= n; j++) nokta(p.x + 8 + j * (p.w - 16) / n, p.y + 10 + Math.sin(T * 2 + i + j) * 1.5, 11, '#DDE9F6'); kutu(p.x, p.y, p.w, 12, 6, '#FFFFFF'); cx.globalAlpha = 1; } });
  if (s.tas) { const q = s.tas; im('stone1', q.x, q.y - 19, 1.02, { r: q.x / 19 }); }
  for (const t of ['f', 'l']) L.yap[t].forEach((p, i) => { if (s.yap[t][i]) return; const x = p[0] * K + 20, y = p[1] * K + 20 + Math.sin(T * 2.4 + i) * 4; parla(x, y, 32, t == 'f' ? '#B8F5D0' : '#FFE9A8', .75); im(t == 'f' ? 'yapA' : 'yapB', x, y, .62, { r: Math.sin(T * 1.6 + i) * .25 + .2 }); });
}
function goz(x, y, w, k, lx = 0, ly = 0) { cx.save(); cx.translate(x, y); if (k < .06) cizgi([-w * .5, 0, 0, w * .36, w * .5, 0], w * .1, LACI); else { const h = w * .52 * k; cx.beginPath(); cx.moveTo(-w * .56, w * .06); cx.quadraticCurveTo(-w * .05, -h * 1.35, w * .56, -w * .02); cx.quadraticCurveTo(0, h * 1.15, -w * .56, w * .06); cx.closePath(); cx.fillStyle = '#FBFDF6'; cx.fill(); cx.save(); cx.clip(); im('iris', lx * w * .13, ly * w * .09, w / 270 * .36); nokta(lx * w * .13, ly * w * .09, w * .155, LACI); nokta(lx * w * .13 - w * .07, ly * w * .09 - w * .08, w * .05, '#fff'); cx.restore(); cx.strokeStyle = LACI; cx.lineWidth = w * .055; cx.lineJoin = 'round'; cx.stroke(); } cx.restore(); }
// ejderhanın başı: sağdan girer, uyarır, üfler, çekilir
let bas = 0, basY = 600;
function ejderBasi(s, dt) {
  const z = s.rz, var_ = z.hal != 'sakin'; bas = lerp(bas, var_ ? 1 : 0, 1 - Math.exp(-dt * 3.2)); if (bas < .01) return; if (var_) basY = z.y == 2 ? 590 : 190;
  const g = .2, x = lerp(1480, 1150, bas), y = basY + Math.sin(T * 1.3) * 4, uf = z.hal == 'esinti'; parla(x - 40, y, 230, '#ffffff', .35 * bas); cx.save(); cx.translate(x - (uf ? 8 : 0), y); cx.rotate(uf ? -.03 : .05 * Math.sin(T * 3)); cx.scale(g, g); im('bighead', 0, 0, 1); goz(708 - 850, 490 - 550, 150, ss(.4, .9, bas), -.8, .2); cx.restore();
}
function esinti(s) { if (s.rz.hal != 'esinti') return; const y0 = s.rz.y == 2 ? 520 : 40, h = s.rz.y == 2 ? 160 : 240, a = ss(0, .3, s.rz.t) * (1 - ss(2, 2.4, s.rz.t)); for (let i = 0; i < 26; i++) { const u = (T * (1 + i % 4 * .2) + i * .173) % 1, x = 1190 - u * 1240, y = y0 + 12 + (i * .618 % 1) * (h - 24), l = 60 + i % 5 * 24; cx.globalAlpha = a * Math.sin(u * Math.PI) * .8; cizgi([x, y, x + l * .5, y + Math.sin(T * 6 + i) * 9, x + l, y], 2.4 + i % 3, '#fff'); if (i % 5 == 0) im('yapA', x, y, .3, { r: T * 8 + i }); } cx.globalAlpha = 1; }
// sondaki halka: yolun kendisi
const H0 = -.62, HT = TAU - .5;
function halka(t, w, h, a, b) {
  const g = cx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1C2452'); g.addColorStop(1, '#6B62A8'); cx.fillStyle = g; cx.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) nokta(i * 211.7 % w, i * 137.1 % h, 1 + i % 3 * .5, `rgba(255,255,255,${.35 + .3 * Math.sin(T + i)})`);
  const u = ss(0, 1, t / 5), son = Math.min(w * .95, h) * .29, R = son * Math.pow(9, 1 - u), ky = lerp(R - h * .12, 0, u); cx.save(); cx.translate(w / 2, h * .45 + ky); cx.rotate((1 - u) * .5); cx.scale(R, R);
  parla(0, 0, 1.7, '#A9C4F2', .35); cx.drawImage(RES.ring2, -1.4, -1.4, 2.8, 2.8);
  cx.save(); const k = H0 + HT; cx.translate(Math.cos(k), Math.sin(k)); cx.rotate(k + Math.PI / 2 + .27); cx.scale(.00118, .00118); im('rhead', 0, 0, 1); const e = ss(5, 6.4, t); for (const f of [1, -1]) { cx.save(); cx.translate(96, 82 * f); cx.rotate(-Math.PI / 2); goz(0, 0, 74, e); cx.restore(); } cx.restore();
  // iki yolcu, sırtının üstünde
  [[a, -1.7], [b, -1.6]].forEach(([id, q]) => { cx.save(); cx.rotate(q + Math.PI / 2); cx.translate(0, -1.09); cx.scale(.0021, .0021); karakter(id, { x: 0, y: 0, dir: 1, ph: T * 9, vx: 150, yer: 1 }); cx.restore(); }); cx.restore();
}
