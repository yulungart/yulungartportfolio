// Ekranlar, tuşlar, döngü. Kurallar core.js'te, çizim cizim.js'te.
const $ = i => document.getElementById(i), cv = $('c'), ana = cv.getContext('2d'); cx = ana;
const kayit = { f: 'yesu', l: 'iltes', mod: 2, acik: 0, ters: 0 };
try { Object.assign(kayit, JSON.parse(localStorage.getItem('ikili') || '{}')); } catch (e) {}
if (!TAKIM.f.includes(kayit.f)) kayit.f = 'yesu'; if (!TAKIM.l.includes(kayit.l)) kayit.l = 'iltes';
const sakla = () => { try { localStorage.setItem('ikili', JSON.stringify(kayit)); } catch (e) {} };
let S = null, kapsul = null, katman = null, ekran = 'bas', dur = false, olu = 0, sure = 0, kazanc = 0, aktif = 'f', sonT = 0, dokun = matchMedia('(pointer:coarse)').matches, olcek = 1, pr = [], sars = 0, sonIp = '', ipYok = 0, oncu = 'f', sonSoz = -1;
const az = matchMedia('(prefers-reduced-motion:reduce)').matches;
const yaz = s => s.replace(/\{(\w)(?::(\w+))?\}/g, (_, t, h) => KISI[kayit[t]][h || 'ad']);

