/* Page behaviour: builds the lists from content.js and tells the dragon (world.js) where to go. */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches, FINE = matchMedia('(pointer:fine)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const dim = n => DIMS[n] || [4, 5];
const src = (n, full) => { const [w, h] = dim(n); return `img/${n}${full || Math.max(w, h) <= 1200 ? '' : '-t'}.webp`; };
const pic = (n, o = {}) => { const [w, h] = dim(n); return `<img src="${src(n, o.full)}" width="${w}" height="${h}" alt="${esc(o.alt || '')}"${o.eager ? '' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''} draggable="false">`; };
const holo = (n, alt, full) => { const u = src(n, full); return `<span class="holo">${pic(n, {alt, full})}<i style="-webkit-mask-image:url('${u}');mask-image:url('${u}')"></i><i style="-webkit-mask-image:url('${u}');mask-image:url('${u}')"></i></span>`; };
const W = window.World, root = document.documentElement, body = document.body, main = $('#main'), cv = $('#world');
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return .299 * r + .587 * g + .114 * b; };

/* ---------- opening when seen ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '80px 0px -7% 0px', threshold: .01});
const watch = r => $$('.card,.leaf,.chap', r).forEach(e => io.observe(e));

/* ---------- graphic design ---------- */
const CN = {Branding: 'Brand identity', Product: 'Product and brand', Posters: 'Poster', Covers: 'Cover art and illustration'};
const kind = p => p.kind || CN[p.cat], sub = p => kind(p) + (p.yr ? ', ' + p.yr : '');
let filt = 'all';
$('#chips').innerHTML = [['All', 'all'], ['Branding', 'Branding'], ['Product', 'Product'], ['Posters', 'Posters'], ['Covers, stickers and illustration', 'Covers']].map(([l, v]) => `<button data-f="${v}" aria-pressed="${v === 'all'}">${l}</button>`).join('');
function grid() { const g = $('#dgrid'); g.classList.toggle('all', filt === 'all'); g.innerHTML = P.map((p, i) => filt === 'all' || p.cat === filt ? `<button class="card" data-p="${i}"><span class="im">${pic('mk-' + p.id, {alt: ''})}</span><h3>${esc(p.t)}</h3><p>${esc(sub(p))}</p></button>` : '').join(''); watch(g); }
$('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; filt = b.dataset.f; $$('#chips button').forEach(x => x.setAttribute('aria-pressed', x === b)); grid(); });
$('#dgrid').addEventListener('click', e => { const c = e.target.closest('.card'); c && openP(+c.dataset.p); });
grid();

/* ---------- light on the stickers ---------- */
const light = (x, y) => { root.style.setProperty('--hx', 20 + x * 60 + '%'); root.style.setProperty('--hy', 20 + y * 60 + '%'); };
if (FINE) addEventListener('pointermove', e => { const x = e.clientX / innerWidth, y = e.clientY / innerHeight; light(x, y); }, {passive: true});

/* ---------- project sheet ---------- */
const sheet = $('#sheet'); let cur = -1, back = null, mandStop = null;
const vis = () => P.map((_, i) => i).filter(i => filt === 'all' || P[i].cat === filt);
const lock = on => { body.classList.toggle('lock', on); main.inert = on; $('#top').inert = on; if (on) cv.dataset.pause = 1; else delete cv.dataset.pause; };
const fav = (f, c = '') => f.img ? `<span class="fv ${c}">${pic(f.img)}</span>` : f.ring ? `<span class="fv ring ${c}"></span>` : `<span class="fv ${c}" style="background:${f.bg};color:${f.fg}">${esc(f.t)}</span>`;
function kit(p) {
  const k = p.kit; if (!k) return '';
  return `<div class="kit">${k.logo ? `<div><h4>Logo</h4><div class="klogo" style="background:${k.lbg}">${pic(k.logo, {full: 1, alt: p.t + ' logo'})}</div></div>` : ''}${k.fav ? `<div><h4>Icon</h4><div class="favrow">${fav(k.fav)}${fav(k.fav, 's')}</div></div>` : ''}<div class="kfull"><h4>Colours, tap to copy</h4><div class="pal">${k.pal.map(c => `<button class="sw" data-hex="${c[1]}" style="--c:${c[1]};--on:${lum(c[1]) > 135 ? '#0a1420' : '#fff'}"><b>${esc(c[0])}</b><span>${c[1]}</span></button>`).join('')}</div></div></div>`;
}
const gallery = p => p.g.length ? `<div class="gal${p.g.length < 2 ? ' one' : ''}">${p.g.map((g, j) => `<button data-lb="g${j}" aria-label="Enlarge: ${esc(g[1])}">${pic(g[0], {alt: g[1]})}<span>${esc(g[1])}</span></button>`).join('')}</div>` : '';
const evoke = () => SEASONS.map((s, q) => `<section class="sea" style="background:linear-gradient(${q ? SEASONS[q - 1].bg[2] : '#071125'},transparent 340px),radial-gradient(ellipse at 15% 25%,${s.bg[0]}cc,transparent 58%),radial-gradient(ellipse at 90% 70%,${s.bg[1]}b0,transparent 58%),${s.bg[2]}"><div class="wrap"><h3>${esc(s.t)}</h3><p class="n">${esc(s.note)}</p>
  ${s.dance ? `<div class="dance" style="margin:0 0 clamp(50px,9vh,110px)">${['a', 'b'].map((k, i) => `<div class="ring${i ? ' rev' : ''}">${pic(`new/sum-dance-${k}-ring`, {cls: 'r spin', alt: 'Four figures dancing hand in hand'})}${pic(`new/sum-dance-${k}-core`, {cls: 'c', alt: ''})}</div>`).join('')}</div>` : ''}
  ${s.lead ? `<div class="leadst"><span class="bob">${holo(s.lead[0], s.lead[1])}</span></div>` : ''}
  <div class="tri">${s.items.map((t, j) => `<figure><span class="bob" style="--bd:${-j * 2.1}s">${holo(t[0], t[1])}</span><figcaption>${esc(t[1])}${t[2] ? `<small>${esc(t[2])}</small>` : ''}</figcaption></figure>`).join('')}</div>
  ${s.minis.length ? `<div class="minis">${s.minis.map((m, j) => `<span class="bob" style="--bd:${-j * 1.4}s">${pic(m)}</span>`).join('')}</div>` : ''}
  ${s.photo ? `<div class="ph">${pic(s.photo[0], {full: 1, alt: s.photo[1]})}<span>${esc(s.photo[1])}</span></div>` : ''}</div></section>`).join('');
function openP(i, push = true) {
  const p = P[i], v = vis().includes(i) ? vis() : P.map((_, k) => k), pos = v.indexOf(i); cur = i; mandStop && mandStop(); mandStop = null;
  const hn = p.hero || p.cover, [hw, hh] = dim(hn);
  $('#sBody').innerHTML = `<div class="wrap"><div class="shead"><div><h2 id="sTitle">${esc(p.t)}</h2><p class="sum">${esc(p.sum)}</p></div>
   <dl class="smeta"><div><dt>Kind of work</dt><dd>${esc(sub(p))}</dd></div>${p.meta.map(m => `<div><dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd></div>`).join('')}${p.link ? `<div><dt>Link</dt><dd><a href="${p.link[1]}" target="_blank" rel="noopener">${esc(p.link[0])}</a></dd></div>` : ''}</dl></div></div>
   ${p.special === 'evoke' ? evoke() : `<div class="wrap">${p.special === 'mandala' ? '<canvas class="mand" id="mand" role="img" aria-label="A mandala that draws itself and drifts away like sand"></canvas><p class="mhint">Tap the mandala to let it go.</p>' : `<div class="shero" style="${p.cb ? `--hb:${p.cb};` : ''}${p.fit ? '--hp:clamp(24px,6vw,72px)' : ''}"><img src="img/${hn}.webp" width="${hw}" height="${hh}" alt="${esc(p.t)}" style="max-width:${Math.round(hw * 1.4)}px"></div>${kit(p)}`}
   ${p.stickers ? `<div class="stk">${p.stickers.map((s, j) => `<button data-lb="s${j}" style="--r:${[-6, 4, -3, 7, -8, 3][j]}deg" aria-label="Sticker ${j + 1}">${pic(s, {alt: 'Round sticker'})}</button>`).join('')}</div>` : ''}${gallery(p)}</div>`}
   <div class="wrap snext">${pos > 0 ? `<button data-to="${v[pos - 1]}">Previous<b>${esc(P[v[pos - 1]].t)}</b></button>` : ''}${pos < v.length - 1 ? `<button data-to="${v[pos + 1]}">Next<b>${esc(P[v[pos + 1]].t)}</b></button>` : '<button data-close>Back to<b>All projects</b></button>'}</div>`;
  $('#sCount').textContent = `${pos + 1} / ${v.length}`; $('#sPrev').disabled = pos <= 0; $('#sNext').disabled = pos >= v.length - 1; sheet.nav = d => v[pos + d] != null && openP(v[pos + d]);
  if (sheet.hidden) { back = document.activeElement; sheet.hidden = false; lock(true); } sheet.scrollTop = 0;
  if (push) history.replaceState(null, '', '#' + p.id);
  if (p.special === 'mandala') mandStop = mandala($('#mand'));
  sheet.focus({preventScroll: true});
}
function closeP() { if (sheet.hidden) return; sheet.hidden = true; mandStop && mandStop(); mandStop = null; lock(false); history.replaceState(null, '', location.pathname + location.search); back && back.focus && back.focus({preventScroll: true}); }
sheet.addEventListener('click', e => {
  const t = e.target.closest('button'); if (!t) return; const p = P[cur];
  if (t.id === 'sClose' || 'close' in t.dataset) closeP(); else if (t.id === 'sPrev') sheet.nav(-1); else if (t.id === 'sNext') sheet.nav(1); else if (t.dataset.to) openP(+t.dataset.to);
  else if (t.dataset.hex) copy(t.dataset.hex, t.dataset.hex + ' copied'); else if (t.dataset.lb) { const k = t.dataset.lb; k[0] === 's' ? openLB(p.stickers.map(s => ({n: s, t: p.t, c: 'Round sticker set'})), +k.slice(1)) : openLB(p.g.map(g => ({n: g[0], t: p.t, c: g[1]})), +k.slice(1)); }
});

/* a mandala that draws itself, then leaves like sand */
function mandala(c) {
  const x = c.getContext('2d'), S = c.width = c.height = 1000, m = S / 2, TA = Math.PI * 2, N = 12, L = []; const C = ['#F5EEE4', '#8CC7A1', '#F2CC86', '#4FE3A6'];
  const add = (f, n, col, w = 3) => L.push({f, n, col, w});
  [90, 185, 290, 400, 470].forEach((r, i) => add(t => [m + r * Math.cos(t * TA - 1.57), m + r * Math.sin(t * TA - 1.57)], 220, C[i % 2]));
  for (let k = 0; k < N; k++) { const a = k / N * TA; add(t => [m + 470 * t * Math.cos(a), m + 470 * t * Math.sin(a)], 80, '#5d7f86', 1.6); }
  const petal = (r0, r1, w, n, off, col) => { for (let k = 0; k < n; k++) { const a = (k + off) / n * TA; add(t => { const u = t < .5 ? t * 2 : 2 - t * 2, s = t < .5 ? 1 : -1, r = r0 + (r1 - r0) * u, b = a + s * w * Math.sin(Math.PI * Math.pow(u, .8)); return [m + r * Math.cos(b), m + r * Math.sin(b)]; }, 70, col); } };
  petal(26, 185, .24, 12, 0, C[2]); petal(90, 290, .17, 12, .5, C[1]); petal(185, 400, .13, 12, 0, C[3]); petal(290, 470, .10, 12, .5, C[0]); petal(20, 90, .3, 6, 0, C[3]);
  for (let k = 0; k < 24; k++) { const a = (k + .5) / 24 * TA; add(t => { const q = t * 13, r = 13 * (1 - t); return [m + 435 * Math.cos(a) + r * Math.cos(q), m + 435 * Math.sin(a) + r * Math.sin(q)]; }, 30, C[2], 2.4); }
  const tot = L.reduce((s, l) => s + l.n, 0); let on = true, t0 = performance.now(), go = 0, dust = null; const DR = 9000, HOLD = 2600;
  const lines = p => { let left = p * tot; for (const l of L) { if (left <= 0) break; const n = Math.min(l.n, left); x.beginPath(); for (let i = 0; i <= n; i++) { const q = l.f(i / l.n); i ? x.lineTo(...q) : x.moveTo(...q); } x.strokeStyle = l.col; x.lineWidth = l.w; x.stroke(); left -= l.n; } };
  const sand = () => { const o = []; for (const l of L) for (let i = 0; i < l.n; i += 1) for (let k = 0; k < 2; k++) { const q = l.f((i + Math.random()) / l.n); o.push([q[0], q[1], Math.random(), Math.random(), l.col]); } return o; };
  c.onclick = () => { if (!go) go = performance.now(); };
  x.lineCap = 'round'; if (RM) { lines(1); return () => {}; }
  (function f(now) { if (!on) return; requestAnimationFrame(f); const e = now - t0; x.clearRect(0, 0, S, S);
    if (!go) { lines(Math.min(1, e / DR)); if (e > DR + HOLD) go = now; return; }
    dust = dust || sand(); const g = (now - go) / 1000; for (const d of dust) { const u = Math.max(0, g - (1 - d[0] / S) * 1.6 - d[2] * .7), k = u * u; const a = 1 - u / 2.6; if (a <= 0) continue; const X = d[0] + k * (90 + 120 * d[3]); x.globalAlpha = a * Math.max(0, Math.min(1, (S - X) / 160)); x.fillStyle = d[4]; x.fillRect(d[0] + k * (90 + 120 * d[3]) + Math.sin(u * 3 + d[2] * 9) * u * 12, d[1] - k * 46 * (d[2] - .25) + Math.cos(u * 2.4 + d[3] * 9) * u * 10, 2.6, 2.6); } x.globalAlpha = 1;
    if (g > 5.2) { go = 0; dust = null; t0 = now; } })(performance.now());
  return () => { on = false; };
}

/* ---------- modelling ---------- */
let unit = 'cm'; const fmt = s => { if (typeof s[1] !== 'number') return s[1]; if (unit === 'cm') return s[1] + ' cm'; const q = s[1] / 2.54; if (s[2] === 'h') { const f = Math.floor(q / 12); return `${f}′${Math.round((q - f * 12) * 2) / 2}″`; } return Math.round(q * 2) / 2 + '″'; };
const stats = () => $('#stats').innerHTML = ST.map(s => `<div><dt>${s[0]}</dt><dd>${fmt(s)}</dd></div>`).join(''); stats();
$$('.unit button').forEach(b => b.addEventListener('click', () => { unit = b.dataset.u; $$('.unit button').forEach(x => x.setAttribute('aria-pressed', x === b)); stats(); }));
const digi = DIGI.map(n => ({n, t: 'Natural digitals', c: 'Portrait and full length, no fuss'}));
$('#digi').innerHTML = DIGI.map((n, i) => `<button class="leaf" data-i="${i}" aria-label="Open digital ${i + 1}">${pic(n)}</button>`).join('');
$('#digi').addEventListener('click', e => { const b = e.target.closest('button'); b && openLB(digi, +b.dataset.i); }); $('#compPic').addEventListener('click', () => openLB(digi, 0));
const vine = k => { let d = 'M-20 40', l = ''; for (let i = 0; i < 9; i++) { const x = i * 170 + 65, u = (i + k) % 2 ? 1 : -1; d += ` q42 ${26 * u} 85 0 t85 0`; const X = x + 18, Y = 40 + 11 * u; l += `<path class="l" style="--dl:${i * 190}ms;${u > 0 ? 'transform-origin:0 0' : ''}" d="M${X} ${Y} q10 ${22 * u} 38 ${20 * u} q-6 ${-22 * u} -38 ${-20 * u}z"/>`; } return `<svg class="vine" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="${d}"/>${l}</svg>`; };
$('#chaps').innerHTML = CH.map((c, ci) => `<article class="chap">${vine(ci)}<div class="wrap chead"><h3>${esc(c[0])}</h3><span class="hand">${esc(c[1])}</span><div class="nav"><button data-s="-1" aria-label="Scroll back">‹</button><button data-s="1" aria-label="Scroll forward">›</button></div><p>${esc(c[2].replace(/ · /g, ', '))}</p></div><div class="strip" tabindex="0" aria-label="${esc(c[0])} photos">${c[3].map((n, j) => `<button class="leaf" data-j="${j}" aria-label="Open photo ${j + 1}">${pic(n)}</button>`).join('')}</div></article>`).join('');
$$('.chap').forEach((el, ci) => {
  const s = $('.strip', el), items = CH[ci][3].map(n => ({n, t: CH[ci][0], c: CH[ci][2].replace(/ · /g, ', ')})); let moved = false, down = false, sx = 0, sl = 0; const by = d => s.scrollBy({left: d * s.clientWidth * .7, behavior: RM ? 'auto' : 'smooth'});
  s.addEventListener('click', e => { const b = e.target.closest('button'); if (b && !moved) openLB(items, +b.dataset.j); }); $$('.nav button', el).forEach(b => b.addEventListener('click', () => by(+b.dataset.s)));
  s.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); by(e.key === 'ArrowRight' ? 1 : -1); } });
  s.addEventListener('pointerdown', e => { moved = false; if (e.pointerType !== 'mouse') return; down = true; sx = e.clientX; sl = s.scrollLeft; }); addEventListener('pointermove', e => { if (!down) return; const d = e.clientX - sx; if (Math.abs(d) > 5) { moved = true; s.style.scrollSnapType = 'none'; } s.scrollLeft = sl - d; }, {passive: true}); addEventListener('pointerup', () => { if (down) { down = false; s.style.scrollSnapType = ''; } });
});
watch(document);

