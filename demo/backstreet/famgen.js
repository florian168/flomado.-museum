/* Seven family generator (hatchback, coupe, pickup, wagon, off-roader) */
/* Procedural generator for an original late-1980s four-door saloon.
   Units: metres. Output frame (glTF convention): +Y up, front of the car faces +Z, car's right side is -X.
   Internally the car is modelled with +X forward, +Y up, +Z to the right. */
(function (root) {
'use strict';
const PI = Math.PI;
let LITE = 0;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sstep = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = a => Math.hypot(a[0], a[1], a[2]);
const norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const rotZ = a => p => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a), p[2]];

// ---------------------------------------------------------------- materials
const MATERIALS = [
  { name: 'paint', color: '#7c1119', metallic: 0, roughness: 0.3, clearcoat: 1 },
  { name: 'charcoal', color: '#37393d', metallic: 0, roughness: 0.62 },
  { name: 'trim', color: '#141516', metallic: 0, roughness: 0.45 },
  { name: 'under', color: '#0c0c0d', metallic: 0, roughness: 0.9 },
  { name: 'gap', color: '#050505', metallic: 0, roughness: 0.9 },
  { name: 'glass', color: '#121a1f', metallic: 0, roughness: 0.03, opacity: 0.34, doubleSided: true },
  { name: 'chrome', color: '#e2e6e9', metallic: 1, roughness: 0.07 },
  { name: 'rim', color: '#b9bdc1', metallic: 0.9, roughness: 0.27 },
  { name: 'rimdark', color: '#2b2c2e', metallic: 0.4, roughness: 0.55 },
  { name: 'tire', color: '#171717', metallic: 0, roughness: 0.85 },
  { name: 'lens', color: '#eaf0f4', metallic: 0, roughness: 0.02, opacity: 0.14 },
  { name: 'reflector', color: '#8d9398', metallic: 1, roughness: 0.32 },
  { name: 'lamp', color: '#e6e2d8', metallic: 0, roughness: 0.25, emissive: '#fff2d8', emissiveStrength: 0 },
  { name: 'amber', color: '#d8740c', metallic: 0, roughness: 0.12, opacity: 0.9, emissive: '#ff8a1e', emissiveStrength: 0.1 },
  { name: 'tailred', color: '#a30d13', metallic: 0, roughness: 0.12, opacity: 0.9, emissive: '#ff1d1d', emissiveStrength: 0.1 },
  { name: 'reverse', color: '#e4e4e0', metallic: 0, roughness: 0.1, opacity: 0.9 },
  { name: 'tailback', color: '#2c0606', metallic: 0, roughness: 0.5 },
  { name: 'plate', color: '#eeeee9', metallic: 0, roughness: 0.5 },
  { name: 'interior', color: '#2b2d30', metallic: 0, roughness: 0.85 },
  { name: 'grille', color: '#1d1e20', metallic: 0.2, roughness: 0.5 },
  { name: 'seat', color: '#45474b', metallic: 0, roughness: 0.92 },
  { name: 'wood', color: '#6a4122', metallic: 0, roughness: 0.45, clearcoat: 0.6 },
  { name: 'steel', color: '#d9d9d4', metallic: 0, roughness: 0.4 },
];
const M = {}; MATERIALS.forEach((m, i) => { M[m.name] = i; });

// ---------------------------------------------------------------- mesh building
class Part {
  constructor(name, origin) { this.name = name; this.origin = origin || [0, 0, 0]; this.P = []; this.T = []; }
  v(p) { this.P.push(p[0], p[1], p[2]); return this.P.length / 3 - 1; }
  pt(i) { return [this.P[3 * i], this.P[3 * i + 1], this.P[3 * i + 2]]; }
  tri(a, b, c, m) { this.T.push(a, b, c, m); }
}

function orientRange(part, start, opt) {
  if (!opt.center && !opt.out) return;
  let s = 0;
  for (let t = start; t < part.T.length; t += 4) {
    const a = part.pt(part.T[t]), b = part.pt(part.T[t + 1]), c = part.pt(part.T[t + 2]);
    const n = cross(sub(b, a), sub(c, a)), ce = mul(add(add(a, b), c), 1 / 3);
    s += dot(n, opt.out ? opt.out(ce) : sub(ce, opt.center));
  }
  if ((s < 0) !== !!opt.inward) for (let t = start; t < part.T.length; t += 4) {
    const k = part.T[t + 1]; part.T[t + 1] = part.T[t + 2]; part.T[t + 2] = k;
  }
}

// rows of points; faces A(i,j) B(i,j+1) C(i+1,j+1) D(i+1,j); normal = dCol x dRow
function grid(part, rows, mat, opt = {}) {
  const nR = rows.length, nC = rows[0].length, start = part.T.length;
  const idx = rows.map(r => r.map(p => part.v(p)));
  const cols = opt.closed ? nC : nC - 1;
  for (let i = 0; i < nR - 1; i++) for (let j = 0; j < cols; j++) {
    const j1 = (j + 1) % nC;
    const m = typeof mat === 'function' ? mat(i, j, j1) : mat;
    if (m < 0) continue;
    const A = idx[i][j], B = idx[i][j1], C = idx[i + 1][j1], D = idx[i + 1][j];
    part.tri(A, B, C, m); part.tri(A, C, D, m);
  }
  orientRange(part, start, opt);
}

function capFan(part, pts, nDir, m) {
  const c = mul(pts.reduce((s, p) => add(s, p), [0, 0, 0]), 1 / pts.length);
  const ci = part.v(c), id = pts.map(p => part.v(p));
  for (let k = 0; k < pts.length; k++) {
    const k1 = (k + 1) % pts.length;
    const n = cross(sub(pts[k], c), sub(pts[k1], c));
    if (dot(n, nDir) >= 0) part.tri(ci, id[k], id[k1], m); else part.tri(ci, id[k1], id[k], m);
  }
}