// ---- yerleşim: oyun 16:9 kalır, dokunmatikte yanlarda ya da altta düğmelere yer açılır
function boyut() {
  const W = innerWidth, H = innerHeight, dik = H > W, p = dokun && ekran == 'oyun'; let w, x, y, h;
  if (ekran == 'son') { x = y = 0; w = W; h = H; }
  else if (p && !dik) { w = Math.min(H * 16 / 9, W - 2 * Math.max(118, Math.min(170, W * .15))); h = w * 9 / 16; x = (W - w) / 2; y = (H - h) / 2; }
  else { w = Math.min(W, H * 16 / 9); h = w * 9 / 16; x = (W - w) / 2; y = p ? 52 : Math.max((H - h) / 2, Math.min(46, H - h)); }
  [x, y, w, h] = [x, y, w, h].map(Math.round);
  Object.assign($('sahne').style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' });
  const d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(w * d); cv.height = Math.round(h * d); const o = cv.width / 1280; if (o != olcek) { olcek = o; if (S && ekran == 'oyun') katman = zeminKatmani(S.n, olcek); }
  // ipucu oyunun altına, orada yer yoksa tavana yazılır; havuzların üstünü hiç kapatmaz
  $('ipucu').style.top = H - y - h > 44 ? y + h + 8 + 'px' : y + 4 + 'px'; $('bolum').hidden = p;
  document.querySelectorAll('.ped').forEach(e => { const s = e.style, sol = e.classList.contains('sol'), tek = kayit.mod == 1; if (dik) { const g = tek ? Math.min(W - 24, 340) : W / 2 - 18; Object.assign(s, { width: g + 'px', height: Math.min(230, H - y - h - 130) + 'px', bottom: '22px', left: tek ? (W - g) / 2 + 'px' : sol ? '10px' : W / 2 + 8 + 'px' }); } else { const g = Math.max(104, Math.min(158, (W - w) / 2 - 12)); Object.assign(s, { width: g + 'px', height: Math.min(200, H * .52) + 'px', bottom: '14px', left: sol ? '6px' : W - g - 6 + 'px' }); } });
  const q = $('degis').style; if (dik) { q.left = '50%'; q.translate = '-50% 0'; q.right = 'auto'; q.top = y + h + 78 + 'px'; } else { q.left = '6px'; q.translate = 'none'; q.top = '84px'; }
  document.body.classList.toggle('dokun', dokun);
}
addEventListener('resize', boyut);

// ---- tuşlar. 1. oyuncu A D W, 2. oyuncu oklar; kayit.ters ise 1. oyuncu İlteş'i oynar
const kimin = n => (kayit.mod == 1 ? aktif : (n == 1) == !kayit.ters ? 'f' : 'l');
const basili = new Set(), parmak = new Map(), T1 = { KeyA: 'sol', KeyD: 'sag', KeyW: 'zip' }, T2 = { ArrowLeft: 'sol', ArrowRight: 'sag', ArrowUp: 'zip' };
function girdi() {
  const g = { f: {}, l: {} }; for (const k of basili) { if (T1[k]) g[kimin(1)][T1[k]] = true; if (T2[k]) g[kimin(2)][T2[k]] = true; }
  for (const b of parmak.values()) if (b) g[kayit.mod == 1 ? aktif : b.dataset.k][b.dataset.t] = true; return g;
}
function gec() { aktif = aktif == 'f' ? 'l' : 'f'; oncu = aktif; degisYaz(); Ses.cal(['sec']); }
const degisYaz = () => { $('degis').textContent = KISI[kayit[aktif == 'f' ? 'l' : 'f']].e + ' geç'; if (kayit.mod == 1) document.querySelectorAll('.ped').forEach(e => { e.className = 'ped ' + aktif; }); }; // düğmelerin rengi oynanan karakteri gösterir
addEventListener('keydown', e => {
  Ses.init(); const k = e.code; if (ekran == 'bas') { const i = { KeyA: 1, KeyD: 1, ArrowLeft: 2, ArrowRight: 2 }[k]; if (i) { const t = kayit.mod == 1 ? (i == 1 ? 'f' : 'l') : kimin(i); secKisi(t, TAKIM[t][1 - TAKIM[t].indexOf(kayit[t])]); e.preventDefault(); } else if (k == 'Enter' && e.target.tagName != 'BUTTON') oyna(0); return; }
  if (ekran != 'oyun') return; if (T1[k] || T2[k] || k == 'Space' || k == 'Tab') { if (!dur) e.preventDefault(); }
  if (k == 'Escape' || k == 'KeyP') { if (!e.repeat && !kazanc) durdur(!dur); return; } if (dur) return;
  if (k == 'KeyR' && !e.repeat) don(); if ((k == 'Space' || k == 'Tab') && kayit.mod == 1 && !e.repeat) gec(); basili.add(k);
});
addEventListener('keyup', e => basili.delete(e.code));
const birak = () => { basili.clear(); parmak.clear(); document.querySelectorAll('.ped .b').forEach(b => b.classList.remove('b')); };
addEventListener('blur', () => { birak(); if (ekran == 'oyun' && !dur && !kazanc) durdur(true); });
document.addEventListener('visibilitychange', () => { birak(); Ses.uyu(document.hidden); if (document.hidden && ekran == 'oyun' && !dur && !kazanc) durdur(true); });
addEventListener('contextmenu', e => e.preventDefault());
addEventListener('pointerdown', e => { Ses.init(); if (e.pointerType == 'touch' && !dokun) { dokun = true; if (ekran == 'oyun') pedler(); boyut(); } });
function pedler() {
  const P = $('pedler'); P.innerHTML = ''; $('degis').hidden = !(dokun && kayit.mod == 1 && ekran == 'oyun'); if (!dokun || ekran != 'oyun') return;
  const ok = { zip: ['z', 'M12 19V5M6 11l6-6 6 6', 'Zıpla'], sol: ['a', 'M19 12H5M11 6l-6 6 6 6', 'Sola'], sag: ['d', 'M5 12h14M13 6l6 6-6 6', 'Sağa'] };
  for (const n of kayit.mod == 1 ? [2] : [1, 2]) { const k = kimin(n), d = document.createElement('div'); d.className = 'ped ' + k + (n == 1 ? ' sol' : ''); d.innerHTML = Object.entries(ok).map(([t, o]) => `<button class="${o[0]}" data-k="${k}" data-t="${t}" aria-label="${KISI[kayit[k]].ad}: ${o[2]}"><svg viewBox="0 0 24 24"><path d="${o[1]}"/></svg></button>`).join(''); P.append(d); }
  degisYaz(); boyut();
}
const isaretle = (id, b) => { const o = parmak.get(id); if (o && o != b) o.classList.remove('b'); if (b) b.classList.add('b'); parmak.set(id, b); };
$('pedler').addEventListener('pointerdown', e => { const b = e.target.closest('button'); if (!b) return; e.preventDefault(); if (b.hasPointerCapture && b.hasPointerCapture(e.pointerId)) b.releasePointerCapture(e.pointerId); isaretle(e.pointerId, b); });
addEventListener('pointermove', e => { if (!parmak.has(e.pointerId)) return; const b = document.elementFromPoint(e.clientX, e.clientY), k = b && b.closest('.ped button'); isaretle(e.pointerId, k || null); });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (parmak.has(e.pointerId)) { isaretle(e.pointerId, null); parmak.delete(e.pointerId); } });
$('degis').onpointerdown = e => { e.preventDefault(); gec(); };

