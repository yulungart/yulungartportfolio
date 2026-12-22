/* The living background: one cloud of light that becomes a name, a jade stone, a plant and a dragon.
   No libraries. Exposes window.World = {shape, mode, place, dim, tint, intro, nameFrom} */
(() => {
'use strict';
const cv = document.getElementById('world');
const RM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const gl = cv && cv.getContext('webgl2', {antialias: false, alpha: false, powerPreference: 'high-performance'});
const noop = () => {};
if (!gl) { window.World = {off: true, shape: noop, mode: noop, place: noop, dim: noop, tint: noop, intro: f => f(), kick: noop}; return; }

/* ---------- small maths ---------- */
let seed = 7; const R = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const G = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(6.28318 * R());
const mix = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const small = Math.min(innerWidth, innerHeight) < 620 || innerWidth < 760;
const N = small ? 26000 : 62000;

/* ---------- shapes ---------- */
const smin = (a, b, k) => { const h = clamp(.5 + .5 * (b - a) / k); return b * (1 - h) + a * h - k * h * (1 - h); };
const ell = (x, y, z, c, r) => { const a = x - c[0], b = y - c[1], d = z - c[2], k0 = Math.hypot(a / r[0], b / r[1], d / r[2]), k1 = Math.hypot(a / r[0] ** 2, b / r[1] ** 2, d / r[2] ** 2); return k0 * (k0 - 1) / Math.max(k1, 1e-5); };
const cap = (x, y, z, a, b, ra, rb) => { const u = b[0] - a[0], v = b[1] - a[1], w = b[2] - a[2], p = x - a[0], q = y - a[1], r = z - a[2], h = clamp((p * u + q * v + r * w) / (u * u + v * v + w * w)); return Math.hypot(p - u * h, q - v * h, r - w * h) - mix(ra, rb, h); };
function headSDF(x, y, z) {               // forward is +z, up is +y
  const m = Math.abs(x);
  let d = ell(x, y, z, [0, .08, -.12], [.27, .24, .36]);
  d = smin(d, cap(x, y * 1.12, z, [0, .07, .08], [0, .03, .62], .19, .125), .12);
  d = smin(d, ell(x, y, z, [0, .07, .68], [.155, .10, .11]), .06);
  d = smin(d, ell(m, y, z, [.085, .145, .70], [.05, .045, .06]), .03);
  d = smin(d, cap(m, y, z, [.10, .235, .24], [.25, .30, -.10], .05, .065), .06);
  d = smin(d, ell(m, y, z, [.23, -.02, -.14], [.10, .14, .18]), .08);
  d = smin(d, ell(m, y, z, [.185, .165, .13], [.06, .058, .07]), .012);
  d = smin(d, cap(x, y, z, [0, -.19, -.12], [0, -.285, .50], .125, .075), .05);
  d = Math.min(d, cap(m, y, z, [.095, -.04, .60], [.10, -.19, .625], .028, .004));
  d = Math.min(d, cap(m, y, z, [.07, -.24, .47], [.075, -.12, .49], .022, .004));
  d = smin(d, cap(m, y, z, [.13, .27, -.18], [.23, .50, -.40], .062, .046), .05);
  d = smin(d, cap(m, y, z, [.23, .50, -.40], [.24, .66, -.78], .046, .030), .02);
  d = smin(d, cap(m, y, z, [.24, .66, -.78], [.34, .92, -1.0], .030, .006), .02);
  d = smin(d, cap(m, y, z, [.23, .52, -.44], [.38, .70, -.44], .030, .006), .02);
  d = smin(d, cap(m, y, z, [.27, .14, -.22], [.50, .22, -.48], .065, .008), .05);
  return d;
}
// dragon particle: along-spine u, local offset, normal, shade, sway, kind (0 jade 1 belly 2 mane 3 gold 4 eye)
const dA = new Float32Array(N * 4), dN = new Float32Array(N * 4), dK = new Float32Array(N * 2);
const sP = new Float32Array(N * 4), sN = new Float32Array(N * 3), pP = new Float32Array(N * 4), pN = new Float32Array(N * 4);
const nP = new Float32Array(N * 2), rn = new Float32Array(N * 4);
const order = Uint32Array.from({length: N}, (_, i) => i); for (let i = N - 1; i > 0; i--) { const j = R() * (i + 1) | 0; [order[i], order[j]] = [order[j], order[i]]; }
let w = 0;
const putD = (u, x, y, z, nx, ny, nz, sh, sway, kind) => { if (w >= N) return; const i = order[w++]; dA.set([u, x, y, z], i * 4); dN.set([nx, ny, nz, sh], i * 4); dK.set([sway, kind], i * 2); };
const LEN = 12.5;                           // body length in head units
const rad = u => (.150 + .085 * ss(0, .22, u)) * (1 - .93 * Math.pow(ss(.30, 1.02, u), .85));
function buildDragon() {
  const nHead = N * .23 | 0; let c = 0, guard = 0;
  while (c < nHead && guard++ < 4e6) {
    let x = R() * 1.1 - .55, y = R() * 1.42 - .42, z = R() * 1.9 - 1.08; let d = headSDF(x, y, z); if (Math.abs(d) > .035) continue;
    let nx, ny, nz; const e = .004;
    for (let k = 0; k < 3; k++) { nx = headSDF(x + e, y, z) - headSDF(x - e, y, z); ny = headSDF(x, y + e, z) - headSDF(x, y - e, z); nz = headSDF(x, y, z + e) - headSDF(x, y, z - e); const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l; x -= nx * d; y -= ny * d; z -= nz * d; d = headSDF(x, y, z); }
    if (Math.abs(d) > .006) continue;
    const m = Math.abs(x), eye = Math.hypot(m - .20, (y - .168) * 1.1, z - .145) < .062, horn = y > .34 && z < -.16, tooth = y < -.055 && y > -.2 && z > .44 && m > .055 && m < .115;
    putD(0, x, y, z, nx, ny, nz, eye ? 3.2 : horn ? 1.0 : tooth ? 1.9 : 1.05, 0, eye ? 4 : horn || tooth ? 3 : y < -.2 ? 1 : 0); c++;
  }
  // mane, beard and whiskers: soft strands that lag behind
  const strand = (n, x0, y0, z0, dx, dy, dz, len, curl, r0, kind, sh, sw = 1) => { const ph = R() * 6.28; for (let k = 0; k < n; k++) { const t = Math.pow(R(), .85), q = (1 - t) * r0; putD(0, x0 + dx * len * t + Math.sin(ph + t * curl) * .10 * t + G() * q, y0 + dy * len * t + Math.cos(ph + t * curl) * .10 * t + G() * q, z0 + dz * len * t + G() * q, 0, 0, 0, sh * (1.1 - t * .75), t * sw, kind); } };
  const nM = N * .085 / 46 | 0;
  for (let k = 0; k < 46; k++) { const a = k / 46 * Math.PI * 1.5 - Math.PI * .25, s = Math.cos(a), h = Math.sin(a); strand(nM, s * .25, .08 + h * .22, -.32 - R() * .25, s * .42, h * .40 + .10, -1, .55 + R() * .65, 4, .012, 2, .75); }
  for (const s of [-1, 1]) {
    for (let k = 0; k < N * .008; k++) { const t = R(); putD(0, s * (.13 + .62 * Math.sin(t * 2.1)), .02 + .26 * Math.sin(t * 4.2) - .30 * t, .66 + .28 * Math.sin(t * 3) - 1.5 * t * t, 0, 0, 0, 1.25 * (1.05 - t * .8), t * 1.6, 2); }
    for (let k = 0; k < 4; k++) strand(N * .0016 | 0, s * .05 * k, -.33, .42 - k * .1, s * .12, -.75, -.55, .36 + R() * .2, 3, .01, 2, .7);
  }
  // legs with four claws each
  const legs = [[.20, 1], [.235, -1], [.56, 1], [.60, -1]], nL = N * .10 / 4 | 0;
  for (const [u, s] of legs) {
    const k = u > .4 ? .86 : 1, j = [[.13, -.08, 0], [.36, -.26, -.24], [.40, -.56, .02], [.42, -.66, .14]].map(p => [p[0] * s * k, p[1] * k, p[2] * k]);
    const seg = [[j[0], j[1], .11, .075, .34], [j[1], j[2], .072, .045, .26], [j[2], j[3], .05, .055, .12]];
    for (const q of [-.13, -.04, .05, .14]) seg.push([j[3], [j[3][0] + q * k, j[3][1] - .06 * k, j[3][2] + (.20 - Math.abs(q) * .5) * k], .026, .003, .07]);
    for (const [a, b, ra, rb, f] of seg) for (let i = 0; i < nL * f; i++) { const t = R(), th = R() * 6.283, d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d); const ax = d.map(v => v / l); let p = Math.abs(ax[1]) < .9 ? [ax[2], 0, -ax[0]] : [0, -ax[2], ax[1]]; const pl = Math.hypot(...p); p = p.map(v => v / pl); const q = [ax[1] * p[2] - ax[2] * p[1], ax[2] * p[0] - ax[0] * p[2], ax[0] * p[1] - ax[1] * p[0]], n = p.map((v, i) => v * Math.cos(th) + q[i] * Math.sin(th)), r = mix(ra, rb, t) * k; putD(u, a[0] + d[0] * t + n[0] * r, a[1] + d[1] * t + n[1] * r, a[2] + d[2] * t + n[2] * r, n[0], n[1], n[2], f === .07 ? 1.8 : .95, 0, f === .07 ? 3 : 0); }
  }
  // dorsal fin
  const nF = N * .095 | 0; for (let k = 0; k < nF; k++) { const u = .02 + .93 * R(), F = 74, f = u * F, i = Math.floor(f), t = f - i, h = (1 - t) * (.17 + .10 * Math.sin(i * 1.7) ** 2) * Math.min(1, .35 + rad(u) * 4), y = R(); putD((i + t + y * h * 1.2) / F, G() * .006, rad(u) * .94 + y * h, 0, 0, 0, 0, (.45 + .9 * y) * .62, .12 * y, 2); }
  // tail flame
  for (let k = 0; k < N * .035; k++) { const a = R() * 6.283, t = R(), sp = .22 * Math.sin(t * 2.6) * (.3 + R()); putD(.985, Math.cos(a) * sp * .35, Math.sin(a) * sp, -t * 1.0, 0, 0, 0, .75 * (1.05 - t), t * 1.1, 2); }
  // scaled body takes the rest
  while (w < N) {
    const u = R(); if (R() > (rad(u) + .03) / .27) continue; const th = R() * 6.283, r = rad(u), nx = Math.sin(th), ny = Math.cos(th), belly = ny < -.55;
    let sh; if (belly) { const p = (u * 150) % 1; sh = .55 + 1.1 * Math.exp(-(((p - .1) / .10) ** 2)); }
    else { const M = 92, K = 9; const b = u * M, row = Math.floor(b), a = th / 6.283 * K * 2 + (row & 1) * .5, fa = (a % 1) - .5, fb = b - row; const d = Math.hypot(fa * 1.05, fb * .9 - .05); sh = .34 + 1.5 * Math.exp(-(((d - .52) / .10) ** 2)) + .25 * fb; }
    putD(u, nx * r, ny * r * 1.06, 0, nx, ny, 0, sh, 0, belly ? 1 : 0);
  }
}
function buildStone() {
  const M = 24, pn = [], pd = []; for (let i = 0; i < M; i++) { const ph = Math.acos(1 - 2 * (i + .5) / M), th = Math.PI * (1 + Math.sqrt(5)) * i; const v = [Math.cos(th) * Math.sin(ph) + G() * .2, Math.cos(ph) + G() * .2, Math.sin(th) * Math.sin(ph) + G() * .2], l = Math.hypot(...v); pn.push(v.map(q => q / l)); pd.push(.60 + R() * .15); }
  for (let i = 0; i < N; i++) {
    let d = [G(), G(), G()]; const l = Math.hypot(...d); d = d.map(v => v / l); let b = 9, k = 0;
    for (let j = 0; j < M; j++) { const q = d[0] * pn[j][0] + d[1] * pn[j][1] + d[2] * pn[j][2]; if (q > .001 && pd[j] / q < b) { b = pd[j] / q; k = j; } }
    let gap = 9; for (let j = 0; j < M; j++) if (j !== k) gap = Math.min(gap, pd[j] - b * (d[0] * pn[j][0] + d[1] * pn[j][1] + d[2] * pn[j][2]));
    const inside = R() < .10, f = inside ? Math.cbrt(R()) * .8 : 1, p = d.map(v => v * b * f);
    const vein = Math.sin(p[0] * 7 + 2.6 * Math.sin(p[1] * 5 + p[2] * 3)) * .5 + .5;
    sP.set([p[0], p[1] * 1.08, p[2], inside ? .5 : .62 + 2.3 * Math.exp(-((gap / .014) ** 2)) + .75 * vein ** 5], i * 4); sN.set(inside ? [0, 0, 0] : pn[k], i * 3);
  }
}
function buildPlant() {
  let c = 0; const put = (x, y, z, g, nx, ny, nz, s) => { if (c >= N) return; const i = c++; pP.set([x, y, z, g], i * 4); pN.set([nx, ny, nz, s], i * 4); };
  const stem = t => [.17 * Math.sin(t * 5.2) * (1 - t * .3), -.95 + 1.72 * t, .17 * Math.cos(t * 5.2) * (1 - t * .3)];
  const L = 30, nl = N * .74 / L | 0;
  for (let i = 0; i < L; i++) {
    const t = .10 + .90 * i / (L - 1), b = stem(t), a = i * 2.39996, sz = (.30 + .30 * Math.sin(Math.PI * Math.min(1, t * .85 + .12))) * (i > L - 4 ? .72 : 1), up = i > L - 4 ? 1.7 : .55 + .35 * t;
    const D = [Math.cos(a), up, Math.sin(a)], l = Math.hypot(...D); D.forEach((v, k) => D[k] = v / l); const S = [-Math.sin(a), 0, Math.cos(a)], U = [S[1] * D[2] - S[2] * D[1], S[2] * D[0] - S[0] * D[2], S[0] * D[1] - S[1] * D[0]]; const sg = U[1] < 0 ? -1 : 1;
    for (let k = 0; k < nl; k++) { const v = Math.pow(R(), .8), wd = .21 * Math.sin(Math.PI * Math.pow(v, .78)) * (1 - .25 * v); let q = R() * 2 - 1; const rib = R() < .10, edge = R() < .12; if (rib) q = G() * .03; if (edge) q = Math.sign(q) * (1 - Math.abs(G()) * .02);
      const bend = -.28 * v * v * (1 - up * .3), cup = .30 * q * q * wd, o = sg * (cup + bend), sv = Math.abs(Math.sin((v * 9 + Math.abs(q) * 1.6) * Math.PI)) > .955;
      const P = [0, 1, 2].map(j => b[j] + (D[j] * v + S[j] * q * wd + U[j] * o) * sz), n = [0, 1, 2].map(j => sg * U[j] - S[j] * q * .5 + D[j] * .35 * v), nl2 = Math.hypot(...n);
      put(P[0], P[1], P[2], t * .72 + v * .26, n[0] / nl2, n[1] / nl2, n[2] / nl2, rib ? 2.1 : edge ? 1.9 : sv ? 1.35 : .62); }
  }
  const T = 9, nt = N * .13 / T | 0; for (let i = 0; i < T; i++) { const t = .18 + i * .085, b = stem(t), a = i * 1.9 + .8, s = i & 1 ? 1 : -1; for (let k = 0; k < nt; k++) { const v = R(), th = v * v * 9.5, r = .11 * (1 - v) + .012, o = .34 * Math.min(1, v * 2.2); const px = o + (v > .35 ? Math.sin(th) * r : 0), py = .20 * Math.sin(v * 2.6) + (v > .35 ? Math.cos(th) * r : 0); put(b[0] + Math.cos(a) * px + G() * .003, b[1] + py + G() * .003, b[2] + Math.sin(a) * px * s + G() * .003, t * .72 + .1 + v * .2, 0, 0, 0, 1.15); } }
  while (c < N) { const t = R(), b = stem(t), a = R() * 6.283, r = .024 * (1.15 - t); put(b[0] + Math.cos(a) * r, b[1], b[2] + Math.sin(a) * r, t * .72, Math.cos(a), 0, Math.sin(a), 1); }
}
buildDragon(); buildStone(); buildPlant();
for (let i = 0; i < N; i++) rn.set([R(), R(), R(), R()], i * 4);

/* ---------- gl ---------- */
const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, '#version 300 es\nprecision highp float;\n' + s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
const prog = (v, f) => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, v)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); 'dA dN dK sP sN pP pN nP rn'.split(' ').forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); } return {p, u}; };
const PT = prog(`
in vec4 dA; in vec4 dN; in vec2 dK; in vec4 sP; in vec3 sN; in vec4 pP; in vec4 pN; in vec2 nP; in vec4 rn;
uniform sampler2D spine; uniform float T,asp,px,M,dim,DS,grow; uniform int A,B; uniform vec4 pA,pB; uniform vec3 mouse; uniform vec2 res;
out vec3 col;
const float CAM=3.4;
void frame(float u,out vec3 P,out vec3 F,out vec3 U){float f=clamp(u,0.,1.)*95.;int i=int(f);int j=min(i+1,95);float k=fract(f);P=mix(texelFetch(spine,ivec2(i,0),0).xyz,texelFetch(spine,ivec2(j,0),0).xyz,k);F=normalize(mix(texelFetch(spine,ivec2(i,1),0).xyz,texelFetch(spine,ivec2(j,1),0).xyz,k));U=normalize(mix(texelFetch(spine,ivec2(i,2),0).xyz,texelFetch(spine,ivec2(j,2),0).xyz,k));}
float lit(vec3 n,float s){if(dot(n,n)<.01)return s*.55;float d=max(dot(n,normalize(vec3(-.45,.75,.55))),0.);float r=1.-abs(n.z);return s*(.09+1.05*d*sqrt(d)+.42*r*r*r)*smoothstep(-.08,.16,n.z);}
mat3 ry(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);} mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
void shape(int id,vec4 pl,out vec3 p,out float b,out vec3 c){
  if(id==1){p=vec3(nP,0.);p.xy+=.004*sin(T*2.+rn.xy*40.);b=(.62+.7*rn.z)*${small ? '.13' : '.26'};c=mix(vec3(.62,1.,.86),vec3(1.,.93,.74),step(.8,rn.y));}
  else if(id==2){vec3 P,F,U;frame(dA.x,P,F,U);vec3 Rr=cross(U,F);vec3 o=dA.yzw;float sw=dK.x;
    float leg=step(.1,dA.x)*step(dA.x,.65)*step(o.y,-.09)*step(dK.y,3.5)*step(.3,abs(o.x)+abs(o.z));float st=sin(T*2.1+dA.x*17.+sign(o.x)*1.4);o.z+=leg*st*.13;
    o.x+=sw*(.16*sin(T*2.3-sw*3.2+rn.x*1.2));o.y+=sw*(.13*sin(T*1.8-sw*3.8+rn.y*1.4));
    p=P+(Rr*o.x+U*o.y+F*o.z)*DS;vec3 n=Rr*dN.x+U*dN.y+F*dN.z;b=lit(n,dN.w);float k=dK.y;b*=dA.x<.001?(k>1.5&&k<2.5?.30:k>2.5?.55:.40):(k>1.5&&k<2.5?.50:.72);
    c=k<.5?mix(vec3(.04,.78,.42),vec3(.10,.80,.78),smoothstep(.25,1.,dA.x)):k<1.5?vec3(.62,1.,.62):k<2.5?mix(vec3(.12,.80,.86),vec3(.50,.58,1.),rn.x*.8):k<3.5?vec3(1.,.80,.46):vec3(1.,.84,.40);
    if(k>3.5)b=max(b,dN.w*.45*smoothstep(-.2,.2,n.z));}
  else if(id==3){mat3 m=rx(.22)*ry(T*.22+pl.w);p=m*sP.xyz*pl.z;vec3 n=m*sN;b=lit(n,sP.w)*1.0;c=mix(vec3(.03,.74,.40),vec3(.36,1.,.70),rn.x*.8);p+=vec3(pl.xy,0.);}
  else if(id==4){mat3 m=rx(.10)*ry(T*.13+pl.w);float g=pP.w;float o=smoothstep(g-.10,g+.02,grow*1.12);vec3 q=pP.xyz;q.x+=.035*sin(T*.9+q.y*2.2)*(q.y+1.);p=m*q*pl.z;vec3 n=m*pN.xyz;float bk=n.z<0.?-1.:1.;b=lit(n*bk,pN.w)*(bk<0.?.22:.50)*o;p.y-=(1.-o)*.25;c=mix(vec3(.12,.80,.26),vec3(.50,1.,.34),rn.x);if(pN.w>1.2)c=mix(c,vec3(.80,1.,.86),.6);p+=vec3(pl.xy,0.);}
  else if(id==5){p=vec3((rn.xy-.5)*.03,0.)*(.4+rn.z);b=.05;c=vec3(.7,1.,.85);}
  else{p=vec3((rn.xy*2.-1.)*vec2(asp*1.2,1.2),rn.z*2.4-1.4);p.y=mod(p.y+T*.02*(.4+rn.w)+1.2,2.4)-1.2;b=.05;c=mix(vec3(.36,.9,.8),vec3(1.,.8,.5),step(.7,rn.w));}
}
void main(){
  vec3 p,q,c,d;float b,e;
  if(rn.w<.05){shape(0,pA,p,b,c);b=.10+.35*rn.x*(.5+.5*sin(T*(.5+rn.y)+rn.z*30.));b/=max(dim,.3);}
  else{shape(A,pA,p,b,c);
  if(M>0.){float t=clamp(M*1.55-rn.x*.55,0.,1.);t=t*t*t*(t*(t*6.-15.)+10.);if(t>0.){shape(B,pB,q,e,d);float s=4.*t*(1.-t);vec3 a=mix(p,q,t);p=a;p+=s*.26*vec3(sin(a.y*5.+T+2.*sin(a.x*3.)),sin(a.x*4.6-T*.8+1.6*sin(a.y*4.)),sin(a.x*3.+a.y*4.))+s*.10*(rn.yzx-.5);b=mix(b,e,t)+s*.10;c=mix(c,d,t);}}}
  vec2 m=p.xy-mouse.xy;float md=length(m);p.xy+=normalize(m+1e-5)*mouse.z*.10*exp(-md*md*28.);
  float w=CAM-p.z;vec2 s=p.xy*CAM/w;gl_Position=vec4(s.x/asp,s.y,0.,1.);if(w<.4||b<.004)gl_Position=vec4(9.);
  float dz=abs(p.z)*.9;gl_PointSize=px*(1.15+.9*rn.y)*(CAM/w)*(1.+dz*.9);
  b*=(.55+.9*rn.z)/(1.+dz*1.6);if(rn.y>.985)b*=2.6;col=c*b*dim;
}`, `in vec3 col;out vec4 o;void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);if(r>1.)discard;o=vec4(col*(1.-r)*(1.-r)*1.6,1.);}`);
const QV = `out vec2 v;void main(){v=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(v*2.-1.,0.,1.);}`;
const BL = prog(QV, `in vec2 v;uniform sampler2D t;uniform vec2 d;out vec4 o;void main(){vec3 c=texture(t,v).rgb*.227;c+=(texture(t,v+d*1.385).rgb+texture(t,v-d*1.385).rgb)*.316;c+=(texture(t,v+d*3.23).rgb+texture(t,v-d*3.23).rgb)*.0703;o=vec4(c,1.);}`);
const FN = prog(QV, `in vec2 v;uniform sampler2D t,b1,b2;uniform vec3 c0,c1,c2;uniform float T,asp;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 p=(v*2.-1.)*vec2(asp,1.);float a=exp(-dot(p-vec2(-asp*.75+.2*sin(T*.07),.55),p-vec2(-asp*.75+.2*sin(T*.07),.55))*.55),b=exp(-dot(p-vec2(asp*.8,-.6+.2*cos(T*.09)),p-vec2(asp*.8,-.6+.2*cos(T*.09)))*.6);
vec3 g=c0+c1*a+c2*b;vec3 l=texture(t,v).rgb+texture(b1,v).rgb*.42+texture(b2,v).rgb*.50;l=1.-exp(-l*1.35);vec3 c=g+l*(1.-g);c+=(h(v*917.+fract(T))-.5)*.022;o=vec4(c,1.);}`);