/* ---------- other ---------- */
const lbs = {art: ART.map(a => ({n: a[0], t: a[1], c: a[2]})), ai: AI.map(a => ({n: a[0], t: a[1], c: a[2]})), cast: GAME.map(a => ({n: `game/${a[0]}-sheet`, t: a[1], c: a[3]})), shot: SHOTS.map(a => ({n: a[0], t: a[1], c: a[2]})), hand: HANDPIC.map(a => ({n: a[0], t: a[1], c: a[2]}))};
const tile = (a, i, k) => `<button class="tile" data-k="${k}" data-i="${i}"><span class="im">${pic(a[0])}</span><h4>${esc(a[1])}</h4><p>${esc(a[2])}</p></button>`;
$('#oArt').innerHTML = ART.map((a, i) => tile(a, i, 'art')).join(''); $('#oAi').innerHTML = AI.map((a, i) => tile(a, i, 'ai')).join('');
$('#cast').innerHTML = GAME.map((a, i) => `<button class="chr" data-k="cast" data-i="${i}"><span class="im">${pic('game/' + a[0])}</span><h4>${esc(a[1])}</h4><p>${esc(a[2])}</p></button>`).join('');
$('#shots').innerHTML = SHOTS.map((a, i) => `<button data-k="shot" data-i="${i}" aria-label="Enlarge: ${esc(a[1])}">${pic(a[0], {alt: a[1]})}<span>${esc(a[2])}</span></button>`).join('');
$('#ylpics').innerHTML = HANDPIC.map((a, i) => `<button data-k="hand" data-i="${i}" aria-label="Enlarge: ${esc(a[1])}">${pic(a[0], {alt: a[1], full: !i})}</button>`).join('');
$('#oList').innerHTML = OL.map(o => `<a href="${o[3]}" target="_blank" rel="noopener"><b>${esc(o[0])}</b><span>${esc(o[1])}</span><i>${esc(o[2].replace(' ↗', ''))}</i></a>`).join('');
document.addEventListener('click', e => { const b = e.target.closest('main [data-k]'); b && openLB(lbs[b.dataset.k], +b.dataset.i); });