// ---- başlangıç: karakter seçimi
function resim(c, id, t, olc) { const o = cx; cx = c.getContext('2d'); cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, c.width, c.height); cx.translate(c.width / 2, c.height * .9); cx.scale(olc, olc); if (t) { cx.fillStyle = 'rgba(10,20,40,.22)'; cx.beginPath(); cx.ellipse(0, 0, 24, 4, 0, 0, TAU); cx.fill(); } karakter(id, { x: 0, y: t ? -Math.max(0, Math.sin(T * 3 + (t == 'l' ? 1 : 0)) - .85) * 40 : 0, dir: 1, yer: 1 }, { isik: t == 'l', buyuk: 1 }); cx = o; }
function secKisi(t, id) { kayit[t] = id; sakla(); [...$('s' + t).children].forEach(b => b.setAttribute('aria-pressed', b.dataset.id == id)); Ses.cal(['sec']); }
function tuslar() {
  const k = a => a.map(x => `<kbd>${x}</kbd>`).join(''), tek = kayit.mod == 1, no = { f: kayit.ters ? 2 : 1, l: kayit.ters ? 1 : 2 };
  for (const t of ['f', 'l']) { $('o' + t).textContent = no[t] + '. oyuncu'; $('o' + t).hidden = tek; $('t' + t).innerHTML = tek ? (t == 'f' ? '<span>Yürü ve zıpla</span>' + k(['A', 'D', 'W']) : '<span>Karakter değiştir</span>' + k(['Boşluk'])) : k(no[t] == 1 ? ['A', 'D'] : ['←', '→']) + '<span>yürü</span>' + k([no[t] == 1 ? 'W' : '↑']) + '<span>zıpla</span>'; }
  $('takas').hidden = tek; $('m1').setAttribute('aria-pressed', tek); $('m2').setAttribute('aria-pressed', !tek);
}
$('takas').onclick = e => { kayit.ters = kayit.ters ? 0 : 1; sakla(); tuslar(); Ses.cal(['sec']); e.currentTarget.blur(); };
function anaEkran() { ekran = 'bas'; dur = false; S = null; kazanc = 0; birak(); $('bas').hidden = false; $('ust').hidden = $('kart').hidden = $('son').hidden = true; $('ipucu').classList.remove('s'); $('degis').hidden = true; $('pedler').innerHTML = ''; Ses.muzik(false); tuslar(); $('basla').textContent = kayit.acik ? 'Baştan başla' : 'Başla'; const d = $('devam'); if (d) d.remove(); if (kayit.acik) { const b = document.createElement('button'); b.id = 'devam'; b.className = 'ana'; b.textContent = 'Devam: ' + Core.BOLUM[kayit.acik].ad; b.onclick = () => oyna(kayit.acik); $('basla').before(b); $('basla').className = 'ikinci'; $('basla').style.cssText = 'background:#FFF6DF'; } boyut(); }
$('m1').onclick = () => { kayit.mod = 1; sakla(); tuslar(); }; $('m2').onclick = () => { kayit.mod = 2; sakla(); tuslar(); }; $('basla').onclick = () => oyna(0);