const vao = gl.createVertexArray(); gl.bindVertexArray(vao); const bufs = [];
[[dA, 4], [dN, 4], [dK, 2], [sP, 4], [sN, 3], [pP, 4], [pN, 4], [nP, 2], [rn, 4]].forEach(([a, n], i) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, a, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, 0, 0); bufs[i] = b; });
const empty = gl.createVertexArray();
const spT = gl.createTexture(), SPN = 96, spD = new Float32Array(SPN * 3 * 4); gl.bindTexture(gl.TEXTURE_2D, spT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
const HF = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
const fbo = (w, h) => { const t = gl.createTexture(), f = gl.createFramebuffer(); gl.bindTexture(gl.TEXTURE_2D, t); HF ? gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null) : gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f, w, h}; };
let S = {}, W = 1, H = 1, asp = 1, vh = innerHeight, q = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.35);
function size() { const h = cv.clientHeight, wd = cv.clientWidth; const nw = Math.round(wd * q), nh = Math.round(h * q); vh = h; asp = wd / h; if (nw === W && nh === H) return; W = nw; H = nh; cv.width = W; cv.height = H; for (const k in S) { gl.deleteTexture(S[k].t); gl.deleteFramebuffer(S[k].f); } const a = W >> 2, b = H >> 2; S = {m: fbo(W, H), a: fbo(a, b), b: fbo(a, b), c: fbo(a >> 1, b >> 1), d: fbo(a >> 1, b >> 1)}; }