/* pendants on their cords, with real weight */
const rail = $('#rail'), OX = {'new/yl-spiral-l': '-91%', 'new/yl-spiral-r': '-12%', 'new/yl-drop': '-52%', 'new/yl-gem': '-44%'};
const pw = () => Math.min(innerWidth * .215, 230); let pend = [];
function hang() {
  const n = innerWidth < 640, X = n ? [25, 45, 69, 79] : [19, 40, 62, 81], Ln = n ? [120, 215, 165, 46] : [.22, .40, .24, .15].map(k => k * rail.clientHeight);
  rail.innerHTML = HAND.map((h, i) => { const l = Ln[i]; return `<div class="pend" style="--x:${X[i]}%;--len:${l}px;--pw:${pw() * h.s * (n ? 1.25 : 1)}px;--ox:${OX[h.n]}"><svg viewBox="-60 0 120 ${l}" preserveAspectRatio="none" aria-hidden="true">${h.cord === 'cord' ? `<path d="M-34 0 Q-20 ${l * .6} 0 ${l - 14} Q20 ${l * .6} 34 0" fill="none" stroke="#8b6a55" stroke-width="2.4"/><circle cx="0" cy="${l - 6}" r="8" fill="none" stroke="#c9d2d6" stroke-width="2.4"/>` : `<path d="M0 0 V${Math.max(10, l - 74)}" stroke="#c9d2d6" stroke-width="2.2" stroke-dasharray="7 4"/><circle cx="0" cy="${l - 54}" r="21" fill="none" stroke="#c9d2d6" stroke-width="4"/><path d="M0 ${l - 32} V${l}" stroke="#c9d2d6" stroke-width="3.2" stroke-dasharray="7 3"/>`}</svg><button data-n="${i}" aria-label="${esc(h.t)}, enlarge">${pic(h.n, {alt: h.t})}</button></div>`; }).join('');
  pend = $$('.pend', rail).map((el, i) => ({el, a: (i % 2 ? .1 : -.12), v: 0, k: 9.8 / (Ln[i] + 190) * 260}));
}
hang(); let rw = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - rw) > 40) { rw = innerWidth; hang(); } });
rail.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const f = HAND[+b.dataset.n].full; openLB(lbs.hand, lbs.hand.findIndex(x => x.n === f)); });
let railOn = false, px = 0; new IntersectionObserver(e => railOn = e[0].isIntersecting).observe(rail);
rail.addEventListener('pointermove', e => { const dx = e.clientX - px; px = e.clientX; if (Math.abs(dx) > 90) return; const r = rail.getBoundingClientRect(); pend.forEach(p => { const b = p.el.getBoundingClientRect(), c = (b.left + b.right) / 2, d = Math.abs(e.clientX - c); if (d < 130 && e.clientY < r.top + p.el.offsetHeight + 230) p.v -= dx * .004 * (1 - d / 130); }); }, {passive: true});
let ls = scrollY; if (!RM) (function sw(t) { requestAnimationFrame(sw); const dy = scrollY - ls; ls = scrollY; if (!railOn) return; const n = performance.now() / 1000; pend.forEach((p, i) => { p.v += (-p.k * Math.sin(p.a) + Math.sin(n * .7 + i * 2) * .10) / 60 + dy * .00035 * (i % 2 ? 1 : -1); p.v *= .988; p.a = Math.max(-.9, Math.min(.9, p.a + p.v / 60 * 3)); p.el.style.transform = `rotate(${p.a}rad)`; }); })();