// fill a mirrored end section with horizontal strips: half = points from top centre down one side (z >= 0)
function stripCap(part, half, x, nDir, m, cols) {
  cols = cols || 24;
  const rows = half.map(p => { const r = []; for (let k = 0; k <= cols; k++) r.push([x, p.y, lerp(-p.z, p.z, k / cols)]); return r; });
  const start = part.T.length;
  grid(part, rows, m);
  orientRange(part, start, { out: () => nDir });
}
// rounded box: c centre, h half extents, r radius, opt.rot (local rotation), opt.xf (post transform)
function rbox(part, c, h, r, m, opt = {}) {
  const seg = opt.seg || (LITE ? 2 : 3), e = 1e-4;
  r = Math.min(r, h[0], h[1], h[2]);
  const lon = []; for (let q = 0; q < 4; q++) for (let k = 0; k <= seg; k++) lon.push(q * PI / 2 + e + (PI / 2 - 2 * e) * k / seg);
  const lat = [-PI / 2];
  for (let q = 0; q < 2; q++) for (let k = 0; k <= seg; k++) lat.push(-PI / 2 + q * PI / 2 + e + (PI / 2 - 2 * e) * k / seg);
  lat.push(PI / 2);
  const X = p => { let q = opt.rot ? opt.rot(p) : p; q = add(c, q); return opt.xf ? opt.xf(q) : q; };
  const rows = lat.map(la => lon.map(lo => {
    const d = [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
    return X([0, 1, 2].map(i => (Math.abs(d[i]) < 1e-9 ? 0 : Math.sign(d[i])) * (h[i] - r) + r * d[i]));
  }));
  grid(part, rows, m, { closed: true, center: X([0, 0, 0]) });
}

function frameFor(ax) {
  const a = norm(ax); let u = cross(a, [0, 1, 0]); if (len(u) < 1e-6) u = cross(a, [1, 0, 0]);
  u = norm(u); return { a, u, v: cross(a, u) };
}
// surface of revolution: prof [[r, a]...]; profile running toward +a gives outward normals
function lathe(part, c, ax, prof, segs, m, opt = {}) {
  if (LITE) segs = Math.max(6, Math.round(segs * (LITE === 2 ? 0.3 : 0.42)));
  const F = frameFor(ax), ph0 = opt.phase || 0;
  const X = opt.xf || (p => p);
  const rows = prof.map(([r, a]) => {
    const row = [];
    for (let j = 0; j < segs; j++) {
      const ph = ph0 + 2 * PI * j / segs;
      row.push(X(add(c, add(mul(F.a, a), add(mul(F.u, r * Math.cos(ph)), mul(F.v, r * Math.sin(ph)))))));
    }
    return row;
  });
  grid(part, rows, typeof m === 'function' ? (i => m(i)) : m, { closed: true });
}
const cyl = (part, c, ax, r, h, m, segs = 16, xf) => lathe(part, c, ax, [[0, -h / 2], [r, -h / 2], [r, h / 2], [0, h / 2]], segs, m, { xf });
function sphere(part, c, r, m, segs = 10) {
  const prof = []; for (let k = 0; k <= segs / 2; k++) { const t = PI * k / (segs / 2); prof.push([r * Math.sin(t), -r * Math.cos(t)]); }
  lathe(part, c, [0, 1, 0], prof, segs, m);
}

// tube along a 3D polyline (sharp corners split and jointed with spheres)
function tube(part, pts, r, m, opt = {}) {
  const sides = Math.max(4, (opt.sides || 8) - (LITE ? 3 : 0)), ref = opt.ref || [0, 1, 0];
  const pieces = [[pts[0]]];
  for (let i = 1; i < pts.length; i++) {
    pieces[pieces.length - 1].push(pts[i]);
    if (i < pts.length - 1) {
      const d1 = norm(sub(pts[i], pts[i - 1])), d2 = norm(sub(pts[i + 1], pts[i]));
      if (dot(d1, d2) < Math.cos(50 * PI / 180)) { pieces.push([pts[i]]); sphere(part, pts[i], r, m, sides); }
    }
  }
  for (const pc of pieces) {
    const rows = pc.map((p, i) => {
      const t = norm(sub(pc[Math.min(i + 1, pc.length - 1)], pc[Math.max(i - 1, 0)]));
      let b = cross(t, ref); if (len(b) < 1e-6) b = cross(t, [1, 0, 0]); b = norm(b);
      const nn = cross(b, t), row = [];
      for (let k = 0; k < sides; k++) { const a = 2 * PI * k / sides; row.push(add(p, add(mul(nn, r * Math.cos(a)), mul(b, r * Math.sin(a))))); }
      return row;
    });
    grid(part, rows, m, { closed: true });
    capFan(part, rows[0], sub(pc[0], pc[1]), m);
    capFan(part, rows[rows.length - 1], sub(pc[pc.length - 1], pc[pc.length - 2]), m);
  }
}

// sweep a closed profile [[n, y]...] (n = outward offset, y = absolute height) along a plan path [[x, z]...]
function sweepPlan(part, path, prof, m, opt = {}) {
  const N = path.length, cc = opt.center || [0, 0];
  const fr = path.map((p, i) => {
    const a = path[Math.max(i - 1, 0)], b = path[Math.min(i + 1, N - 1)];
    const tx = b[0] - a[0], tz = b[1] - a[1], l = Math.hypot(tx, tz);
    return [-tz / l, tx / l, tx / l, tz / l];
  });
  let s = 0; for (let i = 0; i < N; i++) s += fr[i][0] * (path[i][0] - cc[0]) + fr[i][1] * (path[i][1] - cc[1]);
  const sg = s < 0 ? -1 : 1;
  let area = 0; for (let k = 0; k < prof.length; k++) { const a = prof[k], b = prof[(k + 1) % prof.length]; area += a[0] * b[1] - b[0] * a[1]; }
  const pr = ((sg < 0) !== (area > 0)) ? prof.slice().reverse() : prof;
  const rows = path.map((p, i) => pr.map(([n, y]) => [p[0] + sg * fr[i][0] * n, y, p[1] + sg * fr[i][1] * n]));
  grid(part, rows, m, { closed: true });
  capFan(part, rows[0], [-fr[0][2], 0, -fr[0][3]], m);
  capFan(part, rows[N - 1], [fr[N - 1][2], 0, fr[N - 1][3]], m);
}

function catmull(pts, sub) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(i + 2, pts.length - 1)];
    for (let k = 0; k < sub; k++) {
      const t = k / sub, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(d => 0.5 * ((2 * p1[d]) + (-p0[d] + p2[d]) * t + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * t2 + (-p0[d] + 3 * p1[d] - 3 * p2[d] + p3[d]) * t3)));
    }
  }
  out.push(pts[pts.length - 1].slice());
  return out;
}
function subPath(path, s0, s1) {
  const L = [0]; for (let i = 1; i < path.length; i++) L.push(L[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const at = s => { let i = 0; while (i < path.length - 2 && L[i + 1] < s) i++; const t = clamp((s - L[i]) / (L[i + 1] - L[i]), 0, 1); return [lerp(path[i][0], path[i + 1][0], t), lerp(path[i][1], path[i + 1][1], t)]; };
  const out = [at(s0)];
  for (let i = 0; i < path.length; i++) if (L[i] > s0 + 1e-4 && L[i] < s1 - 1e-4) out.push(path[i].slice());
  out.push(at(s1));
  return { pts: out, total: L[L.length - 1] };
}
const pathLength = p => { let s = 0; for (let i = 1; i < p.length; i++) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); return s; };

// monotone cubic interpolation
function mono(pts) {
  const n = pts.length, xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), d = [], m = new Array(n);
  for (let i = 0; i < n - 1; i++) d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = m[i + 1] = 0; continue; }
    const a = m[i] / d[i], b = m[i + 1] / d[i], s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return x => {
    if (x <= xs[0]) return ys[0]; if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0; while (x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i], t = (x - xs[i]) / h, t2 = t * t, t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * ys[i] + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * ys[i + 1] + (t3 - t2) * h * m[i + 1];
  };
}

// ---------------------------------------------------------------- stroke lettering (invented badge)
const GLYPHS = {
  s: { w: 0.48, s: [[[0.43, 0.50], [0.33, 0.58], [0.17, 0.58], [0.07, 0.50], [0.08, 0.39], [0.20, 0.32], [0.34, 0.27], [0.44, 0.18], [0.42, 0.07], [0.30, 0.0], [0.14, 0.0], [0.03, 0.08]]] },
  e: { w: 0.48, s: [[[0.05, 0.29], [0.45, 0.29], [0.44, 0.42], [0.36, 0.54], [0.24, 0.58], [0.12, 0.54], [0.05, 0.42], [0.03, 0.27], [0.06, 0.12], [0.16, 0.02], [0.30, 0.0], [0.42, 0.06]]] },
  v: { w: 0.46, s: [[[0.02, 0.58], [0.23, 0.0], [0.44, 0.58]]] },
  n: { w: 0.5, s: [[[0.06, 0.0], [0.06, 0.58]], [[0.06, 0.40], [0.14, 0.53], [0.27, 0.58], [0.39, 0.54], [0.44, 0.42], [0.44, 0.0]]] },
  '7': { w: 0.55, s: [[[0.04, 1.0], [0.50, 1.0], [0.20, 0.0]]] },
};
function lettering(part, str, o) {
  const nrm = cross(o.u, o.v); let x = 0;
  for (const ch of str) {
    const g = GLYPHS[ch]; if (!g) { x += 0.3; continue; }
    for (const st of g.s) {
      const pts = st.map(([gx, gy]) => add(o.origin, add(mul(o.u, (x + gx + (o.slant || 0) * gy) * o.size), mul(o.v, gy * o.size))));
      tube(part, pts, o.r, o.m, { ref: nrm, sides: 6 });
    }
    x += g.w + 0.12;
  }
}
function emblem(part, c, nrm, right, R, r) { // chrome ring + "7" on a dark disc
  const up = [0, 1, 0], ring = [];
  for (let k = 0; k <= 40; k++) { const a = 2 * PI * k / 40; ring.push(add(c, add(mul(right, R * Math.cos(a)), mul(up, R * Math.sin(a))))); }
  tube(part, ring, r, M.chrome, { ref: nrm, sides: 6 });
  lathe(part, sub(c, mul(nrm, 0.003)), nrm, [[0, -0.003], [R, -0.003], [R, 0.003], [0, 0.003]], 32, M.trim);
  const s = R * 1.15;
  lettering(part, '7', { origin: add(add(c, mul(right, -0.27 * s)), add(mul(up, -0.5 * s), mul(nrm, 0.004))), u: right, v: up, size: s, r: r * 0.8, m: M.chrome, slant: 0 });
}

// ---------------------------------------------------------------- the design
// ---------------------------------------------------------------- parametric design (internal: +X forward, +Y up, +Z right)
let S, XF, XR, W0, WHEELS, RA, ACY, WIN, TRACK, TIRE_R, ytC, ybase, wPlan, yTop, yBot, dz, sideZ, topC, LEVELS, TOPF, XW, XS;
const shrink = (d, r) => d >= r ? 0 : r - Math.sqrt(Math.max(0, r * r - (r - d) * (r - d)));
const endD = x => Math.min(XF - x, x - XR);
function setup(spec) {
  S = spec; XF = S.xf; XR = S.xr; W0 = S.w; WHEELS = S.wheels.map(x => ({ x }));
  TIRE_R = S.tr; RA = TIRE_R + (S.archR ?? 0.065); ACY = TIRE_R + (S.archY ?? 0.015); WIN = W0 - 0.285; TRACK = S.track;
  ytC = mono(S.belt);
  ybase = x => S.sill + S.endF * sstep(XF - 0.66, XF - 0.46, x) + S.endR * sstep(XR + 0.66, XR + 0.46, x);
  wPlan = x => W0 - shrink(endD(x), S.rPlan);
  yTop = x => ytC(x) - shrink(endD(x), S.rTop);
  yBot = x => ybase(x) + shrink(endD(x), S.rBot);
  const B = S.crease;
  dz = y => -S.tumble * Math.pow(sstep(B - 0.27, B + 0.13, y), 1.3) - 0.022 * Math.pow(sstep(S.sill + 0.3, S.sill + 0.02, y), 2) + 0.0035 * Math.exp(-Math.pow((y - B) / 0.018, 2));
  sideZ = (x, y) => wPlan(x) + dz(y);
  const top = Math.max(...S.belt.map(p => p[1])) + 0.03, L = new Set();
  for (let y = top; y > S.sill; y -= (LITE === 2 ? 0.11 : LITE ? 0.075 : 0.03)) L.add(+y.toFixed(4));
  for (const d of (LITE ? [0.005, 0, -0.005] : [0.015, 0.005, 0, -0.005, -0.02])) L.add(+(B + d).toFixed(4));
  L.add(+(S.sill + S.clad).toFixed(4)); L.add(+(S.sill + S.clad - 0.004).toFixed(4));
  if (S.wood) for (const y of S.wood.y) { L.add(y); L.add(+(y + 0.012).toFixed(4)); }
  for (let k = 0; k <= 4; k += (LITE ? 2 : 1)) L.add(+(S.sill + 0.01 * k).toFixed(4));
  LEVELS = [...L].sort((a, b) => b - a);
  TOPF = LITE ? [0, 0.3, 0.6, 0.82, 0.955, 0.962, 1] : [0, 0.15, 0.3, 0.45, 0.6, 0.72, 0.82, 0.9, 0.955, 0.962, 1];
  XW = S.cab.xw; XS = S.cab.xs; topC = mono(S.cab.top);
}

