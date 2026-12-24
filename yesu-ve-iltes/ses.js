// Bütün sesler anlık üretilir, ses dosyası yok.
const Ses = (() => {
  let A, ana, muz, gur, sus = false, sonraki = 0, vurus = 0, tur = 0, calsin = false, ruz;
  try { sus = localStorage.getItem('ikili-sus') == '1'; } catch (e) {}
  const N = [146.8, 164.8, 185, 220, 246.9, 293.7, 329.6, 370, 440, 493.9, 587.3, 659.3];
  // her bölümün kısa ezgisi: N içindeki sıra, -1 sus
  const EZGI = [[5, -1, 7, 8, -1, 7, 5, -1, 3, -1, 5, 6, -1, 5, 3, -1], [3, 5, -1, 6, 5, -1, 8, -1, 6, 5, -1, 3, 4, -1, 5, -1], [5, 8, 5, 9, -1, 8, 6, 5, 3, 6, 3, 8, -1, 6, 5, 4]], BAS = [[0, 0, 3, 1], [0, 4, 1, 3], [0, 0, 4, 3]];
  function init() {
    if (A) { if (A.state != 'running') A.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    A = new C(); ana = A.createGain(); ana.gain.value = sus ? 0 : .75; const k = A.createDynamicsCompressor(); ana.connect(k).connect(A.destination);
    muz = A.createGain(); muz.gain.value = .5; muz.connect(ana);
    gur = A.createBuffer(1, A.sampleRate * 2, A.sampleRate); const d = gur.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const s = A.createBufferSource(), f = A.createBiquadFilter(); ruz = A.createGain(); ruz.gain.value = 0; s.buffer = gur; s.loop = true; f.type = 'bandpass'; f.frequency.value = 520; f.Q.value = .8; s.connect(f).connect(ruz).connect(ana); s.start();
  }
  function nota(f, v, sure = .5, tip = 'triangle', ne = 0, hedef, f2) {
    if (!A) return; const t = A.currentTime + ne, o = A.createOscillator(), g = A.createGain();
    o.type = tip; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + sure);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0005, t + sure); o.connect(g).connect(hedef || ana); o.start(t); o.stop(t + sure + .05);
  }
  function hisir(v, sure, f = 3000, ne = 0, hedef) {
    if (!A) return; const t = A.currentTime + ne, s = A.createBufferSource(), b = A.createBiquadFilter(), g = A.createGain();
    s.buffer = gur; b.type = 'bandpass'; b.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + sure); s.connect(b).connect(g).connect(hedef || ana); s.start(t, Math.random()); s.stop(t + sure + .05);
  }
  const efekt = {
    zip: k => nota(k == 'f' ? 330 : 260, .13, .16, 'sine', 0, 0, k == 'f' ? 620 : 500), in: () => hisir(.08, .07, 500),
    yaprak: () => [8, 10, 11].forEach((n, i) => nota(N[n] * 1.5, .14, .4, 'triangle', i * .06)), dugme: () => { nota(220, .16, .09, 'square'); nota(330, .1, .14, 'triangle', .05); },
    saksi: () => [3, 5, 7, 8].forEach((n, i) => nota(N[n], .15, .5, 'triangle', i * .08)), kandil: () => { hisir(.3, .5, 900); nota(440, .12, .7); },
    saat: () => [0, .16, .4].forEach((t, i) => nota(i == 2 ? 880 : 660, .13, i == 2 ? 1 : .12, 'sine', t)), dustu: () => { nota(300, .22, .5, 'triangle', 0, 0, 90); hisir(.2, .35, 700); },
    uyari: () => nota(73, .3, 1.5, 'triangle', 0, 0, 110), kazandi: () => [5, 7, 8, 10, 11].forEach((n, i) => nota(N[n], .2, 1, 'triangle', i * .11)), sec: () => nota(440, .1, .16)
  };
  function tik(esinti) { // müzik her karede biraz ileriye yazılır
    if (!A) return; ruz.gain.setTargetAtTime(esinti, A.currentTime, .2); if (!calsin) { sonraki = 0; return; }
    if (sonraki < A.currentTime) sonraki = A.currentTime + .05; const d = 60 / (tur == 2 ? 126 : 112) / 2;
    while (sonraki < A.currentTime + .15) {
      const ne = sonraki - A.currentTime, i = vurus % 16, n = EZGI[tur][i], b = N[BAS[tur][(vurus >> 4) % 4]];
      if (n >= 0 && (vurus >> 6) % 4 != 3) nota(N[n] * (vurus & 32 ? 2 : 1), .13, .45, 'triangle', ne, muz);
      if (i % 4 == 0) nota(b / 2, .3, .32, 'triangle', ne, muz); if (i % 4 == 2) nota(b, .1, .2, 'triangle', ne, muz); if (i % 2) hisir(.035, .05, 6500, ne, muz); if (i % 8 == 4) hisir(.09, .1, 1800, ne, muz);
      vurus++; sonraki += d;
    }
  }
  return { init, tik, cal: e => efekt[e[0]] && efekt[e[0]](e[1]), muzik(a, t = 0) { calsin = a; tur = t; }, uyu(a) { if (A) a ? A.suspend() : A.resume(); },
    degis() { sus = !sus; if (A) ana.gain.setTargetAtTime(sus ? 0 : .75, A.currentTime, .05); try { localStorage.setItem('ikili-sus', sus ? 1 : 0); } catch (e) {} return sus; }, get sus() { return sus; } };
})();