/* ---------- picture viewer ---------- */
const lb = $('#lb'); let L = [], li = 0, lbBack = null;
function drawLB() { const it = L[li], im = $('#lbI'); im.src = `img/${it.n}.webp`; im.alt = it.t; $('#lbC').innerHTML = `<b>${esc(it.t)}</b>${esc(it.c || '')}`; $('#lbN').textContent = `${li + 1} / ${L.length}`; im.style.animation = 'none'; void im.offsetHeight; im.style.animation = ''; $('#lbP').hidden = $('#lbNx').hidden = L.length < 2; if (L[li + 1]) new Image().src = `img/${L[li + 1].n}.webp`; }
function openLB(a, i) { L = a; li = i; lbBack = document.activeElement; lb.hidden = false; lock(true); sheet.inert = true; drawLB(); $('#lbX').focus({preventScroll: true}); }
function closeLB() { lb.hidden = true; sheet.inert = false; if (sheet.hidden) lock(false); lbBack && lbBack.focus && lbBack.focus({preventScroll: true}); }
const step = d => { li = (li + d + L.length) % L.length; drawLB(); };
$('#lbX').onclick = closeLB; $('#lbP').onclick = () => step(-1); $('#lbNx').onclick = () => step(1); lb.addEventListener('click', e => { if (e.target === lb || e.target.id === 'lbF') closeLB(); });
let tx = null; lb.addEventListener('touchstart', e => { tx = e.touches.length === 1 ? e.touches[0].clientX : null; }, {passive: true}); lb.addEventListener('touchend', e => { if (tx === null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 45 && L.length > 1) step(d < 0 ? 1 : -1); tx = null; });