function bodyStations() {
  const St = [], push = (x, o) => St.push(Object.assign({ x }, o || {}));
  const E = 0.2, NE = LITE === 2 ? 6 : LITE ? 10 : 30, ST = LITE === 2 ? 0.1 : LITE ? 0.06 : 0.02, NA = LITE === 2 ? 12 : LITE ? 18 : 48;
  for (let k = 0; k <= NE; k++) { const d = E * (1 - Math.cos(k / NE * PI / 2)); push(XR + d); push(XF - d); }
  for (let x = XR + E + ST; x < XF - E - 0.01; x += ST) push(x);
  for (const w of WHEELS) {
    for (let k = 1; k < NA; k++) push(w.x - RA * Math.cos(k / NA * PI));
    push(w.x - RA - 1e-4, { arch: 1 }); push(w.x - RA, { arch: 1 }); push(w.x + RA, { arch: 1 }); push(w.x + RA + 1e-4, { arch: 1 });
  }
  const gaps = S.gaps.slice();
  if (S.hood) gaps.push(['hoodT', S.hood, S.hood + 0.006]);
  if (S.trunk) gaps.push(['trunkT', S.trunk - 0.006, S.trunk]);
  if (S.bed) gaps.push(['tg', S.bed.r - 0.006, S.bed.r]);
  if (S.wood) for (const x of S.wood.x) { push(x, { wx: 1 }); push(x + 0.012, { wx: 1 }); }
  for (const [id, a, b] of gaps) { push(a, { gap: id }); push(b, { gapEnd: id }); }
  St.sort((p, q) => p.x - q.x);
  const out = [];
  for (const s of St) {
    const f = s.arch || s.gap || s.gapEnd || s.wx, last = out[out.length - 1];
    if (last && Math.abs(s.x - last.x) < 0.004) {
      const lf = last.arch || last.gap || last.gapEnd || last.wx;
      if (!f) continue;
      if (!lf) { out[out.length - 1] = s; continue; }
    }
    out.push(s);
  }
  return out;
}
function sideBottom(x, yb) {
  for (const w of WHEELS) { const d = x - w.x; if (Math.abs(d) <= RA + 1e-9) return Math.max(yb, ACY + Math.sqrt(Math.max(0, RA * RA - d * d))); }
  return yb;
}
function bodyRing(x) {
  const yt = yTop(x), yb = yBot(x), w = wPlan(x), ySB = sideBottom(x, yb);
  const rS = S.rShoulder, rB = 0.05, yc = yt - rS, zc = w + dz(yc) - rS, crown = S.crown;
  const R = []; let ord = 0;
  const P = (z, y, t, tag) => R.push({ z, y, t, tag, ord: ord++ });
  for (const f of TOPF) P(zc * f, yt + crown * (1 - f * f), 'top', f === 0.962 ? 'hl' : null);
  for (let k = 1; k <= 6; k++) { const th = PI / 2 * (1 - k / 6); P(zc + rS * Math.cos(th), yc + rS * Math.sin(th), 'sh'); }
  const ylo = ySB + rB;
  for (const L of LEVELS) { const y = clamp(L, ylo, yc); P(w + dz(y), y, 'side'); }
  const zb = w + dz(ylo) - rB;
  for (let k = 1; k <= 5; k++) { const th = -PI / 2 * k / 5; P(zb + rB * Math.cos(th), ylo + rB * Math.sin(th), 'barc'); }
  const zi = Math.min(WIN, zb - 0.01);
  P(zi, ySB, 'notch'); P(zi, yb, 'inner'); P(0.3, yb, 'bottom'); P(0, yb, 'bottom');
  const L = R.slice(1, R.length - 1).reverse().map(p => Object.assign({}, p, { z: -p.z }));
  return R.concat(L);
}
function bodyMat(stA, stB, a, b, ym, zm) {
  const p = a.ord > b.ord ? a : b, t = p.t, xm = (stA.x + stB.x) / 2;
  if (t === 'bottom' || t === 'inner' || t === 'notch') return M.under;
  if (t === 'barc') return M.charcoal;
  const gp = stA.gap && stB.gapEnd === stA.gap ? stA.gap : null;
  if (t === 'side' || t === 'sh') {
    if (gp === 'door' && ym > S.sill + 0.02) return M.gap;
    if (gp === 'tg' && Math.abs(zm) < W0 - 0.03) return M.gap;
    if (t === 'side' && ym < S.sill + S.clad) return M.charcoal;
    if (S.wood && t === 'side') {
      const [y0, y1] = S.wood.y, [x0, x1] = S.wood.x;
      const inArch = WHEELS.some(w => Math.abs(xm - w.x) < RA + 0.04);
      if (ym > y0 && ym < y1 + 0.012 && xm > x0 && xm < x1 + 0.012 && !inArch) {
        if (ym < y0 + 0.012 || ym > y1 || xm < x0 + 0.012 || xm > x1) return M.chrome;
        return M.wood;
      }
    }
    return M.paint;
  }
  if (S.tub && xm > S.tub[0] && xm < S.tub[1] && zm > -S.tubW - 0.02 && zm < S.tubW + 0.02) return -1;
  if (S.bed && xm > S.bed.r && xm < S.bed.f && Math.abs(zm) < S.bed.w) return -1;
  if (gp === 'hoodT' || gp === 'trunkT') return M.gap;
  if (S.popup && t === 'top' && xm > S.popup.x0 && xm < S.popup.x1) {
    const az = Math.abs(zm);
    if (az > S.popup.z0 && az < S.popup.z1 && (Math.abs(xm - S.popup.x0) < 0.012 || Math.abs(xm - S.popup.x1) < 0.012)) return M.gap;
  }
  if (p.tag === 'hl' && ((S.hood && xm > S.hood + 0.006 && xm < XF - 0.03) || (S.trunk && xm < S.trunk - 0.006 && xm > XR + 0.03))) return M.gap;
  return M.paint;
}
function buildBody(part) {
  const st = bodyStations();
  const rings = st.map(s => bodyRing(s.x));
  const rows = rings.map((r, i) => r.map(p => [st[i].x, p.y, p.z]));
  grid(part, rows, (i, j, j1) => {
    const A = rings[i], B = rings[i + 1];
    const ym = (A[j].y + A[j1].y + B[j].y + B[j1].y) / 4, zm = (A[j].z + A[j1].z) / 2;
    return bodyMat(st[i], st[i + 1], A[j], A[j1], ym, zm);
  }, { closed: true, center: [0, 0.6, 0] });
  const half = r => r.slice(0, (r.length + 2) / 2);
  stripCap(part, half(rings[0]), st[0].x, [-1, 0, 0], M.paint);
  stripCap(part, half(rings[rings.length - 1]), st[st.length - 1].x, [1, 0, 0], M.paint);
}

// cabin / glasshouse
function cabRing(x, inset) {
  const C = S.cab, base = ytC(x) - 0.012, te = Math.max(base, topC(x) - inset), Hf = C.h;
  const wb = C.wb - 0.02 * sstep(XW + 0.7, XW, x) - 0.012 * sstep(XS - 0.45, XS, x) - inset;
  const wr = C.wr - 0.03 * sstep(XW + 0.8, XW + 0.15, x) - inset;
  const zs = y => wb + (wr - wb) * (y - base) / Hf;
  const h = Math.max(0, te - base), rc = Math.min(0.05, 0.45 * h), yc = te - rc, zcA = zs(yc) - rc;
  const R = []; let ord = 0;
  const P = (z, y, t, f) => R.push({ z, y, t, f, ord: ord++ });
  for (const f of [0, 0.2, 0.4, 0.6, 0.75, 0.87, 0.94, 1]) P(zcA * f, te + 0.02 * (1 - f * f), 'top', f);
  for (let k = 1; k <= 6; k++) { const th = PI / 2 * (1 - k / 6); P(zcA + rc * Math.cos(th), yc + rc * Math.sin(th), 'corner', 1); }
  for (const f of [0.96, 0.93, 0.88, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.13, 0.10, 0.06, 0]) { const y = base + (yc - base) * f; P(zs(y), y, 'side', f); }
  const L = R.slice(1).reverse().map(p => Object.assign({}, p, { z: -p.z }));
  return L.concat(R);
}
function cabMat(xm, a, b) {
  const C = S.cab, p = a.ord > b.ord ? a : b;
  if (p.t === 'corner') return M.paint;
  if (p.t === 'top') {
    const tf = Math.max(a.f, b.f);
    if (xm > XS - 0.02 || xm < XW + 0.01) return M.trim;
    if (xm >= C.roof[0] && xm <= C.roof[1]) return M.paint;
    const inWS = xm > C.ws[0] && xm < C.ws[1], inRG = xm > C.rg[0] && xm < C.rg[1];
    if ((inWS || inRG) && tf <= 0.95) return M.glass;
    if (inWS || inRG || (xm > C.roof[1] && xm < C.ws[0]) || (xm < C.roof[0] && xm > C.rg[1])) return M.trim;
    return M.paint;
  }
  const f = (a.f + b.f) / 2;
  for (const [w0, w1] of C.win) if (xm > w0 && xm < w1 && f > C.wf[0] && f < C.wf[1]) return M.glass;
  if (xm > C.cpil) return M.trim;
  return M.paint;
}
function cabStations() {
  const xs = [];
  for (let x = XW; x <= XS + 1e-9; x += LITE === 2 ? 0.055 : LITE ? 0.035 : 0.01) xs.push(x);
  for (let x = XW; x < XW + 0.1; x += LITE ? 0.01 : 0.0025) xs.push(x);
  for (let x = XS - 0.06; x < XS; x += LITE ? 0.015 : 0.004) xs.push(x);
  const C = S.cab;
  for (const b of [C.roof[0], C.roof[1], C.ws[0], C.ws[1], C.rg[0], C.rg[1], C.cpil, XS - 0.02, XW + 0.01, XS, ...C.win.flat()]) xs.push(b);
  xs.sort((a, b) => a - b);
  return xs.filter((x, i) => x >= XW && x <= XS && (i === 0 || x - xs[i - 1] > 0.0015));
}
function buildCabin(part, liner) {
  const xs = cabStations();
  const outer = xs.map(x => cabRing(x, 0));
  const rows = outer.map((r, i) => r.map(p => [xs[i], p.y, p.z]));
  grid(part, rows, (i, j, j1) => cabMat((xs[i] + xs[i + 1]) / 2, outer[i][j], outer[i][j1]), { center: [(XW + XS) / 2, ytC(0) + 0.1, 0] });
  const half = r => r.slice((r.length - 1) / 2);
  stripCap(part, half(outer[0]), xs[0], [-1, 0, 0], M.trim, 16);
  stripCap(part, half(outer[outer.length - 1]), xs[xs.length - 1], [1, 0, 0], M.trim, 16);
  const inner = xs.map(x => cabRing(x, 0.012));
  const irows = inner.map((r, i) => r.map(p => [xs[i], p.y, p.z * (1 - 0.012 / S.cab.wb)]));
  grid(liner, irows, (i, j, j1) => cabMat((xs[i] + xs[i + 1]) / 2, outer[i][j], outer[i][j1]) === M.glass ? -1 : M.interior, { center: [(XW + XS) / 2, ytC(0) + 0.1, 0], inward: true });
}