/* ---------- the dragon's flight ---------- */
let pt = [0, 0, 0], big = 1, bigT = 1, DS = .16, mode = 'orbit', head = [-2.4, .5, -.2], dir = [1, -.1, 0], hist = [], phase = 0, up = [0, 1, 0], ringC = [0, 0], ringR = .5, speed = .4;
const C = {   // closed curves the head follows
  orbit: s => { const w = Math.min(asp * .86, 1.75), n = asp < .9; return [w * Math.cos(s), (n ? .30 : .10) + (n ? .52 : .58) * Math.sin(2 * s + .5), .55 * Math.sin(s)]; },
  swim: s => [asp * .92 * Math.sin(s), .85 * Math.sin(s * 1.62 + 1), -.35 + .3 * Math.cos(s)],
  near: s => { const n = asp < .9; return [(n ? 0 : asp * .24) + Math.min(asp * .70, .98) * Math.cos(s), (n ? .28 : .04) + .60 * Math.sin(s) * (1 + .25 * Math.sin(s * 2)), .5 * Math.sin(s + .6)]; },
  play: () => pt,
  ring: s => [ringC[0] + ringR * Math.cos(-s), ringC[1] + ringR * .72 * Math.sin(-s), .16 * Math.sin(s)]
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = a => Math.hypot(a[0], a[1], a[2]) || 1e-6, nrm = a => { const l = len(a); return [a[0] / l, a[1] / l, a[2] / l]; }, crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const STEP = .016, mouse = [9, 9, 0], mt = [9, 9, 0]; let lastMove = -9;
function fly(dt, t) {
  const pl = mode === 'play', far = pl ? len(sub(pt, head)) : 1;
  const c = C[mode], look = mode === 'ring' ? .16 : .42; let n = 0; while (!pl && len(sub(c(phase), head)) < look && n++ < 60) phase += .02; if (!pl && n === 0 && len(sub(c(phase), head)) > 1.6) { let best = 9; for (let k = 0; k < 40; k++) { const s = phase + k * .157, d = len(sub(c(s), head)); if (d < best) { best = d; phase = s + .3; } } }
  let tg = c(phase); if (mode !== 'ring' && !pl && t - lastMove < 2.5 && mt[0] < 8) { const k = mode === 'swim' ? .25 : .5; tg = [mix(tg[0], mt[0], k), mix(tg[1], mt[1], k), tg[2]]; }
  let want = nrm(sub(tg, head)); const wob = pl ? .16 : mode === 'ring' ? .12 : .50, a = Math.sin(t * 2.0) * wob, ca = Math.cos(a), sa = Math.sin(a); want = [want[0] * ca - want[1] * sa, want[0] * sa + want[1] * ca, want[2]];
  const k = 1 - Math.exp(-dt * (pl ? 5.5 : mode === 'ring' ? 5 : 2.6)); dir = nrm([mix(dir[0], want[0], k), mix(dir[1], want[1], k), mix(dir[2], want[2], k)]);
  const v = pl ? .34 + .85 * ss(.05, .7, far) : speed * (mode === 'ring' ? (len(sub(c(phase), head)) > .34 ? 1.7 : .6) : mode === 'swim' ? .8 : 1) + (hist.length < 4 ? 2 : 0); head = [head[0] + dir[0] * v * dt, head[1] + dir[1] * v * dt, head[2] + dir[2] * v * dt];
  const need = Math.ceil(LEN * .34 * 1.2 / STEP) + 4;
  while (hist.length === 0 || len(sub(head, hist[0])) >= STEP) { if (!hist.length) { hist.unshift(head.slice()); break; } const d = nrm(sub(head, hist[0])); hist.unshift([hist[0][0] + d[0] * STEP, hist[0][1] + d[1] * STEP, hist[0][2] + d[2] * STEP]); }
  if (hist.length > need) hist.length = need;
}
function spine(t) {
  const off = len(sub(head, hist[0])), at = s => { let f = (s - off) / STEP; if (f <= 0) return head; const i = Math.floor(f); if (i >= hist.length - 1) { const e = hist[hist.length - 1]; return e; } const k = f - i, a = hist[i], b = hist[i + 1]; return [mix(a[0], b[0], k), mix(a[1], b[1], k), mix(a[2], b[2], k)]; };
  const L = LEN * DS * big, P = []; for (let i = 0; i < SPN; i++) P.push(at(i / (SPN - 1) * L));
  let U = up; for (let i = 0; i < SPN; i++) {
    const a = P[Math.max(0, i - 2)], b = P[Math.min(SPN - 1, i + 2)]; let F = sub(a, b); F = len(F) < 1e-5 ? dir : nrm(F); if (i === 0) F = nrm([F[0] * .5 + dir[0] * .5, F[1] * .5 + dir[1] * .5, F[2] * .5 + dir[2] * .5]);
    if (i === 0) { let wup = [-F[1] * .8, Math.abs(F[0]) * .8 + .35, .42]; if (F[0] < 0) wup = [F[1] * .8, -F[0] * .8 + .35, .42]; const k = .05; U = up = nrm([mix(up[0], wup[0], k), mix(up[1], wup[1], k), mix(up[2], wup[2], k)]); }
    else { const y = i / SPN, g = .05; U = [mix(U[0], 0, g), mix(U[1], .9, g), mix(U[2], .35, g)]; }
    const d = dot(U, F); U = nrm([U[0] - F[0] * d, U[1] - F[1] * d, U[2] - F[2] * d]);
    spD.set([...P[i], 0], i * 4); spD.set([...F, 0], (SPN + i) * 4); spD.set([...U, 0], (SPN * 2 + i) * 4);
  }
  gl.bindTexture(gl.TEXTURE_2D, spT); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, SPN, 3, 0, gl.RGBA, gl.FLOAT, spD);
}