/* ---------- 37-page portfolio ---------- */
const PV = $('#pv'), deck = $('#pvDeck'), NP = 37; let pi = 0, pvBack = null;
const pvGo = (i, b) => { pi = Math.max(0, Math.min(NP - 1, i)); deck.scrollTo({left: pi * deck.clientWidth, behavior: b || (RM ? 'auto' : 'smooth')}); }, pvSync = () => { pi = Math.round(deck.scrollLeft / Math.max(1, deck.clientWidth)); $('#pvN').textContent = `${pi + 1} / ${NP}`; $('#pvR').value = pi + 1; };
deck.addEventListener('scroll', () => requestAnimationFrame(pvSync), {passive: true});
function openPV() { if (!deck.children.length) deck.innerHTML = Array.from({length: NP}, (_, i) => `<div class="pvp"><img src="img/pf/p${String(i + 1).padStart(2, '0')}.webp" width="1800" height="1350" alt="Portfolio page ${i + 1}" ${i < 2 ? '' : 'loading="lazy"'}></div>`).join(''); pvBack = document.activeElement; PV.hidden = false; lock(true); pvGo(0, 'auto'); pvSync(); PV.focus({preventScroll: true}); }
function closePV() { PV.hidden = true; lock(false); pvBack && pvBack.focus({preventScroll: true}); }
$$('[data-pdf]').forEach(b => b.addEventListener('click', openPV)); $('#pvX').onclick = closePV; $('#pvP').onclick = () => pvGo(pi - 1); $('#pvNx').onclick = () => pvGo(pi + 1); $('#pvR').addEventListener('input', e => pvGo(+e.target.value - 1, 'auto')); addEventListener('resize', () => { if (!PV.hidden) pvGo(pi, 'auto'); });
addEventListener('keydown', e => { const r = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0, x = e.key === 'Escape'; if (!r && !x) return;
  if (!lb.hidden) return x ? closeLB() : L.length > 1 && step(r); if (!PV.hidden) { if (e.target.id === 'pvR' && r) return; e.preventDefault(); return x ? closePV() : pvGo(pi + r); } if (!sheet.hidden) x ? closeP() : sheet.nav(r); });