// bumpers: plan path around one end; d = +1 front, -1 rear
function bumperPath(d) {
  const X = d > 0 ? XF : XR, w = W0 - 0.01, k = S.bumpWrap;
  const P = [[-k, w], [-0.31, w], [-0.14, w - 0.007], [-0.05, w - 0.03], [0, w - 0.095], [0.015, w - 0.185], [0.02, 0.4], [0.022, 0]];
  const half = P.map(([a, z]) => [X + d * a, z]);
  const full = half.concat(half.slice(0, -1).reverse().map(([x, z]) => [x, -z]));
  return catmull(full, 6);
}
function buildBumpers(part) {
  const yc = S.bumpY, H = S.bumpH, m = M[S.bumpMat || 'charcoal'];
  const prof = [[-0.015, yc + H], [0.018, yc + H + 0.005], [0.033, yc + H], [0.042, yc + H - 0.015], [0.045, yc + H * 0.55], [0.047, yc], [0.045, yc - H * 0.55], [0.043, yc - H + 0.02], [0.035, yc - H + 0.006], [0.018, yc - H], [-0.015, yc - H + 0.002]];
  const strip = [[0.04, yc + 0.03], [0.053, yc + 0.025], [0.058, yc + 0.012], [0.058, yc - 0.008], [0.053, yc - 0.02], [0.04, yc - 0.025]];
  for (const d of [1, -1]) {
    sweepPlan(part, bumperPath(d), prof, m, { center: [0, 0] });
    if (S.bumpStrip) sweepPlan(part, bumperPath(d), strip, M[S.bumpStrip], { center: [0, 0] });
  }
  if (S.rub) {
    // rubbing strip follows the flank and stops short of each wheel arch
    const y = S.rub.y, gap = 0.035, cuts = [];
    for (const w of WHEELS) { const h = ACY + RA - y; if (h > 0) { const dx = Math.sqrt(Math.max(0, RA * RA - (y - ACY) * (y - ACY))) + gap; cuts.push([w.x - dx, w.x + dx]); } }
    let segs = [[S.rub.x0, S.rub.x1]];
    for (const [a, b] of cuts) segs = segs.flatMap(([p, q]) => (b <= p || a >= q) ? [[p, q]] : [[p, a], [b, q]].filter(([u, v]) => v - u > 0.08));
    const prof = [[-0.004, y + 0.03], [0.008, y + 0.03], [0.015, y + 0.023], [0.017, y], [0.015, y - 0.023], [0.008, y - 0.03], [-0.004, y - 0.03]];
    for (const s of [1, -1]) for (const [a, b] of segs) {
      const n = Math.max(2, Math.ceil((b - a) / 0.04)), path = [];
      for (let k = n; k >= 0; k--) { const x = a + (b - a) * k / n; path.push([x, s * sideZ(x, y)]); }
      sweepPlan(part, path, prof, M.trim, { center: [0, 0] });
      for (const x of [a, b]) sphere(part, [x, y, s * sideZ(x, y)], 0.016, M.trim, 10);
    }
  }
}

function lampQuad(part, X, y, zc, hw, hh) { // square sealed-beam with chrome cross ribs
  rbox(part, [X + 0.009, y, zc], [0.006, hh - 0.005, hw - 0.005], 0.004, M.reflector);
  cyl(part, [X + 0.014, y, zc], [1, 0, 0], Math.min(hw, hh) * 0.7, 0.004, M.trim, 28);
  cyl(part, [X + 0.016, y, zc], [1, 0, 0], Math.min(hw, hh) * 0.5, 0.006, M.lamp, 24);
  sphere(part, [X + 0.02, y, zc], 0.009, M.chrome, 10);
  const n = Math.max(2, Math.round(hw / 0.036));
  for (let q = -n; q <= n; q++) rbox(part, [X + 0.0275, y, zc + q * hw / (n + 0.6)], [0.0008, hh - 0.003, 0.0012], 0.0006, M.chrome);
  rbox(part, [X + 0.0275, y, zc], [0.0008, 0.0012, hw], 0.0006, M.chrome);
  rbox(part, [X + 0.022, y, zc], [0.006, hh + 0.006, hw + 0.006], 0.005, M.lens);
}
function lampRound(part, X, y, zc, r) {
  lathe(part, [X - 0.01, y, zc], [1, 0, 0], [[0, 0], [r * 0.95, 0], [r * 0.95, 0.012], [r * 1.2, 0.02], [r * 1.25, 0.035], [r * 1.18, 0.045], [r * 1.02, 0.042]], 36, M.chrome);
  lathe(part, [X, y, zc], [1, 0, 0], [[r, 0], [r * 0.9, 0.012], [r * 0.4, 0.018], [0, 0.019]], 36, M.reflector);
  cyl(part, [X + 0.02, y, zc], [1, 0, 0], r * 0.45, 0.006, M.lamp, 24);
  sphere(part, [X + 0.026, y, zc], 0.012, M.chrome, 10);
  lathe(part, [X + 0.015, y, zc], [1, 0, 0], [[r * 1.01, 0], [r * 0.95, 0.018], [r * 0.6, 0.03], [0, 0.034]], 36, M.lens);
}
function grille(part, X, y, hw, hh, opt = {}) {
  rbox(part, [X + 0.002, y, 0], [0.004, hh, hw], 0.002, M.under);
  for (const [cy, hy, cz, hz] of [[y + hh, 0.006, 0, hw + 0.004], [y - hh, 0.006, 0, hw + 0.004], [y, hh, hw, 0.006], [y, hh, -hw, 0.006]]) rbox(part, [X + 0.012, cy, cz], [0.008, hy, hz], 0.004, opt.frame || M.chrome);
  if (opt.vert) for (let k = 0; k <= opt.vert; k++) rbox(part, [X + 0.007, y, -hw + 0.02 + k * (2 * hw - 0.04) / opt.vert], [0.005, hh - 0.004, 0.006], 0.002, opt.bar || M.grille);
  const nh = opt.horiz ?? Math.max(2, Math.round(hh / 0.022));
  for (let k = 0; k < nh; k++) rbox(part, [X + 0.009, y - hh + (k + 0.5) * 2 * hh / nh, 0], [0.005, Math.min(0.0045, hh / nh * 0.4), hw - 0.006], 0.002, opt.bar || M.grille);
}
function buildFront(part) {
  const X = XF, F = S.front, y = F.y;
  if (F.panel) rbox(part, [X + 0.004, y, 0], [0.008, F.panel[1], F.panel[0]], 0.006, M.trim);
  if (F.type === 'quad' || F.type === 'rect') for (const s of [1, -1]) for (const zc of F.z) lampQuad(part, X, y, s * zc, F.hw, F.hh);
  if (F.type === 'round') for (const s of [1, -1]) lampRound(part, X, y, s * F.z[0], F.r);
  if (F.grille) grille(part, X, F.grille.y ?? y, F.grille.hw, F.grille.hh, F.grille);
  if (F.type === 'popup') {
    // closed pop-up lamps: covers are cut into the bonnet; slim driving lamps and indicators in the nose
    for (const s of [1, -1]) {
      rbox(part, [X + 0.015, F.slot.y, s * F.slot.z], [0.01, F.slot.hh, F.slot.hw], 0.004, M.trim);
      rbox(part, [X + 0.022, F.slot.y, s * (F.slot.z - F.slot.hw * 0.3)], [0.006, F.slot.hh - 0.006, F.slot.hw * 0.62], 0.003, M.lamp);
      rbox(part, [X + 0.022, F.slot.y, s * (F.slot.z + F.slot.hw * 0.68)], [0.006, F.slot.hh - 0.006, F.slot.hw * 0.25], 0.003, M.amber);
      rbox(part, [X + 0.028, F.slot.y, s * F.slot.z], [0.004, F.slot.hh, F.slot.hw], 0.003, M.lens);
    }
    for (let k = 0; k < 5; k++) rbox(part, [X + 0.006, F.slot.y, -0.2 + k * 0.1], [0.008, F.slot.hh * 0.5, 0.035], 0.003, M.trim);
  }
  emblem(part, [X + 0.022 + (F.emX || 0), F.emY ?? y, 0], [1, 0, 0], [0, 0, -1], 0.035, 0.005);
  for (const s of [1, -1]) {
    if (F.amber) rbox(part, [X + 0.068 + (F.amber.dx || 0), F.amber.y, s * F.amber.z], [0.006, 0.016, F.amber.hw || 0.07], 0.004, M.amber);
    const xr = XF - 0.42, yr = F.rep ?? (S.crease - 0.07);
    rbox(part, [xr, yr, s * (sideZ(xr, yr) + 0.002)], [0.026, 0.011, 0.004], 0.003, M.amber);
  }
}

