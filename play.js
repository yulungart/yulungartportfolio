/* Two extras: the music button, and the last screen where you steer the dragon and it eats jade. */
{
const $ = s => document.querySelector(s), W = window.World, RM = matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- music: starts with the first click or tap, one button turns it off for good ---------- */
const btn = $('#music'), au = new Audio(); au.src = 'audio/jade-water.mp3'; au.loop = true; au.preload = 'none'; au.volume = 0;
const MAX = .55; let want = true, on = false, ramp = 0, ac = null;
try { want = localStorage.getItem('yc-music') !== 'off'; } catch (e) {}
const show = () => { btn.setAttribute('aria-pressed', on); btn.setAttribute('aria-label', on ? 'Turn music off' : 'Turn music on'); };
const fade = to => { clearInterval(ramp); ramp = setInterval(() => { const d = to - au.volume; if (Math.abs(d) < .02) { au.volume = to; clearInterval(ramp); if (!to) au.pause(); } else au.volume = Math.max(0, Math.min(1, au.volume + Math.sign(d) * .018)); }, 40); };
const start = () => { on = true; show(); try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); } catch (e) {} const p = au.play(); p && p.then(() => fade(MAX)).catch(() => { on = false; show(); }); };
const stop = () => { on = false; show(); fade(0); };
const keep = v => { try { localStorage.setItem('yc-music', v); } catch (e) {} };
btn.addEventListener('click', e => { e.stopPropagation(); if (on) { stop(); keep('off'); want = false; } else { start(); keep('on'); want = true; } });
const first = e => { if (e.target.closest && e.target.closest('#music')) return off(); if (want && !on) start(); off(); }, off = () => ['click', 'keydown'].forEach(k => removeEventListener(k, first, true));
['click', 'keydown'].forEach(k => addEventListener(k, first, true));
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (on) au.pause(); } else if (on) au.play().catch(() => {}); });
show();
const SC = [67, 69, 71, 74, 76, 79, 81, 83, 86, 88]; let step = 0;
function pling() { if (!on || !ac) return; const t = ac.currentTime, f = 440 * 2 ** ((SC[step++ % SC.length] - 69) / 12), o = ac.createGain(); o.gain.setValueAtTime(0, t); o.gain.linearRampToValueAtTime(.13, t + .006); o.gain.exponentialRampToValueAtTime(.0005, t + 1.5); o.connect(ac.destination);
  [[1, 1], [2.01, .32], [3.98, .10]].forEach(([k, a]) => { const s = ac.createOscillator(), g = ac.createGain(); s.frequency.value = f * k; g.gain.value = a; s.connect(g); g.connect(o); s.start(t); s.stop(t + 1.6); }); }