/* ---------- copy ---------- */
let tT; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('on'), 2000); };
const copy = (t, m) => { try { navigator.clipboard.writeText(t).then(() => toast(m), () => toast(t)); } catch (e) { toast(t); } };
$('#mail').addEventListener('click', () => copy('yesimcaglar22@hotmail.com', 'Email address copied'));

/* ---------- telling the dragon where to go ---------- */
const zones = $$('[data-world]'), T0 = [[.012, .026, .072], [.01, .12, .13], [.02, .06, .17]];
const TINT = {hero: T0, stone: [[.008, .028, .055], [.0, .16, .13], [.0, .07, .13]], plant: [[.012, .034, .034], [.05, .14, .03], [.0, .09, .10]], dragon: [[.024, .016, .066], [.16, .03, .14], [.03, .05, .22]], ring: [[.01, .024, .06], [.02, .11, .11], [.10, .05, .12]]};
let zone = '', form = 'dragon', introOn = true, lastY = 0;
function where() {
  const y = scrollY, h = innerHeight; let z = zones[0]; for (const s of zones) if (s.offsetTop <= y + h * .55) z = s; const n = z.dataset.world, {asp} = W.view ? W.view() : {asp: 1.6}, tall = asp < .95;
  $('#top').classList.toggle('home', y < h * .6); $('#top').classList.toggle('solid', y > h * .6); if (Math.abs(y - lastY) > 6) { $('#top').classList.toggle('away', y > lastY && y > h); lastY = y; }
  const g = Math.max(0, Math.min(1, (y - z.offsetTop + h * .3) / Math.max(1, z.offsetHeight - h * .4)));
  if (n === 'stone') W.place('stone', tall ? 0 : asp * .46, tall ? .30 : .14, (tall ? .60 : .92) * (1 + g * g * .75), g * 1.7);
  if (n === 'plant') W.place('plant', tall ? 0 : asp * .50, tall ? .30 : .04, tall ? .68 : 1.02, g * 1.4);
  if (n === 'ring') { const r = $('#mail b').getBoundingClientRect(), k = Math.min(asp * .70, .66); W[W.playing ? 'ringAt' : 'mode']('ring', [((r.left + r.width / 2) / innerWidth * 2 - 1) * asp, 1 - (r.top + r.height / 2) / h * 2], k); }
  if (n !== zone && !introOn) { zone = n; go(n); const id = {stone: 'design', calm2: 'modelling', plant: 'modelling', dragon: 'other', calm3: 'other', ring: 'about'}[n] || (n === 'calm' ? (z.id === 'about' ? 'about' : 'design') : ''); $$('[data-nav]').forEach(a => a.dataset.nav === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); if (RM && W.redraw) W.redraw(); }
}
function go(n) {
  const calm = n.startsWith('calm'); W.tint(TINT[calm ? {calm: 'stone', calm2: 'plant', calm3: 'dragon'}[n] : n] || T0);
  if (n === 'stone' || n === 'plant') { W.shape(n, 1.7); W.dim(1); W.grow && W.grow(1); return; }
  if (n === 'hero') { W.mode('orbit'); W.shape(form, 1.6); W.dim(1); return; }
  W.shape('dragon', 1.6); if (n !== 'ring') W.mode(n === 'dragon' ? 'near' : 'swim'); W.dim(calm ? .40 : 1); if (n === 'dragon') W.kick();
}
addEventListener('scroll', () => requestAnimationFrame(where), {passive: true}); addEventListener('resize', where);
$$('.phil button').forEach(b => { const f = () => { if (introOn) return; form = b.dataset.form; $$('.phil button').forEach(x => x.classList.toggle('on', x === b)); const {asp} = W.view ? W.view() : {asp: 1.6}, t = asp < .95; W.place('stone', t ? 0 : asp * .42, t ? .42 : .30, t ? .42 : .66, 0); W.place('plant', t ? 0 : asp * .42, t ? .42 : .26, t ? .48 : .70, 0); if (zone === 'hero') W.shape(form, 1.3); if (RM && W.redraw) W.redraw(); }; b.addEventListener('click', f); if (FINE) b.addEventListener('mouseenter', f); });