function buildRear(part, badges) {
  const R = S.rear, X = XR;
  if (R.type === 'band') {
    // full-width ribbed light bar wrapping into the flanks
    const c = [XR + 0.5, 0], [y0, y1] = R.y, nb = R.bands || 4, bh = (y1 - y0) / nb;
    for (const s of [1, -1]) {
      const pts = [], off = 0.006, x0 = XR - off, zc = W0 - R.wrapR;
      for (let z = 0.0; z < zc - 0.0001; z += 0.025) pts.push([x0, z]);
      for (let k = 0; k <= 12; k++) { const a = PI - (PI / 2) * k / 12; pts.push([XR + R.wrapR + (R.wrapR + off) * Math.cos(a), zc + (R.wrapR + off) * Math.sin(a)]); }
      pts.push([XR + R.wrapR + 0.06, W0 + off]);
      const path = pts.map(p => [p[0], p[1] * s]), L = pathLength(path);
      sweepPlan(part, path, [[-0.016, y0 - 0.006], [0.001, y0 - 0.006], [0.001, y1 + 0.006], [-0.016, y1 + 0.006]], M.tailback, { center: c });
      const zones = [[0, R.mid || 0, M.trim], [R.mid || 0, (R.mid || 0) + 0.12, M.reverse], [(R.mid || 0) + 0.12, (R.mid || 0) + 0.24, M.amber], [(R.mid || 0) + 0.24, L, M.tailred]];
      for (const [s0, s1, m] of zones) {
        if (s1 - s0 < 0.01) continue;
        const sp = subPath(path, s0 + 0.002, s1 - 0.002).pts;
        for (let b = 0; b < nb; b++) sweepPlan(part, sp, [[-0.014, y0 + b * bh + 0.003], [0.008, y0 + b * bh + 0.003], [0.008, y0 + (b + 1) * bh - 0.003], [-0.014, y0 + (b + 1) * bh - 0.003]], m, { center: c });
      }
    }
  } else {
    // stacked lamp clusters on the rear corners: red / amber / white, chrome-edged
    const [y0, y1] = R.y, hw = R.hw;
    for (const s of [1, -1]) {
      const zc = s * (W0 - R.inset - hw);
      rbox(part, [X - 0.004, (y0 + y1) / 2, zc], [0.008, (y1 - y0) / 2 + 0.008, hw + 0.008], 0.005, M.chrome);
      const segs = R.segs || [[0, 0.62, M.tailred], [0.62, 0.81, M.amber], [0.81, 1, M.reverse]];
      for (const [a, b, m] of segs) {
        const ya = y0 + (y1 - y0) * a, yb = y0 + (y1 - y0) * b;
        rbox(part, [X - 0.011, (ya + yb) / 2, zc], [0.006, (yb - ya) / 2 - 0.004, hw - 0.004], 0.003, m);
        for (let q = 1; q < Math.max(2, Math.round((yb - ya) / 0.03)); q++) { const yy = ya + q * (yb - ya) / Math.max(2, Math.round((yb - ya) / 0.03)); rbox(part, [X - 0.017, yy, zc], [0.0015, 0.0015, hw - 0.006], 0.001, m); }
      }
    }
  }
  const py = R.plateY;
  rbox(part, [XR - 0.004, py, 0], [0.004, 0.061, 0.266], 0.003, M.trim);
  rbox(part, [XR - 0.009, py, 0], [0.003, 0.055, 0.26], 0.002, M.plate);
  if (R.emY) emblem(badges, [XR - 0.008, R.emY, 0], [-1, 0, 0], [0, 0, 1], 0.03, 0.0045);
  const ey = S.sill + 0.035;
  for (const z of (S.twinPipe ? [-0.44, -0.525, 0.44, 0.525] : [-0.44, -0.525]).slice(0, S.twinPipe ? 4 : (S.onePipe ? 1 : 2))) lathe(part, [XR + 0.14, ey, z], [-1, 0, 0], [[0.03, 0], [0.03, 0.2], [0.026, 0.2], [0.026, 0.14], [0, 0.14]], 20, i => (i < 2 ? M.chrome : M.under));
  rbox(part, [XR + 0.36, ey - 0.02, -0.48], [0.2, 0.065, 0.15], 0.04, M.rimdark);
  rbox(part, [-0.35, S.sill - 0.035, -0.2], [0.32, 0.05, 0.1], 0.03, M.rimdark);
  tube(part, [[XF - 0.8, S.sill + 0.25, -0.12], [XF - 0.9, S.sill + 0.05, -0.15], [XF - 1.1, S.sill - 0.035, -0.18], [-0.03, S.sill - 0.035, -0.2]], 0.028, M.rimdark, { sides: 10 });
  tube(part, [[-0.67, S.sill - 0.035, -0.2], [-1.0, S.sill - 0.035, -0.3], [XR + 0.6, S.sill - 0.02, -0.45], [XR + 0.56, ey - 0.02, -0.48]], 0.028, M.rimdark, { sides: 10 });
}

function buildDetails(part) {
  const C = S.cab, yb = ytC(XS - 0.17) + 0.06, mz = C.wb - 0.003;
  for (const s of [1, -1]) {
    // door mirror: foot, arm, housing and glass
    rbox(part, [XS - 0.175, yb - 0.005, s * mz], [0.065, 0.04, 0.012], 0.008, M.trim);
    rbox(part, [XS - 0.15, yb, s * (mz + 0.038)], [0.028, 0.016, 0.035], 0.008, M.trim);
    rbox(part, [XS - 0.15, yb + 0.03, s * (mz + 0.123)], [0.05, 0.05 * (S.mirror || 1), 0.08], 0.016, S.mirrorPaint ? M.paint : M.trim, { rot: rotZ(0.06) });
    rbox(part, [XS - 0.2005, yb + 0.03, s * (mz + 0.123)], [0.0015, 0.04 * (S.mirror || 1), 0.068], 0.001, M.chrome);
    for (const x of S.handles) { const y = S.crease + 0.045; rbox(part, [x, y, s * (sideZ(x, y) + 0.004)], [0.075, 0.014, 0.008], 0.006, M.trim); }
  }
  // cowl and wipers
  const xc = XS + 0.015, yc = ytC(XS);
  rbox(part, [xc, yc, 0], [0.016, 0.012, C.wb - 0.13], 0.004, M.trim);
  for (const z0 of [-0.64, 0.0]) tube(part, [[XS - 0.035, yc + 0.06, z0 * C.wb / 0.835], [XS - 0.045, yc + 0.07, (z0 + 0.58) * C.wb / 0.835]], 0.006, M.trim);
  for (const z0 of [-0.40, 0.22]) tube(part, [[XS + 0.025, yc + 0.025, z0], [XS - 0.04, yc + 0.065, z0 + 0.07]], 0.006, M.trim);
  if (S.antenna) { const [x, z] = S.antenna, y = ytC(x) + 0.01; cyl(part, [x, y, z], [0, 1, 0], 0.012, 0.02, M.trim); tube(part, [[x, y, z], [x - 0.07, y + 0.56, z]], 0.0025, M.chrome, { ref: [0, 0, 1], sides: 6 }); }
  if (S.rails) for (const s of [1, -1]) {
    const [x0, x1] = S.rails, z = s * (C.wr - 0.06), y = topC((x0 + x1) / 2) + 0.055;
    tube(part, [[x0, topC(x0) + 0.012, z], [x0 + 0.08, y, z], [x1 - 0.08, y, z], [x1, topC(x1) + 0.012, z]], 0.014, S.railMat ? M[S.railMat] : M.trim, { sides: 10 });
    if (S.rack) for (let k = 0; k <= S.rack; k++) { const x = x0 + 0.12 + (x1 - x0 - 0.24) * k / S.rack; if (s > 0) tube(part, [[x, y, -z], [x, y, z]], 0.011, M.trim, { sides: 8 }); }
  }
  if (S.spoiler) {
    const [x, y, hw] = S.spoiler;
    rbox(part, [x, y + 0.075, 0], [0.09, 0.012, hw], 0.01, M.paint, { rot: rotZ(-0.12) });
    for (const s of [1, -1]) rbox(part, [x + 0.02, y + 0.035, s * (hw - 0.12)], [0.035, 0.04, 0.015], 0.008, M.trim);
  }
  if (S.louvers) { const [x0, x1, y] = S.louvers; for (let k = 0; k < 8; k++) { const x = x0 + (x1 - x0) * k / 7; rbox(part, [x, topC(x) + 0.018, 0], [0.012, 0.006, S.cab.wr - 0.06], 0.004, M.trim, { rot: rotZ(-0.35) }); } }
  if (S.flares) for (const w of WHEELS) for (const s of [1, -1]) {
    const pts = []; for (let k = 0; k <= 32; k++) { const a = PI * k / 32, x = w.x - (RA + 0.012) * Math.cos(a), y = ACY + (RA + 0.012) * Math.sin(a); if (y < S.sill + 0.02) continue; pts.push([x, y, s * (sideZ(x, Math.min(y, S.crease - 0.1)) + 0.012)]); }
    tube(part, pts, 0.028, M.charcoal, { ref: [0, 0, 1], sides: 8 });
  }
  if (S.sportbar) { const [x, y0, y1, z] = S.sportbar; tube(part, [[x, y0, -z], [x, y1 - 0.08, -z], [x, y1, -z + 0.12], [x, y1, z - 0.12], [x, y1 - 0.08, z], [x, y0, z]], 0.032, M.chrome, { sides: 12 }); }
  if (S.bullbar) { const [y0, y1, z] = S.bullbar, x = XF + 0.12; tube(part, [[x - 0.05, y0, -z], [x, y1, -z], [x, y1, z], [x - 0.05, y0, z]], 0.03, M.charcoal, { sides: 10 }); tube(part, [[x, (y0 + y1) / 2, -z], [x, (y0 + y1) / 2, z]], 0.025, M.charcoal, { sides: 10 }); }
  if (S.step) for (const s of [1, -1]) rbox(part, [(WHEELS[0].x + WHEELS[1].x) / 2, S.sill - 0.03, s * (W0 + 0.03)], [(WHEELS[0].x - WHEELS[1].x) / 2 - RA - 0.05, 0.015, 0.07], 0.01, M.charcoal);
  if (S.bed) {
    // load bed: floor, inner walls and front wall (faces point into the bed), ribbed floor, tailgate handle
    const b = S.bed, top = x => ytC(x) + 0.0, xs = []; for (let x = b.r; x < b.f - 1e-6; x += 0.05) xs.push(x); xs.push(b.f);
    const sec = x => [[-b.w - 0.02, top(x)], [-b.w, top(x)], [-b.w, b.floor + 0.04], [-b.w + 0.04, b.floor], [b.w - 0.04, b.floor], [b.w, b.floor + 0.04], [b.w, top(x)], [b.w + 0.02, top(x)]];
    grid(part, xs.map(x => sec(x).map(([z, y]) => [x, y, z])), M.charcoal, { center: [(b.r + b.f) / 2, b.floor + 0.2, 0], inward: true });
    for (const [x, dir] of [[b.f, -1], [b.r, 1]]) stripCap(part, sec(x).slice(4).reverse().map(([z, y]) => ({ z, y })), x, [dir, 0, 0], M.charcoal, 16);
    for (let k = 0; k < 9; k++) rbox(part, [(b.r + b.f) / 2, b.floor + 0.008, -b.w + 0.12 + k * (2 * b.w - 0.24) / 8], [(b.f - b.r) / 2 - 0.02, 0.008, 0.018], 0.006, M.charcoal);
    for (const s of [1, -1]) for (const x of [b.r + 0.18, b.f - 0.18]) rbox(part, [x, ytC(x) + 0.006, s * (b.w + 0.04)], [0.03, 0.006, 0.02], 0.004, M.chrome);
    rbox(part, [XR - 0.006, ytC(XR) - 0.09, 0], [0.006, 0.02, 0.09], 0.006, M.chrome);
  }
  if (S.spare) {
    const [y, r] = S.spare, c = [XR - 0.17, y, 0];
    lathe(part, c, [-1, 0, 0], [[r * 0.62, -0.11], [r * 0.85, -0.12], [r, -0.1], [r * 1.0, 0.1], [r * 0.85, 0.12], [r * 0.62, 0.11]], 48, M.tire);
    lathe(part, add(c, [-0.11, 0, 0]), [-1, 0, 0], [[r * 0.98, -0.005], [r * 0.98, 0.02], [r * 0.4, 0.04], [0, 0.045]], 40, M.paint);
    emblem(part, add(c, [-0.157, 0, 0]), [-1, 0, 0], [0, 0, 1], 0.05, 0.006);
    rbox(part, [XR - 0.03, y, 0], [0.03, 0.04, 0.1], 0.01, M.charcoal);
  }
}