// ---- oyun akışı
function oyna(n) {
  Ses.init(); if (document.activeElement) document.activeElement.blur(); ekran = 'oyun'; S = Core.yeni(n); kapsul = Core.kopya(S); sure = olu = kazanc = 0; dur = false; pr = []; aktif = oncu = 'f'; sonIp = ''; birak(); $('bas').hidden = $('kart').hidden = $('son').hidden = true; $('ust').hidden = false; $('bolum').textContent = Core.BOLUM[n].ad;
  document.documentElement.style.setProperty('--dis', RENK[Core.BOLUM[n].renk].dis); olcek = 0; pedler(); boyut(); Ses.muzik(true, n); if (kayit.acik < n) { kayit.acik = n; sakla(); }
}
// düşünce ikisi birden son saklanan yere döner, toplanan yapraklar kalır
function don() { const y = S.yap; S = Core.kopya(kapsul); S.yap = y; olu = 0; birak(); }
function kart(baslik, ic, dugmeler) { const k = $('kart'), d = k.firstElementChild; d.innerHTML = `<h2>${baslik}</h2>${ic}<div class="sira"></div>`; dugmeler.forEach(([ad, f], i) => { const b = document.createElement('button'); b.className = i ? 'ikinci' : 'ana'; b.textContent = ad; b.onclick = f; d.lastElementChild.append(b); }); k.hidden = false; d.querySelector('button').focus(); }
function durdur(a) { dur = a; birak(); $('kart').hidden = !a; Ses.muzik(!a, S.n); if (a) kart('Mola', '', [['Oyuna dön', () => durdur(false)], ['Bölümü baştan başlat', () => oyna(S.n)], ['Ana ekran', anaEkran]]); else if (document.activeElement) document.activeElement.blur(); }
const saatYaz = t => (t / 60 | 0) + ':' + String(t % 60 | 0).padStart(2, '0');
function kazandi() {
  const L = Core.BOLUM[S.n], hepsi = [...S.yap.f, ...S.yap.l].every(Boolean), hizli = sure <= L.sure; Ses.muzik(false); birak(); dur = true;
  const li = (v, resim, oldu, olmadi) => `<li class="${v ? '' : 'yok'}"><img src="img/${resim}.webp" alt=""><span>${v ? oldu : olmadi}</span></li>`, son = S.n == Core.BOLUM.length - 1, hedef = saatYaz(L.sure);
  const liste = li(1, 'yapA', 'Bölümü birlikte bitirdiniz.') + li(hepsi, 'yapB', 'Bütün yaprakları topladınız.', 'Bütün yaprakları toplayın.') + li(hizli, 'yapA', hedef + ' dolmadan bitirdiniz.', hedef + ' dolmadan bitirin.');
  kart('Başardınız!', `<p>${L.ad} bölümü bitti. Süreniz ${saatYaz(sure)}.</p><ul>${liste}</ul>`, [son ? ['Yola uzaktan bakın', bitis] : ['Sonraki bölüm', () => oyna(S.n + 1)], ['Yeniden dene', () => oyna(S.n)]]);
  if (!son && kayit.acik < S.n + 1) { kayit.acik = S.n + 1; sakla(); }
}
// ---- son: kamera uzaklaşır, yolun ne olduğu görünür
function bitis() { ekran = 'son'; dur = false; T = sonT = 0; sonSoz = -1; $('kart').hidden = $('ust').hidden = true; $('ipucu').classList.remove('s'); $('pedler').innerHTML = ''; $('degis').hidden = true; $('son').hidden = false; $('biz').classList.remove('s'); $('biz').innerHTML = Core.BOLUM.map(b => `<div><b>${b.ad[0]}</b>${b.ad.slice(1)}</div>`).join(''); document.querySelector('#son .sira').hidden = true; kayit.acik = 0; sakla(); Ses.muzik(true, 0); boyut(); }
const SOZ = [[1, 'Bütün yolu birlikte geçtiniz.'], [5.4, 'Meğer yol bir ejderhaymış.'], [9.5, 'Bu yoldan tek başına kimse geçemezdi.']];
$('s-bas').onclick = () => oyna(0); $('s-ana').onclick = anaEkran; $('b-dur').onclick = () => { if (!kazanc) durdur(true); };
const sesYaz = () => { $('dalga').style.opacity = Ses.sus ? 0 : 1; }; $('b-ses').onclick = e => { Ses.init(); Ses.degis(); sesYaz(); e.currentTarget.blur(); }; sesYaz();