/* ---------- opening: a spark writes the name, the name becomes the dragon ---------- */
function letters() {
  const c = document.createElement('canvas'), k = 1; c.width = innerWidth * k; c.height = innerHeight; const x = c.getContext('2d', {willReadFrequently: true}), cs = getComputedStyle($('#name')); x.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; if ('letterSpacing' in x) x.letterSpacing = cs.letterSpacing; x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
  $$('#name span').forEach(s => { const r = s.getBoundingClientRect(), m = x.measureText(s.textContent), a = m.fontBoundingBoxAscent, d = m.fontBoundingBoxDescent; x.fillText(s.textContent, r.left, r.top + r.height / 2 + (a - d) / 2); });
  const D = x.getImageData(0, 0, c.width, c.height).data, o = []; for (let yy = 0; yy < c.height; yy += 2) for (let xx = 0; xx < c.width; xx += 2) if (D[(yy * c.width + xx) * 4 + 3] > 120) o.push(xx, yy); return o;
}
function endIntro() { if (!introOn) return; introOn = false; body.classList.remove('intro'); zone = ''; where(); }
const plain = W.off || RM || scrollY > innerHeight * .5 || (location.hash && location.hash.length > 1 && location.hash !== '#top');
if (plain) endIntro(); else {
  body.classList.add('intro'); const wait = ms => new Promise(r => setTimeout(r, ms));
  Promise.race([document.fonts.load('500 100px "Grenze Gotisch"', 'Yesim Caglar').then(() => document.fonts.ready), wait(2500)]).then(async () => { await wait(500); if (!introOn) return; const p = letters(); if (p.length < 200) return endIntro(); W.name(p); W.shape('name', 1.5); await wait(2700); endIntro(); });
  ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(e => addEventListener(e, endIntro, {once: true, passive: true})); setTimeout(endIntro, 7000);
}

/* ---------- addresses ---------- */
function route() { const h = decodeURIComponent(location.hash.slice(1)); const i = P.findIndex(p => p.id === h); if (i > -1) { openP(i, false); return; } if (!sheet.hidden) closeP(); }
$('[data-top]').addEventListener('click', e => { e.preventDefault(); scrollTo({top: 0, behavior: RM ? 'auto' : 'smooth'}); });
addEventListener('hashchange', route); route(); where();
}