// cabin tub + dash, steering wheel, seats
function buildInterior(part, wheelP, STEER) {
  const [TR, TF] = S.tub, TW = S.tubW, TY = S.floor, dy = TY - 0.30, hy = S.seatDy || 0;
  const xs = []; for (let x = TR; x < TF - 1e-6; x += 0.04) xs.push(x); xs.push(TF);
  const top = x => ytC(x) + 0.025;
  const sec = x => [[-TW - 0.015, top(x)], [-TW, top(x)], [-TW, TY + 0.06], [-TW + 0.06, TY], [TW - 0.06, TY], [TW, TY + 0.06], [TW, top(x)], [TW + 0.015, top(x)]];
  grid(part, xs.map(x => sec(x).map(([z, y]) => [x, y, z])), M.interior, { center: [(TR + TF) / 2, TY + 0.32, 0], inward: true });
  for (const [x, dir] of [[TF, -1], [TR, 1]]) stripCap(part, sec(x).slice(4).reverse().map(([z, y]) => ({ z, y })), x, [dir, 0, 0], M.interior, 16);
  const xd = XS - 0.25, yd = ytC(XS) + 0.055;
  rbox(part, [xd, yd, 0], [0.13, 0.05, TW - 0.01], 0.03, M.interior, { rot: rotZ(-0.35) });
  rbox(part, [xd + 0.07, (yd + TY) / 2 + 0.03, 0], [0.12, (yd - TY) / 2 - 0.04, TW - 0.02], 0.05, M.interior);
  rbox(part, [xd - 0.14, yd + 0.085, -0.37], [0.06, 0.04, 0.19], 0.03, M.interior);
  rbox(part, [xd - 0.1, yd - 0.25, 0], [0.08, 0.2, 0.12], 0.03, M.trim);
  const c = STEER, n = norm([-0.85, 0.53, 0]), u = [0, 0, 1], v = cross(n, u), ring = [];
  for (let k = 0; k <= 36; k++) { const a = 2 * PI * k / 36; ring.push(add(c, add(mul(u, 0.18 * Math.cos(a)), mul(v, 0.18 * Math.sin(a))))); }
  tube(wheelP, ring, 0.017, M.trim, { ref: n });
  tube(wheelP, [add(c, mul(u, -0.17)), add(c, mul(u, 0.17))], 0.012, M.trim);
  tube(wheelP, [c, add(c, mul(v, -0.17))], 0.012, M.trim);
  rbox(wheelP, add(c, mul(n, -0.01)), [0.03, 0.045, 0.06], 0.02, M.trim);
  tube(part, [add(c, [0.02, 0, 0]), [xd - 0.04, yd - 0.09, -0.37]], 0.03, M.trim);
  const sx = c[0] - 0.52;
  for (const s of [1, -1]) {
    rbox(part, [sx, 0.49 + dy, s * 0.37], [0.26, 0.075, 0.25], 0.05, M.seat);
    rbox(part, [sx - 0.28, 0.86 + dy + hy / 2, s * 0.37], [0.07, 0.30 + hy / 2, 0.25], 0.06, M.seat, { rot: rotZ(0.25) });
    rbox(part, [sx - 0.38 - hy * 0.3, 1.235 + dy + hy, s * 0.37], [0.05, 0.065, 0.13], 0.045, M.seat, { rot: rotZ(0.25) });
    rbox(part, [sx, 0.36 + dy, s * 0.37], [0.24, 0.05, 0.21], 0.02, M.trim);
  }
  if (S.rearSeat) {
    const rx = sx - 0.70;
    rbox(part, [rx, 0.49 + dy, 0], [0.24, 0.08, TW - 0.2], 0.06, M.seat);
    rbox(part, [rx - 0.18, 0.86 + dy, 0], [0.07, 0.28, TW - 0.14], 0.06, M.seat, { rot: rotZ(0.3) });
  }
  const xm = XS - 0.72, ym = topC(xm) - 0.1;
  rbox(part, [xm, ym, 0], [0.015, 0.032, 0.11], 0.012, M.trim);
  rbox(part, [xm - 0.0015, ym, 0], [0.0015, 0.025, 0.1], 0.001, M.chrome);
}