/* ---------- the jade feast ---------- */
const hi = $('#hi'), cv = $('#feast'), info = $('#feastInfo'), rest = $('#feastRest');
if (W.off || RM || !W.mouth) { cv.remove(); info.remove(); rest.remove(); }
else {
  const x = cv.getContext('2d'), TOUCH = !matchMedia('(pointer:fine)').matches, HINT = TOUCH ? 'Tap a jade stone and the dragon flies there. Then drag to steer it.' : 'Move the mouse or use the arrow keys to steer the dragon. It eats the jade.';
  let w = 0, h = 0, q = 1, seen = false, playing = false, idle = 0, eaten = 0, stones = [], bits = [], tgt = [0, 0], keys = {}, last = 0, down = false;
  const R = (a, b) => a + Math.random() * (b - a), NS = () => w < 640 ? 6 : 9;
  info.textContent = HINT;
  // faceted stones, drawn once
  const gem = k => { const c = document.createElement('canvas'), S = c.width = c.height = 160, g = c.getContext('2d'), n = 7 + k % 3, m = S / 2, o = [], i2 = []; for (let i = 0; i < n; i++) { const a = i / n * 6.283 + R(-.12, .12), r = R(40, 50); o.push([m + Math.cos(a) * r, m + Math.sin(a) * r * 1.08]); i2.push([m - 3 + Math.cos(a + .2) * r * .52, m - 5 + Math.sin(a + .2) * r * .54]); }
    const gl = g.createRadialGradient(m, m, 20, m, m, 80); gl.addColorStop(0, '#4fe3a688'); gl.addColorStop(1, '#4fe3a600'); g.fillStyle = gl; g.fillRect(0, 0, S, S);
    const f = (p, l) => { g.beginPath(); p.forEach((v, i) => i ? g.lineTo(...v) : g.moveTo(...v)); g.closePath(); g.fillStyle = `hsl(${152 + k * 3} ${58 - l * .15}% ${l}%)`; g.fill(); g.strokeStyle = '#d8ffe955'; g.lineWidth = 1.2; g.stroke(); };
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, ax = (o[i][0] + o[j][0]) / 2 - m, ay = (o[i][1] + o[j][1]) / 2 - m, d = (-ax * .5 - ay * .85) / 50; f([o[i], o[j], i2[j], i2[i]], 36 + d * 22); } f(i2, 58); g.beginPath(); g.ellipse(m - 13, m - 19, 9, 5, -.6, 0, 7); g.fillStyle = '#f4fff8cc'; g.fill(); return c; };
  const GEMS = [0, 1, 2, 3].map(gem);
  const size = () => { q = Math.min(devicePixelRatio || 1, 2); w = hi.clientWidth; h = hi.clientHeight; cv.width = w * q; cv.height = h * q; };
  function blocked(px, py) { const b = hi.getBoundingClientRect(); for (const e of hi.querySelectorAll('b,p,footer,.feast')) { const r = e.getBoundingClientRect(); if (r.width && px > r.left - b.left - 34 && px < r.right - b.left + 34 && py > r.top - b.top - 30 && py < r.bottom - b.top + 30) return true; } return false; }
  function spawn(d = 0) { const m = head(); for (let k = 0; k < 60; k++) { const px = R(.07, .93) * w, py = R(.11, .90) * h; if (blocked(px, py) || stones.some(s => Math.hypot(s.x - px, s.y - py) < Math.min(w, h) * .19) || Math.hypot(m[0] - px, m[1] - py) < 120) continue; stones.push({x: px, y: py, r: R(20, 28), g: GEMS[Math.random() * 4 | 0], a: R(0, 6), v: R(-.4, .4), b: -d, p: R(0, 6)}); return; } }
  const head = () => { const m = W.mouth(), b = hi.getBoundingClientRect(); return [m[0] - b.left, m[1] - b.top, m[2]]; };
  const aim = () => { const b = hi.getBoundingClientRect(); W.steer(tgt[0] + b.left, tgt[1] + b.top); };
  function begin(px, py) { tgt = [px, py]; idle = 0; if (!playing) { playing = true; W.playing = true; hi.classList.add('play'); rest.hidden = false; W.mode('play'); } }
  function end() { if (!playing) return; playing = false; W.playing = false; down = false; keys = {}; hi.classList.remove('play'); rest.hidden = true; W.mode('ring'); dispatchEvent(new Event('scroll')); }
  const at = e => { const b = hi.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; }, ui = e => e.target.closest('a,button');
  hi.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || (down && playing)) begin(...at(e)); });
  hi.addEventListener('pointerdown', e => { if (ui(e)) return; down = true; if (e.pointerType === 'mouse' || playing) begin(...at(e)); });
  addEventListener('pointerup', () => down = false); addEventListener('pointercancel', () => down = false);
  hi.addEventListener('click', e => { if (!ui(e)) begin(...at(e)); });
  rest.addEventListener('click', e => { e.stopPropagation(); end(); });
  const K = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1]}, busy = () => ['#sheet', '#lb', '#pv'].some(s => !$(s).hidden);
  addEventListener('keydown', e => { if (!seen || busy()) return; if (e.key === 'Escape') return end(); if (!K[e.key] || (!playing && K[e.key][1])) return; e.preventDefault(); if (!playing) { const m = head(); begin(m[0], m[1]); } keys[e.key] = 1; idle = 0; });
  addEventListener('keyup', e => { delete keys[e.key]; });
  function bite(s) { eaten++; pling(); W.grow2(Math.min(1.55, 1 + eaten * .035)); info.textContent = eaten === 1 ? '1 jade stone eaten' : `${eaten} jade stones eaten`; info.classList.remove('hop'); void info.offsetWidth; info.classList.add('hop');
    for (let i = 0; i < 26; i++) { const a = R(0, 6.283), v = R(40, 230); bits.push({x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: 0, l: R(.5, 1.1), r: R(1.5, 4.5), c: Math.random() < .25 ? '#ffe2a0' : Math.random() < .5 ? '#a8ffd6' : '#43d596'}); } bits.push({ring: 1, x: s.x, y: s.y, t: 0, l: .7}); }
  function loop(now) {
    if (!seen) return; requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; if (busy()) return;
    const m = head(), ks = Object.keys(keys); if (ks.length) { let dx = 0, dy = 0; ks.forEach(k => { dx += K[k][0]; dy += K[k][1]; }); tgt = [Math.max(20, Math.min(w - 20, m[0] + dx * 190)), Math.max(20, Math.min(h - 20, m[1] + dy * 190))]; idle = 0; }
    if (playing) { idle += dt; aim(); if (idle > (TOUCH ? 3.5 : 6) && !down) end(); }
    x.setTransform(q, 0, 0, q, 0, 0); x.clearRect(0, 0, w, h);
    for (let i = stones.length - 1; i >= 0; i--) { const s = stones[i]; s.b += dt; if (s.b < 0) continue; const e = Math.min(1, s.b / .7), z = 1 - (1 - e) ** 3 * (1 + 1.4 * e), near = Math.hypot(m[0] - s.x, m[1] - s.y); s.a += s.v * dt;
      if (playing && near < 150 && near > 1) { s.x += (m[0] - s.x) / near * dt * 40; s.y += (m[1] - s.y) / near * dt * 40; }
      if (near < s.r + m[2] * .9 && s.b > .3) { stones.splice(i, 1); if (playing) bite(s); else bits.push({ring: 1, x: s.x, y: s.y, t: 0, l: .7}); spawn(R(.6, 1.4)); continue; }
      const S = s.r * 3.2 * z; x.save(); x.translate(s.x, s.y + Math.sin(now / 900 + s.p) * 5); x.rotate(s.a * .35 + Math.sin(now / 1500 + s.p) * .15); x.drawImage(s.g, -S / 2, -S / 2, S, S); x.restore(); }
    x.globalCompositeOperation = 'lighter'; for (let i = bits.length - 1; i >= 0; i--) { const b = bits[i]; b.t += dt; const u = b.t / b.l; if (u >= 1) { bits.splice(i, 1); continue; } x.globalAlpha = 1 - u; if (b.ring) { x.strokeStyle = '#8fffcf'; x.lineWidth = 2.5 * (1 - u); x.beginPath(); x.arc(b.x, b.y, 14 + 62 * (1 - (1 - u) ** 2), 0, 7); x.stroke(); } else { b.x += b.vx * dt; b.y += b.vy * dt; b.vx *= .96; b.vy = b.vy * .96 + 26 * dt; x.fillStyle = b.c; x.beginPath(); x.arc(b.x, b.y, b.r * (1 - u * .6), 0, 7); x.fill(); } } x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }
  new IntersectionObserver(e => { const s = e[0].intersectionRatio > .45; if (s === seen) return; seen = s; if (s) { size(); if (!stones.length) for (let i = 0; i < NS(); i++) spawn(.5 + i * .16); last = performance.now(); requestAnimationFrame(loop); } else { end(); W.grow2(1); eaten = 0; step = 0; info.textContent = HINT; } }, {threshold: [0, .3, .45, .6, .8]}).observe(hi);
  addEventListener('resize', () => { if (!w) return; const a = w, b = h; size(); stones.forEach(s => { s.x *= w / a; s.y *= h / b; }); });
  window.Feast = {get n() { return eaten; }, get stones() { return stones; }, get playing() { return playing; }, begin};
}
}