/* ---------- state ---------- */
const ID = {dust: 0, name: 1, dragon: 2, stone: 3, plant: 4, spark: 5};
let A = RM ? 2 : 5, B = A, M = 0, next = null, mdur = 1.5, dim = 1, dimT = 1, grow = 0, growT = 1, place = {3: [0, 0, .8, 0], 4: [0, 0, .8, 0]}, placeT = {3: [0, 0, .8, 0], 4: [0, 0, .8, 0]};
const tint = {c: [[.012, .026, .072], [.01, .12, .13], [.02, .06, .17]], t: null}; tint.t = tint.c.map(a => a.slice());
const V4 = id => place[id] || [0, 0, 1, 0];
const World = window.World = {
  shape(n, dur = 1.5) { const id = ID[n]; if (M > 0) { if (id === B) { next = null; return; } next = [id, dur]; return; } if (id === A) return; if (id === 4) grow = 0; if (id === 2 && len(sub(head, [0, 0, 0])) > 3) head = [-1.6, .3, 0]; B = id; M = 1e-4; mdur = dur; if (RM) { A = B; M = 0; grow = 1; draw(); } },
  mode(m, c, r) { if (c) { ringC = c; ringR = r; } if (m !== mode) { mode = m; let b = 9; for (let k = 0; k < 42; k++) { const s = k * .15, d = len(sub(C[m](s), head)); if (d < b) { b = d; phase = s; } } } },
  ringAt(m, c, r) { ringC = c; ringR = r; },
  place(n, x, y, s, r) { placeT[ID[n]] = [x, y, s, r]; }, dim(v) { dimT = v; }, grow(v) { growT = v; }, tint(a) { tint.t = a; },
  view: () => ({asp, vh}), grow2(v) { bigT = v; }, playing: false,
  steer(px, py) { pt = [(px / cv.clientWidth * 2 - 1) * asp, 1 - py / cv.clientHeight * 2, 0]; },
  mouth() { const k = DS * .55, a = [head[0] + dir[0] * k, head[1] + dir[1] * k, head[2] + dir[2] * k], z = 3.4 / (3.4 - a[2]); return [(a[0] * z / asp + 1) / 2 * cv.clientWidth, (1 - a[1] * z) / 2 * cv.clientHeight, DS * .5 * z / 2 * cv.clientHeight]; }, now: () => clock, get state() { return {A, B, M, mode, head: head.slice(), fps}; }, kick() { speed = 1.1; },
  name(pts) { for (let i = 0; i < N; i++) { const k = (R() * (pts.length / 2) | 0) * 2; nP[i * 2] = (pts[k] + (R() - .5) * 1.1) / vh * 2 - asp; nP[i * 2 + 1] = 1 - (pts[k + 1] + (R() - .5) * 1.6) / vh * 2; } gl.bindBuffer(gl.ARRAY_BUFFER, bufs[7]); gl.bufferData(gl.ARRAY_BUFFER, nP, gl.STATIC_DRAW); },
  freeze(t) { frozen = t; }, step(dt) { tick(dt); draw(); }
};
let clock = 0, last = 0, fps = 60, slow = 0, frozen = false;
function tick(dt) {
  clock += dt; if (M > 0) { M += dt / mdur; if (M >= 1) { A = B; M = 0; if (next) { const n = next; next = null; const id = n[0]; if (id !== A) { if (id === 4) grow = 0; B = id; M = 1e-4; mdur = n[1]; } } } }
  const k = 1 - Math.exp(-dt * 3.2); dim += (dimT - dim) * k; grow += (growT - grow) * (1 - Math.exp(-dt * 1.3)); speed += (.42 - speed) * (1 - Math.exp(-dt * .9));
  for (const i of [3, 4]) for (let j = 0; j < 4; j++) place[i][j] += (placeT[i][j] - place[i][j]) * k; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) tint.c[i][j] += (tint.t[i][j] - tint.c[i][j]) * k * .6;
  for (let i = 0; i < 3; i++) mouse[i] += ((i === 2 && mode === 'play' ? 0 : mt[i]) - mouse[i]) * (1 - Math.exp(-dt * 9)); { const g = {orbit: .215, swim: .17, near: .27, ring: ringR * .36, play: .165}[mode] * (asp < .9 && mode !== 'ring' ? (mode === 'play' ? .74 : .66) : 1); DS += (g - DS) * (1 - Math.exp(-dt * 1.1)); } big += (bigT - big) * (1 - Math.exp(-dt * 2)); fly(dt, clock); spine(clock);
}
function pass(p, f, tex, d) { gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); gl.viewport(0, 0, f.w, f.h); gl.useProgram(p.p); gl.bindTexture(gl.TEXTURE_2D, tex.t); gl.uniform1i(p.u.t, 0); gl.uniform2f(p.u.d, d[0] / tex.w, d[1] / tex.h); gl.drawArrays(gl.TRIANGLES, 0, 3); }
function draw() {
  size(); gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(vao); gl.bindFramebuffer(gl.FRAMEBUFFER, S.m.f); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); const u = PT.u; gl.useProgram(PT.p); gl.bindTexture(gl.TEXTURE_2D, spT); gl.uniform1i(u.spine, 0);
  gl.uniform1f(u.T, clock); gl.uniform1f(u.asp, asp); gl.uniform1f(u.px, Math.max(1.5, H / 900 * (small ? 2.1 : 1.65))); gl.uniform1f(u.M, M); gl.uniform1f(u.dim, dim * (small ? 1.35 : 1)); gl.uniform1f(u.DS, DS); gl.uniform1f(u.grow, grow); gl.uniform1i(u.A, A); gl.uniform1i(u.B, B); gl.uniform4fv(u.pA, V4(A)); gl.uniform4fv(u.pB, V4(B)); gl.uniform3fv(u.mouse, mouse);
  gl.drawArrays(gl.POINTS, 0, N); gl.disable(gl.BLEND); gl.bindVertexArray(empty);
  pass(BL, S.a, S.m, [2, 0]); pass(BL, S.b, S.a, [0, 1]); pass(BL, S.a, S.b, [1, 0]); pass(BL, S.b, S.a, [0, 1]); pass(BL, S.c, S.b, [1.5, 0]); pass(BL, S.d, S.c, [0, 1.5]); pass(BL, S.c, S.d, [3, 0]); pass(BL, S.d, S.c, [0, 3]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.useProgram(FN.p); const f = FN.u; [[S.m, f.t], [S.b, f.b1], [S.d, f.b2]].forEach(([s, l], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, s.t); gl.uniform1i(l, i); }); gl.activeTexture(gl.TEXTURE0);
  gl.uniform3fv(f.c0, tint.c[0]); gl.uniform3fv(f.c1, tint.c[1]); gl.uniform3fv(f.c2, tint.c[2]); gl.uniform1f(f.T, clock); gl.uniform1f(f.asp, asp); gl.drawArrays(gl.TRIANGLES, 0, 3);
}
function loop(now) {
  requestAnimationFrame(loop); if (document.hidden || frozen || cv.dataset.pause) { last = now; return; } const raw = (now - last) / 1000 || .016; last = now; const dt = Math.min(raw, .05);
  fps += (1 / Math.max(raw, .004) - fps) * .04; if (fps < 40 && clock > 4 && q > .6) { if (++slow > 50) { q = Math.max(.6, q * .8); slow = 0; } } else slow = 0;
  tick(dt); draw();
}
if (matchMedia('(pointer:fine)').matches) { addEventListener('pointermove', e => { mt[0] = (e.clientX / innerWidth * 2 - 1) * asp; mt[1] = 1 - e.clientY / innerHeight * 2; mt[2] = 1; lastMove = clock; }, {passive: true}); document.addEventListener('mouseleave', () => { mt[2] = 0; }); }
addEventListener('pointerdown', e => { mouse[0] = mt[0] = (e.clientX / innerWidth * 2 - 1) * asp; mouse[1] = mt[1] = 1 - e.clientY / innerHeight * 2; mouse[2] = mode === 'play' ? 0 : 3; if (e.pointerType !== 'mouse') { mt[2] = 0; lastMove = clock; } }, {passive: true});
cv.addEventListener('webglcontextlost', e => { e.preventDefault(); frozen = true; });
size(); head = [-Math.min(asp * .86, 1.75), .2, 0]; for (let i = 0; i < 260; i++) tick(.03); clock = 0;
if (RM) { grow = growT = 1; tick(.001); draw(); addEventListener('resize', draw); World.redraw = () => { for (let i = 0; i < 40; i++) tick(.05); draw(); }; } else requestAnimationFrame(loop);
})();