// wheels: built at the Seven's 0.305 m size, scaled per model afterwards
function buildWheel(part, style) {
  const ax = [0, 0, 1], O = [0, 0, 0];
  lathe(part, O, ax, [[0.19, -0.085], [0.215, -0.094], [0.245, -0.099], [0.27, -0.097], [0.288, -0.091], [0.298, -0.082], [0.304, -0.068], [0.305, -0.05], [0.30, -0.045], [0.30, -0.038], [0.305, -0.033], [0.305, -0.008], [0.30, -0.004], [0.30, 0.004], [0.305, 0.008], [0.305, 0.033], [0.30, 0.038], [0.30, 0.045], [0.305, 0.05], [0.304, 0.068], [0.298, 0.082], [0.288, 0.091], [0.27, 0.097], [0.245, 0.099], [0.215, 0.094], [0.19, 0.085]], 72, M.tire);
  if (style === 'offroad') for (let k = 0; k < 36; k++) { const a = 2 * PI * k / 36; rbox(part, [0.302 * Math.cos(a), 0.302 * Math.sin(a), (k % 2 ? 0.03 : -0.03)], [0.012, 0.022, 0.05], 0.006, M.tire, { xf: null, rot: p => rotZ(a)(p) }); }
  const rimM = style === 'steel' ? M.steel : M.rim;
  lathe(part, O, ax, [[0.197, 0.082], [0.195, 0.087], [0.188, 0.089], [0.181, 0.086], [0.178, 0.078], [0.176, 0.05], [0.172, -0.04], [0.178, -0.085]], 72, i => (i < 4 ? rimM : M.rimdark));
  if (style === 'seven') {
    lathe(part, O, ax, [[0.176, 0.025], [0.07, 0.035], [0, 0.035]], 48, M.rimdark);
    for (let k = 0; k < 7; k++) rbox(part, [0.119, 0, 0.062], [0.059, 0.016, 0.011], 0.008, M.rim, { xf: rotZ(2 * PI * k / 7 + PI / 2) });
  } else if (style === 'mesh') { // cross-spoke alloy
    lathe(part, O, ax, [[0.176, 0.02], [0.07, 0.03], [0, 0.03]], 48, M.rimdark);
    for (let k = 0; k < 16; k++) for (const sgn of [1, -1]) rbox(part, [0.12, 0, 0.055], [0.062, 0.005, 0.006], 0.003, M.rim, { xf: rotZ(2 * PI * k / 16 + sgn * 0.16), rot: rotZ(sgn * 0.35) });
    lathe(part, O, ax, [[0.177, 0.05], [0.172, 0.07], [0.165, 0.075]], 72, M.chrome);
  } else if (style === 'disc') { // flat hubcap with slots
    lathe(part, O, ax, [[0.18, 0.04], [0.172, 0.06], [0.15, 0.066], [0.06, 0.07], [0, 0.07]], 64, M.rim);
    for (let k = 0; k < 10; k++) rbox(part, [0.12, 0, 0.068], [0.026, 0.008, 0.004], 0.003, M.rimdark, { xf: rotZ(2 * PI * k / 10) });
  } else if (style === 'five') {
    lathe(part, O, ax, [[0.176, 0.022], [0.07, 0.032], [0, 0.032]], 48, M.rimdark);
    for (let k = 0; k < 5; k++) rbox(part, [0.115, 0, 0.06], [0.064, 0.03, 0.013], 0.012, M.rim, { xf: rotZ(2 * PI * k / 5 + PI / 2) });
  } else if (style === 'steel') { // pressed steel wheel with round holes
    lathe(part, O, ax, [[0.176, 0.03], [0.16, 0.045], [0.11, 0.05], [0.09, 0.062], [0, 0.064]], 64, M.steel);
    for (let k = 0; k < 6; k++) { const a = 2 * PI * k / 6; cyl(part, [0.135 * Math.cos(a), 0.135 * Math.sin(a), 0.049], ax, 0.022, 0.006, M.rimdark, 14); }
  }
  lathe(part, O, ax, [[0.07, 0.045], [0.07, 0.062], [0.062, 0.07], [0.04, 0.074], [0, 0.076]], 36, rimM);
  lathe(part, O, ax, [[0.03, 0.073], [0.028, 0.08], [0.018, 0.085], [0, 0.087]], 24, M.chrome);
  for (let k = 0; k < 5; k++) { const a = 2 * PI * k / 5 + PI / 2; cyl(part, [0.048 * Math.cos(a), 0.048 * Math.sin(a), 0.076], ax, 0.008, 0.012, M.chrome, 6); }
}
function finalize(part, creaseDeg) {
  const cosC = Math.cos((creaseDeg || 35) * PI / 180);
  const key = new Map(), weld = [], P = part.P;
  for (let i = 0; i < P.length / 3; i++) {
    const k = Math.round(P[3 * i] * 2e5) + ',' + Math.round(P[3 * i + 1] * 2e5) + ',' + Math.round(P[3 * i + 2] * 2e5);
    let w = key.get(k); if (w === undefined) { w = i; key.set(k, i); } weld.push(w);
  }
  const F = [];
  for (let t = 0; t < part.T.length; t += 4) {
    const v = [weld[part.T[t]], weld[part.T[t + 1]], weld[part.T[t + 2]]];
    if (v[0] === v[1] || v[1] === v[2] || v[0] === v[2]) continue;
    const a = part.pt(v[0]), b = part.pt(v[1]), c = part.pt(v[2]);
    const cr = cross(sub(b, a), sub(c, a)), l = len(cr);
    if (l < 1e-11) continue;
    F.push({ v, m: part.T[t + 3], n: [cr[0] / l, cr[1] / l, cr[2] / l], w: l });
  }
  const adj = new Map();
  F.forEach((f, fi) => f.v.forEach(v => { let a = adj.get(v); if (!a) adj.set(v, a = []); a.push(fi); }));
  const T = p => [-p[2], p[1], p[0]];
  const o = part.origin, pos = [], nor = [], vk = new Map(), groups = new Map();
  for (const f of F) {
    const tri = f.v.map(v => {
      const n = [0, 0, 0];
      for (const g of adj.get(v)) { const h = F[g]; if (dot(h.n, f.n) > cosC) { n[0] += h.n[0] * h.w; n[1] += h.n[1] * h.w; n[2] += h.n[2] * h.w; } }
      const nn = norm(n), k = v + ':' + Math.round(nn[0] * 1e3) + ',' + Math.round(nn[1] * 1e3) + ',' + Math.round(nn[2] * 1e3);
      let id = vk.get(k);
      if (id === undefined) {
        id = pos.length / 3; vk.set(k, id);
        pos.push(...T(sub(part.pt(v), o))); nor.push(...T(nn));
      }
      return id;
    });
    let g = groups.get(f.m); if (!g) groups.set(f.m, g = []); g.push(tri[0], tri[1], tri[2]);
  }
  return {
    name: part.name, translation: T(o),
    positions: new Float32Array(pos), normals: new Float32Array(nor),
    groups: [...groups.entries()].sort((a, b) => a[0] - b[0]).map(([m, idx]) => ({ material: m, indices: new Uint32Array(idx) })),
  };
}

function build(spec) {
  LITE = spec.lite === 2 ? 2 : spec.lite ? 1 : 0; setup(spec);
  const body = new Part('body'), trim = new Part('trim'), lights = new Part('lights'), interior = new Part('interior'), badges = new Part('badges');
  buildBody(body);
  buildCabin(body, interior);
  buildBumpers(trim);
  buildDetails(trim);
  buildFront(lights);
  buildRear(lights, badges);
  const STEER = [XS - 0.65, ytC(XS) + 0.06, -0.37];
  const steerP = new Part('steering_wheel', STEER);
  buildInterior(interior, steerP, STEER);
  const parts = [body, trim, lights, badges, interior, steerP].map(p => finalize(p, 35));
  const wp = new Part('wheel'); buildWheel(wp, S.rim);
  const wheel = finalize(wp, 35), kr = TIRE_R / 0.305, kw = S.tireW || 1;
  for (const w of WHEELS) for (const s of [1, -1]) {
    const flip = s < 0;
    const pos = new Float32Array(wheel.positions.length), nor = new Float32Array(wheel.normals.length);
    for (let i = 0; i < pos.length; i += 3) {
      const f = flip ? -1 : 1;
      pos[i] = f * wheel.positions[i] * kw; pos[i + 1] = wheel.positions[i + 1] * kr; pos[i + 2] = f * wheel.positions[i + 2] * kr;
      const n = [f * wheel.normals[i] / kw, wheel.normals[i + 1] / kr, f * wheel.normals[i + 2] / kr], l = Math.hypot(...n);
      nor[i] = n[0] / l; nor[i + 1] = n[1] / l; nor[i + 2] = n[2] / l;
    }
    const c = [w.x, TIRE_R, s * TRACK];
    parts.push({ name: (w.x > 0 ? 'wheel_front_' : 'wheel_rear_') + (s > 0 ? 'right' : 'left'), translation: [-c[2], c[1], c[0]], positions: pos, normals: nor, groups: wheel.groups, wheel: true });
  }
  let tris = 0; for (const p of parts) for (const g of p.groups) tris += g.indices.length / 3;
  return { materials: MATERIALS, parts, stats: { triangles: tris } };
}