function parca(x, y, c, n, v = 160) { for (let i = 0; i < n; i++) { const a = Math.random() * TAU, h = v * (.3 + Math.random()); pr.push({ x, y, vx: Math.cos(a) * h, vy: Math.sin(a) * h - 60, t: .5 + Math.random() * .4, c }); } }
function olaylar() {
  for (const e of S.olay) {
    Ses.cal(e); const c = S.k[e[1]];
    if (e[0] == 'yaprak') parca(e[2][0] * 40 + 20, e[2][1] * 40 + 20, e[1] == 'f' ? '#B8F5C8' : '#FFE08A', 14);
    if (e[0] == 'in') parca(c.x, c.y, '#ffffff', 3, 50); if (e[0] == 'saat') { kapsul = Core.kopya(S); parca(Core.BOLUM[S.n].saat.c * 40 + 20, Core.BOLUM[S.n].saat.r * 40 - 50, '#FFE9A8', 24); not('Saat Baş burayı sakladı. Düşerseniz buradan devam.', 3.5); }
    if (e[0] == 'dustu') { olu = 1.25; sars = az ? 0 : 1; parca(c.x, c.y - 28, TRENK[c.id], 34, 260); not(S.neden == 'd' ? KISI[kayit[c.id]].ad + ' dikene bastı.' : KISI[kayit[c.id]].son, 1.6); } if (e[0] == 'uyari') not('Ejderha üflüyor. Saklanın!', 2); if (e[0] == 'kazandi') { kazanc = 1; $('ipucu').classList.remove('s'); }
  }
}
let notT = 0, notS = ''; const not = (s, t) => { notS = s; notT = t; };
function ipucu(dt) {
  notT -= dt; let s = ''; if (notT > 0) s = notS; else { const c = S.k[oncu], r = c.y > 490 ? 17 : c.y > 290 ? 12 : 7, q = Core.BOLUM[S.n].ipucu.find(i => i[2] == r && c.x >= i[0] * 40 && c.x < (i[1] + 1) * 40); s = q ? yaz(q[3]) : ''; if (!q) s = sonIp && ipYok < 1 ? sonIp : ''; ipYok = q ? 0 : ipYok + dt; }
  if (s != sonIp) { sonIp = s; if (s) $('ipucu').textContent = s; } $('ipucu').classList.toggle('s', !!s && !dur && !kazanc);
}
const DT = 1 / 120; let kalan = 0;
function ilerle(dt) {
  if (olu > 0) { olu -= dt; if (olu <= 0) don(); } else if (!kazanc) { kalan += dt; const g = girdi(); if (kayit.mod == 2) for (const t of ['f', 'l']) if (g[t].sol || g[t].sag || g[t].zip) oncu = t; while (kalan >= DT) { kalan -= DT; Core.adim(S, g, DT); sure += DT; olaylar(); if (S.son) { kalan = 0; break; } } }
  else { kazanc += dt; if (kazanc > 1.9 && !dur) kazandi(); }
  for (const p of pr) { p.t -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; } pr = pr.filter(p => p.t > 0); sars = Math.max(0, sars - dt * 3); ipucu(dt);
  $('sure').textContent = saatYaz(sure); for (const t of ['f', 'l']) $('y' + t).textContent = S.yap[t].filter(Boolean).length + '/' + S.yap[t].length;
}
function ciz(dt) {
  const L = Core.BOLUM[S.n]; cx = ana; cx.setTransform(1, 0, 0, 1, 0, 0); cx.drawImage(katman.ark, 0, 0, cv.width, cv.height); if (sars > 0) cx.translate(Math.sin(T * 70) * 7 * sars * olcek, Math.cos(T * 90) * 5 * sars * olcek);
  if (L.ruzgar) { cx.save(); cx.scale(olcek, olcek); ejderBasi(S, dt); cx.restore(); } cx.drawImage(katman.on, 0, 0, cv.width, cv.height); cx.save(); cx.scale(olcek, olcek); esyalar(L, S);
  const sira = S.k.f.bin == 'kisi' ? ['l', 'f'] : ['f', 'l'];
  for (const t of sira) { const c = S.k[t], ol = olu > 0 && S.kim == t; if (ol) { karakter(kayit[t], c, { a: cl((olu - .8) / .45), s: 1 }); continue; } const a = kazanc ? 1 - ss(.4, 1.3, kazanc) : 1; if (c.yer && c.bin != 'kisi') { cx.fillStyle = rgba('#0A1428', .22 * a); cx.beginPath(); cx.ellipse(c.x, c.y, 17, 3.4, 0, 0, TAU); cx.fill(); } karakter(kayit[t], c.bin == 'kisi' ? { ...c, y: c.y - 30 } : c, { isik: t == 'l', a, egik: c.ruz / 1500 * c.dir }); if ((sure < 5 || kayit.mod == 1 && t == aktif) && a == 1) { const y = c.y - 112 - (c.bin == 'kisi' ? 30 : 0) + Math.sin(T * 5) * 3; cx.fillStyle = TRENK[t]; cx.strokeStyle = '#fff'; cx.lineWidth = 2.5; cx.beginPath(); cx.moveTo(c.x - 9, y - 8); cx.lineTo(c.x + 9, y - 8); cx.lineTo(c.x, y + 4); cx.closePath(); cx.stroke(); cx.fill(); } }
  havuzlar(L); if (L.ruzgar) esinti(S); for (const p of pr) { cx.globalAlpha = cl(p.t * 2.5); nokta(p.x, p.y, 3.4, p.c); } cx.globalAlpha = 1; cx.restore();
}
function sonSahne(dt) { sonT += dt; cx = ana; const d = cv.width / innerWidth; cx.setTransform(d, 0, 0, d, 0, 0); halka(sonT, innerWidth, innerHeight, kayit.f, kayit.l); let i = SOZ.length - 1; while (i >= 0 && sonT < SOZ[i][0]) i--; const p = document.querySelector('#son p'); if (i != sonSoz) { sonSoz = i; p.classList.remove('s'); if (i >= 0) setTimeout(() => { p.textContent = SOZ[i][1]; p.classList.add('s'); }, 500); } if (sonT > 9.5) $('biz').classList.add('s'); if (sonT > 11) document.querySelector('#son .sira').hidden = false; }
let onceki = 0;
function dongu(t) {
  requestAnimationFrame(dongu); const dt = Math.min(.05, (t - onceki) / 1000 || 0); onceki = t; T += dt; Ses.tik(S && ekran == 'oyun' && S.rz.hal == 'esinti' && !dur ? .5 : 0);
  if (ekran == 'bas') { resim($('bf'), kayit.f, 'f', 5.3); resim($('bl'), kayit.l, 'l', 5.3); } else if (ekran == 'son') sonSahne(dt); else { if (!dur) ilerle(dt); ciz(dur ? 0 : dt); }
}
yukle.then(() => {
  for (const t of ['f', 'l']) { for (const id of TAKIM[t]) { const b = document.createElement('button'), c = document.createElement('canvas'); c.width = c.height = 160; b.append(c); b.dataset.id = id; b.setAttribute('aria-label', KISI[id].hal); b.onclick = () => { secKisi(t, id); b.blur(); }; $('s' + t).append(b); resim(c, id, 0, 1.35); } secKisi(t, kayit[t]); }
  anaEkran(); requestAnimationFrame(dongu);
});