// ---------------------------------------------------------------- the five models
const MODELS = {
  hatchback: { // "the Three" – 3-door hatchback
    xf: 1.93, xr: -1.90, w: 0.83, wheels: [1.22, -1.19], tr: 0.285, track: 0.70, tireW: 0.9, rim: 'disc',
    sill: 0.21, endF: 0.05, endR: 0.06, rPlan: 0.15, rTop: 0.06, rBot: 0.06, rShoulder: 0.06, crown: 0.018, crease: 0.76, tumble: 0.012, clad: 0.12,
    belt: [[-1.90, 0.91], [-1.6, 0.925], [-1.2, 0.93], [-0.4, 0.925], [0.62, 0.915], [1.0, 0.895], [1.5, 0.855], [1.93, 0.80]],
    cab: { xw: -1.86, xs: 0.62, h: 0.47, wb: 0.785, wr: 0.63,
      top: [[-1.86, 0.92], [-1.84, 1.0], [-1.78, 1.11], [-1.62, 1.24], [-1.40, 1.33], [-1.15, 1.38], [-0.8, 1.40], [-0.1, 1.40], [0.1, 1.39], [0.25, 1.34], [0.42, 1.21], [0.55, 1.07], [0.62, 0.925]],
      roof: [-1.08, 0.12], ws: [0.15, 0.6], rg: [-1.82, -1.12], win: [[-0.62, 0.52], [-1.3, -0.68]], wf: [0.115, 0.94], cpil: -1.34 },
    gaps: [['door', 0.66, 0.666], ['door', -0.664, -0.658]], hood: 0.648, trunk: null,
    tub: [-1.45, 0.55], tubW: 0.75, floor: 0.30, rearSeat: 1,
    bumpY: 0.40, bumpH: 0.1, bumpWrap: 0.42, bumpStrip: 'trim', rub: { y: 0.55, x0: -1.48, x1: 1.5 },
    front: { type: 'rect', y: 0.66, z: [0.54], hw: 0.17, hh: 0.065, panel: [0.75, 0.085], grille: { hw: 0.28, hh: 0.05, horiz: 4 }, amber: { y: 0.42, z: 0.62, hw: 0.06 } },
    rear: { type: 'corner', y: [0.6, 0.84], hw: 0.18, inset: 0.04, plateY: 0.66, emY: 0.80 },
    handles: [0.47], antenna: [-1.5, 0.7], mirror: 0.9, onePipe: 1,
  },
  coupe: { // "the Nine GT" – wedge sports coupé with pop-up lamps
    xf: 2.20, xr: -2.18, w: 0.885, wheels: [1.32, -1.30], tr: 0.30, archR: 0.028, archY: -0.005, track: 0.77, tireW: 1.2, rim: 'mesh',
    sill: 0.20, endF: 0.05, endR: 0.06, rPlan: 0.2, rTop: 0.05, rBot: 0.05, rShoulder: 0.05, crown: 0.012, crease: 0.62, tumble: 0.016, clad: 0.13,
    belt: [[-2.18, 0.88], [-1.95, 0.90], [-1.5, 0.895], [-0.8, 0.865], [0.0, 0.83], [0.55, 0.80], [1.2, 0.745], [1.8, 0.69], [2.2, 0.62]],
    cab: { xw: -1.92, xs: 0.55, h: 0.36, wb: 0.84, wr: 0.6,
      top: [[-1.92, 0.905], [-1.6, 1.0], [-1.25, 1.09], [-0.95, 1.15], [-0.6, 1.185], [-0.25, 1.195], [0.0, 1.19], [0.15, 1.16], [0.3, 1.06], [0.45, 0.93], [0.55, 0.815]],
      roof: [-0.8, 0.08], ws: [0.11, 0.53], rg: [-1.88, -0.84], win: [[-0.33, 0.44], [-0.98, -0.39]], wf: [0.13, 0.92], cpil: -1.02 },
    gaps: [['door', 0.6, 0.606], ['door', -0.53, -0.524]], hood: 0.59, trunk: -1.96,
    popup: { x0: 1.62, x1: 1.98, z0: 0.42, z1: 0.8 },
    tub: [-1.25, 0.5], tubW: 0.78, floor: 0.27, rearSeat: 0, seatDy: -0.13,
    bumpY: 0.36, bumpH: 0.1, bumpWrap: 0.5, bumpStrip: null, rub: null,
    front: { type: 'popup', y: 0.5, slot: { y: 0.47, z: 0.5, hw: 0.2, hh: 0.035 }, emY: 0.56, emX: -0.04 },
    rear: { type: 'band', y: [0.66, 0.8], wrapR: 0.16, bands: 4, mid: 0.22, plateY: 0.48, emY: 0.84 },
    handles: [0.35], spoiler: [-2.07, 0.88, 0.78], louvers: null, twinPipe: 1,
  },
  pickup: { // "the Four" – regular-cab pickup
    xf: 2.55, xr: -2.55, w: 0.90, wheels: [1.62, -1.52], tr: 0.36, track: 0.78, tireW: 1.1, rim: 'five',
    sill: 0.40, endF: 0.06, endR: 0.05, rPlan: 0.1, rTop: 0.05, rBot: 0.05, rShoulder: 0.045, crown: 0.01, crease: 0.93, tumble: 0.008, clad: 0.1,
    belt: [[-2.55, 1.08], [-1.0, 1.10], [0.8, 1.11], [1.3, 1.10], [2.0, 1.075], [2.55, 1.04]],
    cab: { xw: -0.74, xs: 0.97, h: 0.66, wb: 0.865, wr: 0.79,
      top: [[-0.74, 1.115], [-0.735, 1.4], [-0.725, 1.62], [-0.71, 1.74], [-0.66, 1.79], [-0.5, 1.80], [0.15, 1.80], [0.3, 1.785], [0.45, 1.70], [0.65, 1.50], [0.85, 1.27], [0.97, 1.12]],
      roof: [-0.66, 0.28], ws: [0.32, 0.95], rg: [-0.732, -0.712], win: [[-0.6, 0.62]], wf: [0.17, 0.93], cpil: -0.64 },
    gaps: [['door', 0.93, 0.936], ['door', -0.636, -0.63]], hood: 0.985, trunk: null,
    bed: { r: -2.47, f: -0.82, w: 0.82, floor: 0.66 },
    tub: [-0.70, 0.9], tubW: 0.8, floor: 0.48, rearSeat: 0,
    bumpY: 0.52, bumpH: 0.09, bumpWrap: 0.25, bumpMat: 'chrome', bumpStrip: null, rub: null,
    front: { type: 'rect', y: 0.86, z: [0.66], hw: 0.15, hh: 0.075, panel: [0.86, 0.105], grille: { hw: 0.44, hh: 0.09, vert: 9 }, amber: { y: 0.71, z: 0.66, hw: 0.12, dx: -0.06 } },
    rear: { type: 'corner', y: [0.7, 1.0], hw: 0.07, inset: 0.03, plateY: 0.66, segs: [[0, 0.7, M.tailred], [0.7, 1, M.reverse]] },
    handles: [0.78], antenna: [1.1, -0.84], sportbar: [-0.95, 1.1, 1.62, 0.75], mirror: 1.3, onePipe: 1, step: 0,
  },
  wagon: { // "the Six Estate" – woody station wagon
    xf: 2.40, xr: -2.42, w: 0.885, wheels: [1.45, -1.42], tr: 0.305, track: 0.75, tireW: 1, rim: 'disc',
    sill: 0.20, endF: 0.06, endR: 0.06, rPlan: 0.16, rTop: 0.07, rBot: 0.06, rShoulder: 0.07, crown: 0.02, crease: 0.77, tumble: 0.012, clad: 0.13,
    belt: [[-2.42, 0.935], [-2.0, 0.955], [-1.0, 0.96], [0.0, 0.945], [0.95, 0.93], [1.3, 0.915], [1.8, 0.88], [2.2, 0.845], [2.4, 0.83]],
    cab: { xw: -2.38, xs: 0.95, h: 0.47, wb: 0.835, wr: 0.67,
      top: [[-2.38, 0.94], [-2.355, 1.15], [-2.32, 1.33], [-2.24, 1.405], [-2.0, 1.425], [-1.0, 1.43], [-0.3, 1.43], [0.0, 1.425], [0.18, 1.40], [0.32, 1.355], [0.55, 1.24], [0.80, 1.10], [0.95, 1.0]],
      roof: [-2.15, 0.15], ws: [0.18, 0.93], rg: [-2.36, -2.19], win: [[-0.055, 0.74], [-0.80, -0.135], [-2.05, -0.88]], wf: [0.115, 0.94], cpil: -2.1 },
    gaps: [['door', 0.93, 0.936], ['door', -0.094, -0.088], ['door', -0.88, -0.874]], hood: 0.985, trunk: null,
    wood: { y: [0.42, 0.74], x: [-2.2, 1.95] },
    tub: [-2.25, 0.9], tubW: 0.8, floor: 0.30, rearSeat: 1,
    bumpY: 0.40, bumpH: 0.105, bumpWrap: 0.56, bumpMat: 'chrome', bumpStrip: 'trim', rub: null,
    front: { type: 'quad', y: 0.64, z: [0.58, 0.40], hw: 0.08, hh: 0.065, panel: [0.75, 0.1], grille: { hw: 0.3, hh: 0.075, vert: 13 }, amber: { y: 0.45, z: 0.6, hw: 0.08 } },
    rear: { type: 'corner', y: [0.52, 0.9], hw: 0.11, inset: 0.035, plateY: 0.66, emY: 0.85 },
    handles: [0.02, -0.74], rails: [-2.2, -0.2], antenna: [1.95, 0.78],
  },
  offroader: { // "the Eleven" – boxy 4x4
    xf: 2.12, xr: -2.10, w: 0.90, wheels: [1.36, -1.30], tr: 0.39, track: 0.79, tireW: 1.25, rim: 'steel',
    sill: 0.50, endF: 0.03, endR: 0.03, rPlan: 0.06, rTop: 0.04, rBot: 0.04, rShoulder: 0.035, crown: 0.008, crease: 1.03, tumble: 0.006, clad: 0.17,
    belt: [[-2.10, 1.16], [0.0, 1.17], [1.0, 1.165], [1.8, 1.14], [2.12, 1.12]],
    cab: { xw: -2.07, xs: 0.98, h: 0.72, wb: 0.87, wr: 0.83,
      top: [[-2.07, 1.175], [-2.068, 1.45], [-2.064, 1.75], [-2.05, 1.86], [-1.98, 1.90], [0.2, 1.905], [0.45, 1.895], [0.6, 1.83], [0.8, 1.55], [0.98, 1.18]],
      roof: [-1.97, 0.44], ws: [0.6, 0.96], rg: [-2.066, -2.052], win: [[-0.05, 0.80], [-0.90, -0.13], [-1.92, -0.98]], wf: [0.1, 0.93], cpil: -1.96 },
    gaps: [['door', 0.9, 0.906], ['door', -0.09, -0.084], ['door', -0.94, -0.934]], hood: 1.0, trunk: null,
    tub: [-1.95, 0.92], tubW: 0.82, floor: 0.58, rearSeat: 1,
    bumpY: 0.6, bumpH: 0.075, bumpWrap: 0.2, bumpMat: 'charcoal', bumpStrip: null, rub: null,
    front: { type: 'round', y: 0.93, z: [0.62], r: 0.095, panel: [0.86, 0.13], grille: { hw: 0.4, hh: 0.11, vert: 11, horiz: 0, frame: M.charcoal }, amber: { y: 0.76, z: 0.66, hw: 0.06, dx: -0.062 } },
    rear: { type: 'corner', y: [0.74, 1.04], hw: 0.06, inset: 0.025, plateY: 0.72 },
    handles: [0.76, -0.25], rails: [-1.9, 0.35], rack: 5, railMat: 'charcoal', spare: [1.1, 0.37], flares: 1, step: 1, mirror: 1.2, onePipe: 1,
    bullbar: [0.62, 0.98, 0.55],
  },
};

const api = { build, MATERIALS, MODELS };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.FamGen = api;
})(typeof self !== 'undefined' ? self : this);
