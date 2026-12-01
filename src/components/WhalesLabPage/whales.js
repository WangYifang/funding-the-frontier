/* eslint-disable */
/* ======================================================================================
   WHALES Lab — the mark engine and the opening animation (鹏 → 鲲 → W → 星河).
   Ported from WHALES_Lab_Homepage.html (v16, lab-logo-sketches/v16-homepage). The engine
   below is that page's first <script>, verbatim except that two declarations it overrode
   later are commented out (an ES module may not declare a function twice).
   ====================================================================================== */
const r2 = n => +(+n).toFixed(2);
const pt = p => r2(p[0]) + ' ' + r2(p[1]);
const PL = (pts, close) => 'M' + pts.map(pt).join('L') + (close ? 'Z' : '');
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]], add = (a, b) => [a[0] + b[0], a[1] + b[1]], mul = (a, k) => [a[0] * k, a[1] * k];
const len = a => Math.hypot(a[0], a[1]); const nrm = a => mul(a, 1 / (len(a) || 1));
const dot = (a, b) => a[0] * b[0] + a[1] * b[1], crs = (a, b) => a[0] * b[1] - a[1] * b[0];
const rot = (a, th) => [a[0] * Math.cos(th) - a[1] * Math.sin(th), a[0] * Math.sin(th) + a[1] * Math.cos(th)];
const lerp = (a, b, t) => a + (b - a) * t, lerpP = (p, q, t) => [lerp(p[0], q[0], t), lerp(p[1], q[1], t)];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const easeOut = t => 1 - Math.pow(1 - t, 3), easeIn = t => t * t * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const D2R = Math.PI / 180;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const arcPt = (c, r, deg) => [c[0] + r * Math.cos(deg * D2R), c[1] + r * Math.sin(deg * D2R)];
const circPath = (cx, cy, r) => `M${r2(cx - r)} ${r2(cy)}a${r2(r)} ${r2(r)} 0 1 0 ${r2(2 * r)} 0a${r2(r)} ${r2(r)} 0 1 0 ${r2(-2 * r)} 0Z`;
const rectPath = (x, y, w, h) => `M${r2(x)} ${r2(y)}H${r2(x + w)}V${r2(y + h)}H${r2(x)}Z`;
const S = (d, w, c = 'ink', o = {}) => Object.assign({ k: 's', d, w, c }, o);
const F = (d, c = 'ink', o = {}) => Object.assign({ k: 'f', d, c }, o);
const O = (x, y, r, c = 'ink', o = {}) => Object.assign({ k: 'o', x, y, r, c }, o);
const CL = (d, ops, o = {}) => Object.assign({ k: 'clip', d, ops }, o);
const Gp = (ops, o = {}) => Object.assign({ k: 'g', ops }, o);
const capClip = (w, ops, y0 = 0, y1 = 100) => CL(`M-60 ${y0}H${r2(w + 60)}V${y1}H-60Z`, ops);
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
function distSeg(p, a, b) { const ab = sub(b, a), t = clamp(dot(sub(p, a), ab) / dot(ab, ab), 0, 1); return len(sub(p, add(a, mul(ab, t)))); }
function distPoly(p, pts) { let d = 1e9; for (let i = 0; i < pts.length - 1; i++) d = Math.min(d, distSeg(p, pts[i], pts[i + 1])); return d; }
const hex2rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const mixHex = (a, b, t) => { const A = hex2rgb(a), B = hex2rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const rgba = (h, a) => { const [r, g, b] = hex2rgb(h); return `rgba(${r},${g},${b},${r2(a)})`; };
function catmull(P, n = 48) {
  const Q = [P[0], ...P, P[P.length - 1]], out = [];
  for (let i = 1; i < Q.length - 2; i++) {
    const p0 = Q[i - 1], p1 = Q[i], p2 = Q[i + 1], p3 = Q[i + 2];
    for (let j = 0; j < n; j++) {
      const t = j / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map(k => .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)));
    }
  }
  out.push(P[P.length - 1]);
  return out;
}
const hsh = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
function arcLen(P) { const c = [0]; for (let i = 1; i < P.length; i++) c.push(c[i - 1] + len(sub(P[i], P[i - 1]))); return c; }
const GF = (d, x0, x1, stops, o = {}) => Object.assign({ k: 'gf', d, x0, x1, stops }, o);
const WH = { n: 20, j0: -6, step: 4.1, lw: 1.5, S: 1.18, X0: 14, Y0: 8 }; // S: px → cap units (tip on the cap line, belly on the baseline)
// the flow: one base curve (y offset vs x), copied vertically every `step` px — the designer's duplicate-and-nudge construction.
// flat along the head, sliding down through the back, levelling under the notch, then sweeping up the tail and turning vertical at the tip.
const FLOW0 = [[8, 0], [30, 0], [46, 0], [56, 3.5], [66, 7], [76, 10.5], [86, 14], [92, 15.5], [98, 15.5], [104, 15], [110, 13], [116, 9], [122, 3], [127, -5], [129, -12], [130.5, -22], [131, -30], [131.3, -42]];
const FLOW_Y = 40; // line j=0 passes through (28, 40)
// the tail is a fan: between its top line (j = -3) and bottom line (j = 4) the lines converge to the tip
const TAIL_T = [[100, 44.5], [104, 43.5], [108, 42.5], [112, 40.5], [116, 38.5], [120, 36], [124, 33], [127, 29], [129, 22], [130.5, 13], [131, 8], [131.3, 2]];
const TAIL_B = [[100, 73.5], [104, 72], [108, 70.5], [112, 66], [116, 61], [120, 55], [124, 48], [127, 42], [129, 36], [130.5, 27], [131, 20], [131.3, 12]];
const TAIL_JT = -3, TAIL_JB = 4;
const TAIL_TS = catmull(TAIL_T, 6), TAIL_BS = catmull(TAIL_B, 6); // smooth versions
function yAtX(P, x) { if (x <= P[0][0]) return P[0][1]; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (x >= a[0] && x <= b[0]) return a[1] + (x - a[0]) / (b[0] - a[0] || 1) * (b[1] - a[1]); } return P[P.length - 1][1]; }
const bell = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
// the W, as a displacement of the flow (k × this): head lifts, first valley dips, hump lifts, notch dips
const wFlow = (x, k) => k * (-13 * bell(x, 16, 15) + 6 * bell(x, 50, 15) - 13 * bell(x, 85, 13) + 8 * bell(x, 102, 9));
// silhouette as a closed polygon [x, y, σ] (σ = edge softness in px), k = 0 as traced, k = 1 with a W top edge
const SIL0 = [[14.5, 45, 2], [15.5, 40.5, 2], [18.5, 37.8, 2.5], [25, 37.5, 3], [32, 39.5, 3.5], [40, 43, 4], [48, 45.5, 5], [58, 46, 6], [68, 45, 6.5], [78, 44, 7], [88, 44.5, 7], [93, 43.5, 6],
  [88, 47.5, 7], [78, 50.5, 6], [68, 54, 5], [65.5, 59, 4], [65.5, 63.5, 1.5], [80, 68, 1.5], [96, 71.5, 1.5], [100.5, 71.5, 1.5],
  [100.5, 56, 1.8], [102, 50, 2], [105, 46, 2.5], [109, 41, 3], [115, 35, 3.5], [121, 28, 4], [126, 19, 4], [130, 9, 4], [131, 7, 3],
  [131.3, 20, 3], [130.5, 32, 3], [128.5, 43, 3], [124.5, 50, 3], [120, 57, 3], [116, 63, 3], [112, 66, 3], [108, 70, 3.5], [104, 72.5, 3.5], [100, 75, 3.5], [96, 77, 3.5], [92, 78.5, 3.5], [88, 80, 3.5], [84, 80.5, 3.5], [80, 82, 3.5], [76, 84, 3.5], [72, 87.5, 3.5], [68, 91.5, 3.5], [64, 93, 3.5],
  [60, 91, 3.5], [56, 88, 3.5], [52, 84, 3.5], [48, 82, 3.5], [44, 81, 3.5], [40, 78.5, 3], [36, 77, 3], [32, 73, 3], [28, 69, 3], [24, 62, 3], [20, 57, 2.5], [16, 50, 2]];
// k = 1 (round 15.2): the head keeps the whale's soft-pointed snout (a full, round head whose tip points up-left — the shape the
// k ≈ .5 blend had), lifted to be the W's left apex; the dorsal fin becomes a full rounded hump (apex at index 11 = the fin tip, 12–19 = its right flank down into the notch).
const SIL1 = [[11.5, 33, 2], [11.5, 25.5, 2], [13.5, 19, 2.5], [17.5, 15, 2.5], [24, 16, 3], [31, 21.5, 4], [38, 33, 5], [44.5, 51, 6], [50.5, 70, 5], [58, 55, 6], [68, 35, 6], [78, 17, 5],
  [84, 18, 5], [90, 27, 5], [95, 41, 4], [99, 56, 2.5], [101, 65, 1.5], [102.3, 71, 1.5], [103, 74, 1.5], [103.4, 74, 1.5],
  [104.5, 59, 1.8], [104.5, 51, 2], [105, 46, 2.5], [109, 41, 3], [115, 35, 3.5], [121, 28, 4], [126, 19, 4], [130, 9, 4], [131, 7, 3],
  [131.3, 20, 3], [130.5, 32, 3], [128.5, 43, 3], [124.5, 50, 3], [120, 57, 3], [116, 63, 3], [112, 67, 3], [108, 72, 3.5], [104, 78, 3.5], [100, 84, 3.5], [96, 88, 3.5], [92, 90, 3.5], [88, 90, 3.5], [84, 89, 3.5], [80, 87.5, 3.5], [76, 87, 3.5], [72, 88.5, 3.5], [68, 91.5, 3.5], [64, 93, 3.5],
  [60, 91, 3.5], [56, 88, 3.5], [52, 84, 3.5], [48, 82, 3.5], [44, 81, 3.5], [40, 78.5, 3], [36, 77, 3], [32, 72, 3], [27, 66, 3], [21.5, 58, 3], [16.5, 49, 2.5], [13, 41, 2]];
// mid-way keyframe (k = .5) for the hump: a straight blend of the swept-back fin and the upright hump passes through a needle-thin
// spike with a vertical back (the fin's underside swings like a door), which the arc fit then crosses. These vertices instead follow a
// quadratic path through the positions below, so the fin thickens into a rounded hump whose flank already leans toward the notch.
const SILM = { 9: [67.5, 50, 6.5], 10: [77, 40, 6.5], 11: [85.5, 30, 5.5], 12: [90, 30.5, 6], 13: [92.5, 38.5, 5.5], 14: [91.5, 48, 4.5], 15: [91, 57, 3.2], 16: [91.5, 63.5, 1.5], 17: [95.5, 68.5, 1.5], 18: [100, 72, 1.5], 19: [102, 72.5, 1.5], 20: [102.5, 57.5, 1.8] };
// vertex i at k: linear SIL0 → SIL1, or the quadratic through SILM[i] (which reduces to the same line when SILM[i] is the midpoint)
function silAt(i, k) {
  const p = SIL0[i], q = SIL1[i], m = SILM[i];
  if (!m) return [lerp(p[0], q[0], k), lerp(p[1], q[1], k), lerp(p[2], q[2], k)];
  const u = 1 - k, w0 = u * u, w1 = 2 * u * k, w2 = k * k;
  return [0, 1, 2].map(c => w0 * p[c] + w1 * (2 * m[c] - (p[c] + q[c]) / 2) + w2 * q[c]);
}
if (SIL0.length !== SIL1.length) console.warn('silhouette point counts differ', SIL0.length, SIL1.length);

const sm = (a, b, x) => sstep(a, b, x);
function distSegP(p, a, b) { const ab = sub(b, a), t = clamp(dot(sub(p, a), ab) / (dot(ab, ab) || 1), 0, 1); return len(sub(p, add(a, mul(ab, t)))); }
function inPolyXY(p, P) { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const a = P[i], b = P[j]; if (((a[1] > p[1]) !== (b[1] > p[1])) && (p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0])) c = !c; } return c; }
// signed distance (inside > 0) and local softness to a silhouette polygon
function silSDF(S, p) {
  let best = 1e18, sig = 3; const px = p[0], py = p[1], n = S.length;
  for (let i = 0; i < n; i++) {
    const a = S[i], b = S[(i + 1) % n]; const abx = b[0] - a[0], aby = b[1] - a[1];
    let t = ((px - a[0]) * abx + (py - a[1]) * aby) / (abx * abx + aby * aby || 1); t = t < 0 ? 0 : t > 1 ? 1 : t;
    const dx = px - (a[0] + abx * t), dy = py - (a[1] + aby * t), d2 = dx * dx + dy * dy;
    if (d2 < best) { best = d2; sig = (a[2] + b[2]) / 2; }
  }
  const d = Math.sqrt(best);
  return { d: inPolyXY(p, S) ? d : -d, sig };
}
/* ---------- arc chain: the silhouette rebuilt from circular arcs and tangent lines (a biarc spline through key vertices) ----------
   Every curved stretch of the outline is then an arc of a circle that can be drawn on the construction sheet, and the outline
   follows those circles exactly. Key vertices are a subset of the traced silhouette; tangents come from the smoothed outline. */
const KEY_IDX = [0, 3, 5, 6, 7, 8, 9, 10, 11, 13, 15, 16, 18, 19, 21, 24, 27, 28, 30, 33, 36, 39, 43, 47, 51, 55, 58];
const ARC_DEV = 1.1; // px: a single arc must also stay this close to the traced outline
const ARC_TOL = 9 * Math.PI / 180; // a single arc is accepted when its end tangent is within this angle of the wanted one
// one arc: from P0 with tangent T0 through J (circle tangent to T0 at P0 passing through J); null → straight segment
function arcFrom(P0, T0, J) {
  const N0 = [-T0[1], T0[0]], d = sub(J, P0), den = 2 * dot(N0, d);
  if (Math.abs(den) < 1e-6 * (dot(d, d) + 1e-9) || len(d) < 1e-6) return { line: true, a: P0, b: J };
  const sgn = Math.sign(den), sv = dot(d, d) / den, c = add(P0, mul(N0, sv)), r = Math.abs(sv);
  const a0 = Math.atan2(P0[1] - c[1], P0[0] - c[0]), a1 = Math.atan2(J[1] - c[1], J[0] - c[0]);
  // sweep direction: positive (counter-clockwise in y-down screen space means increasing angle) when the centre is to the left of T0
  const ccw = sgn > 0; let da = a1 - a0; if (ccw && da < 0) da += Math.PI * 2; if (!ccw && da > 0) da -= Math.PI * 2;
  return { line: false, c, r, a0, da, a: P0, b: J };
}
// biarc from (P0,T0) to (P1,T1): equal tangent-length construction
function biarc(P0, T0, P1, T1) {
  const V = sub(P1, P0), tt = dot(T0, T1), a = -2 * (1 - tt), b = -2 * dot(V, add(T0, T1)), c = dot(V, V);
  let L;
  if (Math.abs(a) < 1e-9) L = c / -b; else { const disc = b * b - 4 * a * c; const q = Math.sqrt(Math.max(0, disc)); const L1 = (-b + q) / (2 * a), L2 = (-b - q) / (2 * a); L = Math.max(L1, L2) > 0 ? (L1 > 0 && L2 > 0 ? Math.min(L1, L2) : Math.max(L1, L2)) : len(V) / 2; }
  if (!(L > 0) || !isFinite(L)) L = len(V) / 2;
  const C0 = add(P0, mul(T0, L)), C1 = sub(P1, mul(T1, L)), J = lerpP(C0, C1, .5);
  const A1 = arcFrom(P0, T0, J);
  const A2r = arcFrom(P1, mul(T1, -1), J); // second arc built backwards from P1, then reversed
  const A2 = A2r.line ? { line: true, a: J, b: P1 } : { line: false, c: A2r.c, r: A2r.r, a0: A2r.a0 + A2r.da, da: -A2r.da, a: J, b: P1 };
  return [A1, A2];
}
function sampleArc(A, step = 2.2) {
  if (A.line) { const n = Math.max(1, Math.ceil(len(sub(A.b, A.a)) / step)); return Array.from({ length: n }, (_, i) => lerpP(A.a, A.b, i / n)); }
  const n = Math.max(2, Math.ceil(Math.abs(A.da) * A.r / step));
  return Array.from({ length: n }, (_, i) => { const t = A.a0 + A.da * i / n; return [A.c[0] + A.r * Math.cos(t), A.c[1] + A.r * Math.sin(t)]; });
}
// greedy tangent-continuous arc fitting: each arc starts with the previous arc's end tangent and runs as far along the
// traced outline as it can while staying within `eps` px of it. Starts at the tail tip (a true corner), so the chain closes there.
const ARC_EPS = 1.8;
function arcEndTangent(A) { if (A.line) return nrm(sub(A.b, A.a)); const ang = A.a0 + A.da; return mul([-Math.sin(ang), Math.cos(ang)], A.da > 0 ? 1 : -1); }
function arcDeviation(A, pts) {
  // max distance of outline points (between the arc's ends) from the arc
  let w = 0;
  for (const p of pts) {
    let d;
    if (A.line) d = distSegP(p, A.a, A.b);
    else { const ang = Math.atan2(p[1] - A.c[1], p[0] - A.c[0]); let rel = ang - A.a0; if (A.da > 0) { while (rel < 0) rel += Math.PI * 2; while (rel > Math.PI * 2) rel -= Math.PI * 2; } else { while (rel > 0) rel -= Math.PI * 2; while (rel < -Math.PI * 2) rel += Math.PI * 2; }
      d = Math.abs(rel) <= Math.abs(A.da) ? Math.abs(len(sub(p, A.c)) - A.r) : Math.min(len(sub(p, A.a)), len(sub(p, A.b))); }
    if (d > w) w = d;
  }
  return w;
}
function polyDev(samples, ref) { let w = 0; for (const p of samples) { let best = 1e9; for (let j = 0; j < ref.length - 1; j++) { const d = distSegP(p, ref[j], ref[j + 1]); if (d < best) best = d; } if (best > w) w = best; } return w; }
function arcChain(sil, eps = ARC_EPS, startVertex = 28) {
  const n = sil.length, per = 4;
  const sm = catmull([...sil.map(p => [p[0], p[1]]), [sil[0][0], sil[0][1]]], per); sm.pop(); // closed outline, `per` samples per edge
  const M = sm.length, sg = i => { const v = Math.floor(i / per) % n, t = (i % per) / per; return lerp(sil[v][2], sil[(v + 1) % n][2], t); };
  const start = startVertex * per;
  const at = i => sm[(start + i) % M];
  const tanAt = i => nrm(sub(at(i + 1), at(i - 1)));
  let T = nrm(sub(at(1), at(0))); // leave the corner along the outline
  const arcs = []; let i = 0;
  while (i < M) {
    let best = null, bestE = Math.min(M, i + 2);
    for (let e = i + 2; e <= M; e += 1) {
      const ref = []; for (let j = i; j <= e; j++) ref.push(at(j));
      const Te = e === M ? nrm(sub(at(M), at(M - 1))) : tanAt(e);
      // single arc first
      const one = arcFrom(at(i), T, at(e));
      let cand = null;
      if (!(!one.line && Math.abs(one.da) > 2.9) && polyDev(sampleArc(one, 1.2), ref) <= eps && Math.acos(clamp(dot(arcEndTangent(one), Te), -1, 1)) < 6 * D2R) cand = [one];
      else { const [a1, a2] = biarc(at(i), T, at(e), Te); if (!(Math.abs(a1.da || 0) > 2.9 || Math.abs(a2.da || 0) > 2.9) && polyDev([...sampleArc(a1, 1.2), ...sampleArc(a2, 1.2)], ref) <= eps) cand = [a1, a2]; }
      if (!cand) { if (best) break; else continue; }
      best = cand; bestE = e;
    }
    if (!best) { best = [arcFrom(at(i), T, at(Math.min(M, i + 1)))]; bestE = Math.min(M, i + 1); }
    const s0 = sg(start + i), s1 = sg(start + bestE), sm2 = (s0 + s1) / 2;
    if (best.length === 1) Object.assign(best[0], { sig0: s0, sig1: s1 }); else { Object.assign(best[0], { sig0: s0, sig1: sm2 }); Object.assign(best[1], { sig0: sm2, sig1: s1 }); }
    arcs.push(...best); T = arcEndTangent(best[best.length - 1]); i = bestE;
  }
  const poly = [];
  for (const A of arcs) { const pts = sampleArc(A, 3); pts.forEach((p, q) => poly.push([p[0], p[1], lerp(A.sig0, A.sig1, q / pts.length)])); }
  return { arcs, poly };
}
// exact SVG path of the chain (arcs as A commands)
function arcChainPath(arcs) {
  let d = 'M' + pt(arcs[0].a);
  for (const A of arcs) { if (A.line) d += 'L' + pt(A.b); else d += `A${r2(A.r)} ${r2(A.r)} 0 ${Math.abs(A.da) > Math.PI ? 1 : 0} ${A.da > 0 ? 1 : 0} ${pt(A.b)}`; }
  return d + 'Z';
}
const _wgCache = new Map();
function whaleGeo(k) {
  const key = r2(k); if (_wgCache.has(key)) return _wgCache.get(key);
  const sil0 = SIL0.map((p, i) => silAt(i, k));
  const chain = arcChain(sil0, ARC_EPS);
  const base = catmull(FLOW0, 10); // samples: [x, body flow offset]
  const g = { k, sil: chain.poly, sil0, arcs: chain.arcs, base, tip: [131, 7], xMin: Math.min(...sil0.map(p => p[0])), xMax: 131.3 };
  _wgCache.set(key, g); return g;
}
/* visibility of a point: soft-edged silhouette, plus the tip thinning out */
function whaleVis(g, x, y) {
  // coarse test on the traced polygon first: far from any edge the answer is 0 or 1
  const c = silSDF(g.sil0, [x, y]);
  let v;
  if (Math.abs(c.d) > 11) v = c.d > 0 ? 1 : 0;
  else { const { d, sig } = silSDF(g.sil, [x, y]); v = sm(-sig * .2, sig * .8, d); } // the fade straddles the edge: slightly outside still shows a thin trace
  v *= lerp(1, .18, sm(g.xMax - 13, g.xMax - 2, x));
  return v;
}
// y of line j at x: vertical copies through the body, blending into the converging tail fan, plus the W displacement
function flowY(g, x, y0, j, step) {
  const body = y0 + FLOW_Y + step * j;
  const b = sm(94, 116, x);
  let y = body;
  if (b > 0) { const t = yAtX(TAIL_TS, x), bt = yAtX(TAIL_BS, x); const fan = t + (bt - t) * (j - TAIL_JT) / (TAIL_JB - TAIL_JT); y = lerp(body, fan, b); }
  return y + wFlow(x, g.k);
}
const _wlCache = new Map();
function whaleLines(k, n = WH.n, step = WH.step) {
  const key = r2(k) + ':' + n + ':' + step; if (_wlCache.has(key)) return _wlCache.get(key);
  const g = whaleGeo(k), L = [];
  for (let q = 0; q < n; q++) {
    const j = WH.j0 + q, pts = [];
    g.base.forEach(([x, y]) => { const yy = flowY(g, x, y, j, step); const v = whaleVis(g, x, yy); pts.push([x, yy, v]); });
    if (pts.some(p => p[2] > .03)) L.push({ i: q, j, u: clamp((yy0(pts) - 38) / 56, 0, 1), pts });
  }
  _wlCache.set(key, L); return L;
}
// representative y of a line (its mean visible y), for the colour ramp
function yy0(pts) { let s = 0, w = 0; pts.forEach(p => { s += p[1] * p[2]; w += p[2]; }); return w ? s / w : pts[0][1]; }
function whaleExtent(k) { const g = whaleGeo(k); return { x0: Math.min(...g.sil0.map(p => p[0])), x1: g.xMax, y0: Math.min(...g.sil0.map(p => p[1])), y1: Math.max(...g.sil0.map(p => p[1])) }; }
const WH_TH = {
  light: { ramp: [[14, '#2F6194'], [48, '#4683B3'], [78, '#36679A'], [104, '#23487B'], [131, '#1B3A66']], low: '#A9D6E6', lowMix: .62, bg: '#FFFFFF', ink: '#1F3558' },
  dark: { ramp: [[14, '#FFFFFF'], [48, '#F3F8FC'], [78, '#DCE9F5'], [104, '#B5D0EC'], [131, '#8FB5E0']], low: '#B6D0EC', lowMix: .4, bg: '#0E1531', ink: '#E8ECF2' },
  mono: { ramp: [[14, '#111111'], [131, '#111111']], low: '#111111', lowMix: 0, bg: '#FFFFFF', ink: '#111111' },
  rev: { ramp: [[14, '#FFFFFF'], [131, '#FFFFFF']], low: '#FFFFFF', lowMix: 0, bg: '#111111', ink: '#FFFFFF' },
};
function rampAt(ramp, x) { if (x <= ramp[0][0]) return ramp[0][1]; for (let i = 0; i < ramp.length - 1; i++) { const a = ramp[i], b = ramp[i + 1]; if (x >= a[0] && x <= b[0]) return mixHex(a[1], b[1], (x - a[0]) / (b[0] - a[0])); } return ramp[ramp.length - 1][1]; }
function whaleCol(th, x, u) { return mixHex(rampAt(th.ramp, x), th.low, th.lowMix * u); }
// edge lines are fainter: the top line and the lowest visible lines read as a soft boundary, not a hard rule
const edgeFade = () => 1;
function ribbon(run, hw) {
  const n = run.length; if (n < 2) return null;
  const up = [], dn = [];
  for (let j = 0; j < n; j++) {
    const a = run[Math.max(0, j - 1)], b = run[Math.min(n - 1, j + 1)], d = nrm([b[0] - a[0], b[1] - a[1]]), nn = [-d[1], d[0]], h = hw(run[j], j);
    up.push([run[j][0] + nn[0] * h, run[j][1] + nn[1] * h]); dn.push([run[j][0] - nn[0] * h, run[j][1] - nn[1] * h]);
  }
  return PL([...up, ...dn.reverse()], true);
}
function thinStops(run, f, maxN = 22) {
  // gradient stops along x for a run: [t, colour, alpha]; a stop wherever the alpha changes noticeably
  const x0 = run[0][0], x1 = run[run.length - 1][0], span = Math.max(.01, x1 - x0), out = [], stride = Math.max(4, Math.floor(run.length / 8));
  let last = -1, lastV = -9;
  for (let j = 0; j < run.length; j++) {
    const p = run[j], v = p[2];
    if (j === 0 || j === run.length - 1 || Math.abs(v - lastV) > .09 || j - last >= stride) { out.push([(p[0] - x0) / span, ...f(p, j)]); last = j; lastV = v; }
  }
  if (out.length > maxN) { const keep = [out[0]]; const st = (out.length - 2) / (maxN - 2); for (let q = 1; q < maxN - 1; q++) keep.push(out[Math.round(1 + q * st)]); keep.push(out[out.length - 1]); return { x0, x1, stops: keep }; }
  return { x0, x1, stops: out };
}
/* texture: 'lines' | 'morph' (lines → particles toward the tail) | 'particles'
   o: T (time), prog (reveal 0..1 by x), shift (particle flow), wobble, lw, dotScale, noSpray, spray(i,q), seed */
function renderWhale(k, texture, themeName, o = {}) {
  const th = WH_TH[themeName] || WH_TH.light, mono = themeName === 'mono' || themeName === 'rev';
  const g = whaleGeo(k), L = whaleLines(k, o.n || WH.n, o.step || WH.step), ops = [];
  const lw = o.lw || WH.lw, prog = o.prog ?? 1, T = o.T ?? 0;
  const xCut = g.xMin + (g.xMax - g.xMin + 6) * prog;
  const colAt = (x, u) => mono ? th.ramp[0][1] : whaleCol(th, x, u);
  const morphM = x => sm(76, 106, x);         // lines → particles (morph)
  const wob = o.wobble ? (x, i) => Math.sin(T * 1.25 + x * .11 + i * .55) * o.wobble : null;
  L.forEach(l => {
    const ef = 1, i = l.i;
    const P = l.pts.map(p => [p[0], p[1] + (wob ? wob(p[0], i) : 0), p[2] * sm(xCut, xCut - 6, p[0])]);
    // --- lines ---
    if (texture === 'lines' || texture === 'morph') {
      const lineA = texture === 'morph' ? (x => 1 - morphM(x)) : (() => 1);
      let run = [];
      const flush = () => {
        if (run.length > 2) {
          const d = ribbon(run, p => lw / 2 * (.08 + .92 * Math.pow(p[2], .7)));
          const gs = thinStops(run, p => [colAt(p[0], l.u), clamp(p[2] * ef * lineA(p[0]), 0, 1)]);
          if (d && gs.stops.some(s => s[2] > .03)) ops.push(GF(d, gs.x0, gs.x1, gs.stops));
        }
        run = [];
      };
      P.forEach(p => { if (p[2] > .025 && lineA(p[0]) > .02) run.push(p); else flush(); });
      flush();
    }
    // --- particles ---
    if (texture === 'particles' || texture === 'morph') {
      const c = arcLen(P), tot = c[c.length - 1];
      const sp = texture === 'particles' ? 2.2 : 2.9, sh = o.shift || 0;
      let s = (i % 3) * .8 + (sh % sp); let jid = -Math.floor(sh / sp);
      while (s < tot) { jid++;
        let j = 1; while (j < c.length - 1 && c[j] < s) j++;
        const kk = (s - c[j - 1]) / (c[j] - c[j - 1] || 1), p = lerpP(P[j - 1], P[j], kk), v = lerp(P[j - 1][2], P[j][2], kk);
        const x = p[0];
        const m = texture === 'morph' ? sm(70, 98, x) : 1;              // particles appear where lines dissolve
        const disp = texture === 'morph' ? sm(104, 132, x) : sm(118, 132, x) * .6; // and scatter toward the tip
        const a = v * ef * m;
        if (a > .04) {
          const jx = (hsh(i, jid) - .5) * (1.2 + 5 * disp), jy = (hsh(i + 40, jid) - .5) * (1.2 + 7 * disp);
          const r = lw * .62 * (.55 + .45 * v) * (1 - .4 * disp) * (o.dotScale || 1);
          ops.push(O(x + jx, p[1] + jy, Math.max(.22, r), colAt(x, l.u), { a: clamp(a * 1.05, 0, 1) }));
        }
        s += sp * lerp(1, 1.9, disp);
      }
    }
  });
  // star-dust off the tip: the fluke/wing tip breaks into a few drifting points (all textures; the reference's tip dashes)
  if (!o.noSpray) {
    const R = rng(11 + (o.seed || 0)), n = texture === 'lines' ? 6 : 11, u = nrm([.18, -1]);
    for (let j = 0; j < n; j++) {
      const d = 3 + j * 2.6 + R() * 2, ang = (R() - .5) * (16 + j * 5) * D2R, q = add(g.tip, mul(rot(u, ang), d));
      const r = (.95 - j * .055) * (o.dotScale || 1), sp = o.spray ? o.spray(j, q) : q;
      ops.push(O(sp[0], sp[1], Math.max(.25, r), colAt(131, 0), { a: (1 - j / n * .65) * .9 * sm(.72, 1, prog) }));
    }
  }
  return ops;
}
// solid version for the smallest sizes: the silhouette filled (top line → bottom contour, notch cut out)
function whaleSolidPath(k) { return arcChainPath(whaleGeo(k).arcs); }
function renderWhaleSolid(k, themeName) { const th = WH_TH[themeName] || WH_TH.light; return [F(whaleSolidPath(k), th.ramp[0][1]), O(133.2, 0, 2.4, th.ramp[0][1])]; }
const toCap = ops => [Gp(ops, { tx: -WH.X0 * WH.S, ty: -WH.Y0 * WH.S, s: WH.S })];
// (superseded by a later declaration) function whaleMarkOps(k, texture, theme, o = {}) { return toCap(o.solid ? renderWhaleSolid(k, theme) : renderWhale(k, texture, theme, o)); }
function whaleBoxCap(k) { const e = whaleExtent(k); const S = WH.S; return [(e.x0 - WH.X0 - 3) * S, Math.min(-4, (e.y0 - WH.Y0 - 22) * S), (e.x1 - WH.X0 + 9) * S, Math.max(104, (e.y1 - WH.Y0 + 3) * S)]; }
function sparkle(c, R, w = .28, rotDeg = 0) {
  const pts = []; for (let i = 0; i < 4; i++) { const a = (i * 90 + rotDeg - 90) * D2R, b = a + 45 * D2R; pts.push([c[0] + R * Math.cos(a), c[1] + R * Math.sin(a)]); pts.push([c[0] + R * w * Math.cos(b), c[1] + R * w * Math.sin(b)]); }
  let d = 'M' + pt(pts[0]); for (let i = 1; i <= 8; i += 2) { const q = pts[i], e = pts[(i + 1) % 8]; d += 'Q' + pt(lerpP(c, q, .9)) + ' ' + pt(e); } return d + 'Z';
}
const bz = (a, b, c, d, t) => { const u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; };

/* ===== Round 14 additions to the mark engine =====
   1. a continuous texture: t = 0 streamlines … 1 particles. The dissolve front moves from past the tip to before the head,
      so every value in between is the whale turning into points from the tail forward (t ≈ .5 is the old 'morph').
   2. toCanvas for every op the board uses (s f o clip g gf gs gv gsv gtxt txt), so the hero animation can draw the
      font-based HALES and the gradient letters on canvas with the same ops that make the SVGs.
   3. palettes: one primary colour → the mark's ramp, the letters' ramp and the page's CSS variables. ===== */


/* fold fade: where a flow line bends (the crease between body and fluke, the W's folds) it thins and fades to almost nothing,
   like the reference's lines that dissolve at the turn. m ∈ [0,1] per sample from the smoothed curvature; the fluke itself is spared. */
const _foldCache = new WeakMap();
function lineFold(pts) {
  let m = _foldCache.get(pts); if (m) return m;
  const n = pts.length, th = [], ds = [];
  for (let j = 1; j < n; j++) { const dx = pts[j][0] - pts[j - 1][0], dy = pts[j][1] - pts[j - 1][1]; th.push(Math.atan2(dy, dx)); ds.push(Math.hypot(dx, dy)); }
  const kap = [0]; for (let j = 1; j < th.length; j++) { let d = th[j] - th[j - 1]; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; kap.push(Math.abs(d) / ((ds[j] + ds[j - 1]) / 2 || 1)); } kap.push(0);
  m = kap.map((_, j) => { let s = 0, c = 0; for (let q = -5; q <= 5; q++) { const i = j + q; if (i >= 0 && i < kap.length) { s += kap[i]; c++; } } return sstep(.03, .085, s / c) * (1 - sm(114, 124, pts[j][0])); });
  _foldCache.set(pts, m); return m;
}
function renderWhaleT(k, t, themeName, o = {}) {
  t = clamp(t, 0, 1);
  const th = WH_TH[themeName] || WH_TH.light, mono = themeName === 'mono' || themeName === 'rev';
  const g = whaleGeo(k), L = whaleLines(k, o.n || WH.n, o.step || WH.step), ops = [];
  const lw = o.lw || WH.lw, prog = o.prog ?? 1, T = o.T ?? 0;
  const xCut = g.xMin + (g.xMax - g.xMin + 6) * prog;
  const colAt = (x, u) => mono ? th.ramp[0][1] : whaleCol(th, x, u);
  const f = lerp(168, -24, t);                       // the dissolve front
  const lineA = x => 1 - sm(f - 24, f + 10, x);       // lines fade out past the front
  const partM = x => sm(f - 32, f + 2, x);            // particles appear where the lines go
  const wob = o.wobble ? (x, i) => Math.sin(T * 1.25 + x * .11 + i * .55) * o.wobble : null;
  const sp0 = lerp(2.9, 2.2, t);
  L.forEach(l => {
    const i = l.i, fm = o.fold ? lineFold(l.pts) : null;
    const P = l.pts.map((p, j) => [p[0], p[1] + (wob ? wob(p[0], i) : 0), p[2] * sm(xCut, xCut - 6, p[0]) * (fm ? 1 - o.fold * .97 * fm[j] : 1)]);
    if (t < .999) {
      let run = [];
      const flush = () => {
        if (run.length > 2) {
          const d = ribbon(run, p => lw / 2 * (.08 + .92 * Math.pow(p[2], .7)));
          const gs = thinStops(run, p => [colAt(p[0], l.u), clamp(p[2] * lineA(p[0]), 0, 1)]);
          if (d && gs.stops.some(s => s[2] > .03)) ops.push(GF(d, gs.x0, gs.x1, gs.stops));
        }
        run = [];
      };
      P.forEach(p => { if (p[2] > .025 && lineA(p[0]) > .02) run.push(p); else flush(); });
      flush();
    }
    if (t > .001) {
      const c = arcLen(P), tot = c[c.length - 1], sh = o.shift || 0;
      let s = (i % 3) * .8 + (sh % sp0); let jid = -Math.floor(sh / sp0);
      while (s < tot) { jid++;
        let j = 1; while (j < c.length - 1 && c[j] < s) j++;
        const kk = (s - c[j - 1]) / (c[j] - c[j - 1] || 1), p = lerpP(P[j - 1], P[j], kk), v = lerp(P[j - 1][2], P[j][2], kk);
        const x = p[0], m = partM(x);
        const disp = lerp(sm(104, 132, x), sm(118, 132, x) * .6, t);
        const a = v * m;
        if (a > .04) {
          const jx = (hsh(i, jid) - .5) * (1.2 + 5 * disp), jy = (hsh(i + 40, jid) - .5) * (1.2 + 7 * disp);
          const r = lw * .62 * (.55 + .45 * v) * (1 - .4 * disp) * (o.dotScale || 1);
          ops.push(O(x + jx, p[1] + jy, Math.max(.22, r), o.dotCol && !mono ? mixHex(colAt(x, l.u), o.dotCol, .55 + .4 * sm(f - 40, f + 30, x)) : colAt(x, l.u), { a: clamp(a * 1.05, 0, 1) }));
        }
        s += sp0 * lerp(1, 1.9, disp);
      }
    }
  });
  if (!o.noSpray) {
    const R = rng(11 + (o.seed || 0)), n = Math.round(lerp(6, 11, t)), u = nrm([.18, -1]);
    for (let j = 0; j < n; j++) {
      const d = 3 + j * 2.6 + R() * 2, ang = (R() - .5) * (16 + j * 5) * D2R, q = add(g.tip, mul(rot(u, ang), d));
      const r = (.95 - j * .055) * (o.dotScale || 1), spq = o.spray ? o.spray(j, q) : q;
      ops.push(O(spq[0], spq[1], Math.max(.25, r), o.sprayCol && !mono ? o.sprayCol : colAt(131, 0), { a: (1 - j / n * .65) * .9 * sm(.72, 1, prog) }));
    }
  }
  return ops;
}
/* solid fill: the silhouette as one shape — flat in the primary (white on dark ground), or with the same head → tail ramp as the lines.
   prog reveals it from the head like the drawn version; the star-dust off the tip stays. */
function renderWhaleSolid2(k, themeName, o = {}) {
  const th = WH_TH[themeName] || WH_TH.light, mono = themeName === 'mono' || themeName === 'rev', g = whaleGeo(k), prog = o.prog ?? 1, ops = [];
  const flat = mono ? th.ramp[0][1] : themeName === 'dark' ? th.ramp[0][1] : th.ramp[3][1];
  const d = whaleSolidPath(k);
  const body = o.grad && !mono ? GF(d, g.xMin, g.xMax, th.ramp.map(([x, c]) => [(x - g.xMin) / (g.xMax - g.xMin), c, 1])) : F(d, flat);
  if (prog < 1) { const xCut = g.xMin + (g.xMax - g.xMin + 6) * prog; ops.push(CL(rectPath(-20, -60, Math.max(0, xCut + 20), 220), [body])); } else ops.push(body);
  if (!o.noSpray) {
    const R = rng(11 + (o.seed || 0)), n = 6, u = nrm([.18, -1]), col = o.sprayCol && !mono ? o.sprayCol : (o.grad && !mono ? th.ramp[4][1] : flat);
    for (let j = 0; j < n; j++) {
      const dd = 3 + j * 2.6 + R() * 2, ang = (R() - .5) * (16 + j * 5) * D2R, q = add(g.tip, mul(rot(u, ang), dd));
      const r = (.95 - j * .055) * (o.dotScale || 1), spq = o.spray ? o.spray(j, q) : q;
      ops.push(O(spq[0], spq[1], Math.max(.25, r), col, { a: (1 - j / n * .65) * .9 * sm(.72, 1, prog) }));
    }
  }
  return ops;
}
function whaleMarkOps(k, texture, theme, o = {}) {
  if (o.solid) return toCap(renderWhaleSolid2(k, theme, { noSpray: true }));
  if (o.fill === 'solid' || o.fill === 'grad') return toCap(renderWhaleSolid2(k, theme, Object.assign({}, o, { grad: o.fill === 'grad' })));
  if (typeof texture === 'number') return toCap(renderWhaleT(k, texture, theme, o));
  return toCap(renderWhale(k, texture, theme, o));
}

/* ---------- ops → canvas ---------- */
const _p2d = new Map();
const P2 = d => { let p = _p2d.get(d); if (!p) { p = new Path2D(d); if (_p2d.size > 6000) _p2d.clear(); _p2d.set(d, p); } return p; };
const cssCol = c => typeof c === 'string' && c[0] === '#' ? c : c;
function toCanvas(ctx, ops, th = {}) {
  const col = c => (typeof c === 'string' && th[c]) || c;
  const gradOf = (axis, a, b, stops, c) => {
    const g = axis === 'x' ? ctx.createLinearGradient(a, 0, b, 0) : ctx.createLinearGradient(0, a, 0, b);
    for (const s of stops) { const t = clamp(s[0], 0, 1); if (s.length === 3) g.addColorStop(t, rgba(s[1], s[2])); else g.addColorStop(t, rgba(col(c), s[1])); }
    return g;
  };
  const strokeSet = o => { ctx.lineWidth = o.w; ctx.lineCap = o.cap || 'butt'; ctx.lineJoin = o.join || 'miter'; ctx.miterLimit = o.ml || 16; if (o.dash) { ctx.setLineDash(o.dash); ctx.lineDashOffset = o.off || 0; } };
  for (const o of ops) {
    if (!o) continue;
    ctx.save();
    if (o.a != null) ctx.globalAlpha *= o.a;
    switch (o.k) {
      case 's': ctx.strokeStyle = col(o.c); strokeSet(o); ctx.stroke(P2(o.d)); break;
      case 'f': ctx.fillStyle = col(o.c); ctx.fill(P2(o.d), o.rule || 'nonzero'); break;
      case 'o': if (o.r > 0.01) { ctx.fillStyle = col(o.c); ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill(); } break;
      case 'gf': ctx.fillStyle = gradOf('x', o.x0, o.x1, o.stops); ctx.fill(P2(o.d), o.rule || 'nonzero'); break;
      case 'gv': ctx.fillStyle = gradOf('y', o.y0, o.y1, o.stops); ctx.fill(P2(o.d), o.rule || 'nonzero'); break;
      case 'gs': ctx.strokeStyle = gradOf('x', o.x0, o.x1, o.stops, o.c); strokeSet(o); ctx.stroke(P2(o.d)); break;
      case 'gsv': ctx.strokeStyle = gradOf('y', o.y0, o.y1, o.stops); strokeSet(o); ctx.stroke(P2(o.d)); break;
      case 'gtxt': ctx.fillStyle = gradOf('y', o.y0, o.y1, o.stops); ctx.font = `${o.fw} ${o.fs}px ${o.ff}`; ctx.textBaseline = 'alphabetic'; ctx.fillText(o.t, o.x, o.y); break;
      case 'txt': ctx.fillStyle = col(o.c || 'ink'); ctx.font = `${o.fs || 6}px ${o.ff || 'IBM Plex Mono, ui-monospace, Menlo, monospace'}`; ctx.textBaseline = 'alphabetic'; ctx.textAlign = o.anchor === 'middle' ? 'center' : o.anchor === 'end' ? 'right' : 'left'; ctx.fillText(o.t, o.x, o.y); break;
      case 'clip': ctx.clip(P2(o.d), o.rule || 'nonzero'); toCanvas(ctx, o.ops, th); break;
      case 'g': ctx.translate(o.tx || 0, o.ty || 0); if (o.s) ctx.scale(o.s, o.s); toCanvas(ctx, o.ops, th); break;
    }
    ctx.restore();
  }
}

/* ---------- palettes: every scheme is a complete set — primary, secondary, accent, deep ground, low (the mark's lower rows),
   paper tint, ink. The mark's ramp runs secondary → primary (head → tail); the dark-ground ramp runs white → secondary. ---------- */
const hexL = h => { const [r, g, b] = hex2rgb(h); return (r * .299 + g * .587 + b * .114) / 255; };
const PALETTES = [
  { id: 'navy', zh: '藏青 · 晨雾', en: 'Navy & mist', p: '#1F4170', s: '#4683B3', a: '#A8844A', deep: '#0E1531', low: '#A9D6E6', note: '现行方案。藏青为主，鲸身下部混入浅青，金色只作点缀（名片侧边、封蜡、按钮）。' },
  { id: 'indigo', zh: '靛蓝 · 向日', en: 'Indigo & sun', p: '#2E3F8F', s: '#6F98B9', a: '#FFC65C', deep: '#161D4D', low: '#BCCDE0', note: '截图里的三色配：靛蓝 + 钢蓝 + 暖黄。冷底上一点暖，最有辨识度的一组。' },
  { id: 'cobalt', zh: '钴蓝 · 橘', en: 'Cobalt & orange', p: '#1E4FD8', s: '#6692E6', a: '#F28B30', deep: '#0B1540', low: '#B9CCF5', note: '参考图里的企业蓝；橘色做强调，适合网站按钮和海报。' },
  { id: 'ink', zh: '墨 · 金', en: 'Ink & gold', p: '#1A1D24', s: '#5C6472', a: '#C9A24D', deep: '#0B0C10', low: '#B9BEC8', note: '最克制的一组：近黑的墨色，灰作辅助，金只在很小的面积上出现。' },
  { id: 'teal', zh: '海青 · 珊瑚', en: 'Teal & coral', p: '#1F6B74', s: '#56A097', a: '#E8826B', deep: '#0A1E24', low: '#A9DADC', note: '海的颜色：青绿为主，珊瑚色对比强调。比蓝色系更松弛。' },
  { id: 'violet', zh: '青紫 · 琥珀', en: 'Violet & amber', p: '#44309C', s: '#8B7BD6', a: '#F2B544', deep: '#120F2E', low: '#C3B7F0', note: '夜空的方向：青紫与琥珀互补，星点纹理在深底上最亮。' },
  { id: 'deepsea', zh: '深海 · 荧光', en: 'Deep sea & glow', p: '#0F3B5C', s: '#2A9D8F', a: '#7CE0C3', deep: '#06182A', low: '#9FD9D3', note: '深海与生物荧光：深蓝主色，青绿辅助，薄荷荧光作强调。' },
  { id: 'forest', zh: '松绿 · 杏', en: 'Pine & apricot', p: '#1E4D3A', s: '#5E9C7C', a: '#F2A65A', deep: '#0A1F17', low: '#B7DCC6', note: '林与海之间：松绿为主，杏色作强调；比海青更沉，适合印刷与纸品。' },
  { id: 'plum', zh: '梅紫 · 鼠尾草', en: 'Plum & sage', p: '#5B2A5E', s: '#A77BAE', a: '#8FBF8F', deep: '#1E0E20', low: '#D9C3DC', note: '偏人文的一组：梅紫与灰绿互补，温和，不像科技公司。' },
  { id: 'midnight', zh: '午夜 · 霓虹', en: 'Midnight & neon', p: '#1B1F3B', s: '#4C5FD7', a: '#FF5C8A', deep: '#0A0B1A', low: '#B9BFEF', note: '最「屏幕」的一组：近黑的靛，亮蓝辅助，霓虹粉只做点睛。' },
  { id: 'graphite', zh: '石墨 · 青柠', en: 'Graphite & lime', p: '#2B2F36', s: '#6F7A88', a: '#B6E33C', deep: '#0F1114', low: '#C5CBD3', note: 'GitHub 式的中性 + 一个强调色：几乎无色的底，青柠只在很小的面积上出现。' },
  { id: 'ocean', zh: '海蓝 · 落日', en: 'Ocean & sunset', p: '#0B5E9E', s: '#479BD1', a: '#F26B4F', deep: '#06223D', low: '#B5DBF0', note: '更亮的蓝：接近参考图里的企业蓝但更「海」，落日橙对比最强。' },
  { id: 'garnet', zh: '石榴红 · 金', en: 'Garnet & gold · FSU', p: '#782F40', s: '#B5616F', a: '#CEB888', deep: '#2A0F16', low: '#E6C9CF', note: 'FSU 校色（Garnet #782F40 · Gold #CEB888）：与学校联合出现、校内物料时用。' },
  { id: 'custom', zh: '自定', en: 'Custom' },
];
function paletteOf(id, custom = {}) {
  const base = PALETTES.find(p => p.id === id) || PALETTES[0], W = '#FFFFFF', K = '#000000';
  const p = id === 'custom' ? (custom.p || '#1F4170') : base.p;
  const s = id === 'custom' ? (custom.s || mixHex(p, W, .35)) : base.s;
  const a = id === 'custom' ? (custom.a || '#A8844A') : base.a;
  const deep = base.deep || mixHex(p, '#06080F', .78), low = base.low || mixHex(s, W, .55);
  return {
    id, zh: base.zh, en: base.en, note: base.note || '', p, s, a, deep, low,
    ramp: [mixHex(s, W, .08), s, mixHex(s, p, .5), p, mixHex(p, K, .22)],
    dramp: [W, mixHex(s, W, .72), mixHex(s, W, .48), mixHex(s, W, .22), s],
    ink: mixHex(p, K, .35), ink2: mixHex(p, K, .12), paper: W, tint: mixHex(p, W, .9), tint2: mixHex(p, W, .96), accent: mixHex(p, W, .2),
  };
}
function applyTheme(P, belly = false) {
  const xs = [14, 48, 78, 104, 131];
  WH_TH.light = belly ? { ramp: xs.map((x, i) => [x, P.ramp[i]]), low: mixHex(P.a, '#FFFFFF', .1), lowMix: .78, bg: '#FFFFFF', ink: P.ink }
                      : { ramp: xs.map((x, i) => [x, P.ramp[i]]), low: P.low, lowMix: .62, bg: '#FFFFFF', ink: P.ink };
  WH_TH.dark = belly ? { ramp: xs.map((x, i) => [x, P.dramp[i]]), low: mixHex(P.a, '#FFFFFF', .12), lowMix: .7, bg: P.deep, ink: '#E8ECF2' }
                     : { ramp: xs.map((x, i) => [x, P.dramp[i]]), low: mixHex(P.low, '#FFFFFF', .2), lowMix: .4, bg: P.deep, ink: '#E8ECF2' };
  LTH.light = { ramp: [[0, P.p], [1, mixHex(P.p, '#000000', .22)]], low: P.low, lowMix: .55, mist: '#9AA6B4', ink: P.ink, bg: '#FFFFFF' };
  LTH.dark = { ramp: [[0, mixHex(P.s, '#FFFFFF', .6)], [1, '#EAF0F7']], low: mixHex(P.low, '#FFFFFF', .2), lowMix: .28, mist: '#5E6F88', ink: '#E8ECF2', bg: P.deep };
}
function applyPalette(P, belly = false) {
  applyTheme(P, belly);
  const r = document.documentElement.style;
  r.setProperty('--b', P.p); r.setProperty('--b-sec', P.s); r.setProperty('--b-acc', P.a); r.setProperty('--b-deep', P.deep); r.setProperty('--b-low', P.low); r.setProperty('--b-ink', P.ink); r.setProperty('--b-ink2', P.ink2);
  r.setProperty('--b-tint', P.tint); r.setProperty('--b-tint2', P.tint2); r.setProperty('--b-accent', P.accent);
  r.setProperty('--b-r0', P.ramp[0]); r.setProperty('--b-r4', P.ramp[4]);
  r.setProperty('--b-acc-ink', hexL(P.a) > .6 ? P.deep : '#FFFFFF');
}
const hex2cmyk = h => { const [r, g, b] = hex2rgb(h).map(v => v / 255), k = 1 - Math.max(r, g, b); if (k >= .999) return [0, 0, 0, 100]; return [(1 - r - k) / (1 - k), (1 - g - k) / (1 - k), (1 - b - k) / (1 - k), k].map(v => Math.round(v * 100)); };

/* ===== ops → SVG (one renderer for everything on this board) =====
   s stroke · f fill · o circle · clip · g group · gf fill with a horizontal colour+alpha gradient · gv fill with a vertical one · gs stroke with alpha along x */
const GV = (d, y0, y1, stops, o = {}) => Object.assign({ k: 'gv', d, y0, y1, stops }, o);
const GS = (d, w, c, x0, x1, stops, o = {}) => Object.assign({ k: 'gs', d, w, c, x0, x1, stops }, o);
const GSV = (d, w, y0, y1, stops, o = {}) => Object.assign({ k: 'gsv', d, w, y0, y1, stops }, o);
let _cid = 0, _gid = 0;
function toSVG(ops, th = {}) {
  let defs = '';
  const col = c => th[c] || c;
  const grad = (axis, a, b, stops, c) => { const id = 'g' + (++_gid).toString(36); defs += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" ${axis === 'x' ? `x1="${r2(a)}" y1="0" x2="${r2(b)}" y2="0"` : `x1="0" y1="${r2(a)}" x2="0" y2="${r2(b)}"`}>${stops.map(s => s.length === 3 ? `<stop offset="${r2(s[0])}" stop-color="${s[1]}" stop-opacity="${r2(s[2])}"/>` : `<stop offset="${r2(s[0])}" stop-color="${c}" stop-opacity="${r2(s[1])}"/>`).join('')}</linearGradient>`; return `url(#${id})`; };
  const walk = list => list.map(o => {
    if (!o) return '';
    const al = o.a != null && o.a !== 1 ? ` opacity="${r2(o.a)}"` : '';
    switch (o.k) {
      case 's': return `<path d="${o.d}" fill="none" stroke="${col(o.c)}" stroke-width="${r2(o.w)}" stroke-linecap="${o.cap || 'butt'}" stroke-linejoin="${o.join || 'miter'}" stroke-miterlimit="${o.ml || 16}"${o.dash ? ` stroke-dasharray="${o.dash.map(r2).join(' ')}" stroke-dashoffset="${r2(o.off || 0)}"` : ''}${al}/>`;
      case 'f': return `<path d="${o.d}" fill="${col(o.c)}"${o.rule ? ` fill-rule="${o.rule}"` : ''}${al}/>`;
      case 'o': return o.r > 0.01 ? `<circle cx="${r2(o.x)}" cy="${r2(o.y)}" r="${r2(o.r)}" fill="${col(o.c)}"${al}/>` : '';
      case 'gf': return `<path d="${o.d}" fill="${grad('x', o.x0, o.x1, o.stops)}"${al}/>`;
      case 'gv': return `<path d="${o.d}" fill="${grad('y', o.y0, o.y1, o.stops)}"${o.rule ? ` fill-rule="${o.rule}"` : ''}${al}/>`;
      case 'gsv': return `<path d="${o.d}" fill="none" stroke="${grad('y', o.y0, o.y1, o.stops)}" stroke-width="${r2(o.w)}" stroke-linecap="${o.cap || 'butt'}" stroke-linejoin="${o.join || 'miter'}"${al}/>`;
      case 'gs': return `<path d="${o.d}" fill="none" stroke="${grad('x', o.x0, o.x1, o.stops, col(o.c))}" stroke-width="${r2(o.w)}" stroke-linecap="${o.cap || 'butt'}" stroke-linejoin="${o.join || 'miter'}"${al}/>`;
      case 'clip': { const id = 'k' + (++_cid).toString(36); defs += `<clipPath id="${id}"><path d="${o.d}"${o.rule ? ` clip-rule="${o.rule}"` : ''}/></clipPath>`; return `<g clip-path="url(#${id})"${al}>${walk(o.ops)}</g>`; }
      case 'g': { const s = o.s && o.s !== 1 ? ` scale(${r2(o.s)})` : ''; const tf = (o.tx || o.ty || s) ? ` transform="translate(${r2(o.tx || 0)} ${r2(o.ty || 0)})${s}"` : ''; return `<g${tf}${al}>${walk(o.ops)}</g>`; }
      case 'gtxt': return `<text x="${r2(o.x)}" y="${r2(o.y)}" font-family='${o.ff}' font-size="${r2(o.fs)}" font-weight="${o.fw}" fill="${grad('y', o.y0, o.y1, o.stops)}"${al}>${o.t}</text>`;
      case 'txt': return `<text x="${r2(o.x)}" y="${r2(o.y)}" font-family="${o.ff || "'IBM Plex Mono', ui-monospace, Menlo, monospace"}" font-size="${r2(o.fs || 6)}" fill="${col(o.c || 'ink')}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''}${o.ls ? ` letter-spacing="${o.ls}"` : ''}${al}>${o.t}</text>`;
    }
    return '';
  });
  const body = walk(ops).join('');
  return (defs ? `<defs>${defs}</defs>` : '') + body;
}
function svgWrap(box, inner, px, bg, extra = '') {
  const [x0, y0, x1, y1] = box, w = x1 - x0, h = y1 - y0;
  const style = px ? (typeof px === 'number' ? `height="${px}" width="${r2(px * w / h)}"` : px) : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r2(x0)} ${r2(y0)} ${r2(w)} ${r2(h)}" ${style} role="img"${extra}>${bg ? `<rect x="${r2(x0)}" y="${r2(y0)}" width="${r2(w)}" height="${r2(h)}" fill="${bg}"/>` : ''}${inner}</svg>`;
}

/* ===== HALES drawn by hand (in code). Every letter is a skeleton of straight lines and circular arcs — the same
   construction the whale silhouette uses — with a stroke half-width hw. One skeleton, many textures:
   solid monoline · streamline stripes · particles · a bundle of parallel lines · tapered ribbons · waterline. =====
   Units: cap line y = 0, baseline y = 100 (P.cap < 100 makes a small capital that still sits on the baseline). */

function arcSamples(c, r, a0, a1, step = 1.2) { // degrees, signed sweep a0 → a1, both ends included
  const sweep = a1 - a0, n = Math.max(2, Math.ceil(Math.abs(sweep) * D2R * r / step)), out = [];
  for (let i = 0; i <= n; i++) { const a = (a0 + sweep * i / n) * D2R; out.push([c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]); }
  return out;
}
function lineSamples(a, b, step = 1.2) { const n = Math.max(1, Math.ceil(len(sub(b, a)) / step)), out = []; for (let i = 0; i <= n; i++) out.push(lerpP(a, b, i / n)); return out; }
function joinPts(...lists) { const out = []; for (const L of lists) for (const p of L) if (!out.length || len(sub(p, out[out.length - 1])) > 1e-6) out.push(p); return out; }
/* polyline with circular fillets at interior vertices. o.apex: shift vertices outward so each fillet's apex lands on the vertex given */
function roundedPts(V, radii, o = {}) {
  const W = V.map(p => p.slice()), arcs = [];
  const fil = (i, Wv) => { const P = Wv[i - 1], Q = Wv[i], R = Wv[i + 1], r = radii[i - 1] || 0; if (!r) return null; const a = nrm(sub(P, Q)), b = nrm(sub(R, Q)); const th = Math.acos(clamp(dot(a, b), -1, 1)); const k = r / Math.tan(th / 2); const bis = nrm(add(a, b)); return { p1: add(Q, mul(a, k)), p2: add(Q, mul(b, k)), c: add(Q, mul(bis, r / Math.sin(th / 2))), r, th, bis }; };
  if (o.apex) for (let it = 0; it < 4; it++) for (let i = 1; i < V.length - 1; i++) { const f = fil(i, W); if (!f) continue; W[i] = sub(V[i], mul(f.bis, f.r / Math.sin(f.th / 2) - f.r)); }
  let pts = [W[0]];
  for (let i = 1; i < W.length - 1; i++) {
    const f = fil(i, W);
    if (!f) { pts = joinPts(pts, lineSamples(pts[pts.length - 1], W[i])); continue; }
    pts = joinPts(pts, lineSamples(pts[pts.length - 1], f.p1));
    const a0 = Math.atan2(f.p1[1] - f.c[1], f.p1[0] - f.c[0]) / D2R; let d = Math.atan2(f.p2[1] - f.c[1], f.p2[0] - f.c[0]) / D2R - a0; while (d > 180) d -= 360; while (d < -180) d += 360;
    pts = joinPts(pts, arcSamples(f.c, f.r, a0, a0 + d)); arcs.push({ c: f.c, r: f.r });
  }
  pts = joinPts(pts, lineSamples(pts[pts.length - 1], W[W.length - 1]));
  return { pts, arcs };
}
const st = (pts, hw, caps, o = {}) => Object.assign({ pts, hw, caps }, o);
const ext = (a, b, d) => add(b, mul(nrm(sub(b, a)), d)); // b pushed d further along a→b

/* ---- default proportions (skeleton extents; the outer width adds 2·hw) ---- */
const PROP = { Hs: 56, Aw: 64, Lw: 42, Ew: 44, Ww: 104, ra: 9, rc: 11, r1: 19.5, r2: 21.5, rw: 7, s0: -32, e0: 146, yA: .66, barK: 1, wk: 1 };
function prm(P) { return Object.assign({}, PROP, { cap: 100, hw: 5, dmax: 0, term: 'round' }, P); }

function glyphH(P) {
  const { hw, cap: C, dmax, term } = P, Hs = P.Hs * P.wk, xL = hw, xR = hw + Hs, y0 = term === 'flat' ? -hw : hw, y1 = term === 'flat' ? C + hw : C - hw;
  return { adv: xR + hw, arcs: [], strokes: [
    st(lineSamples([xL, y0], [xL, y1]), hw, ['round', 'round']),
    st(lineSamples([xR, y0], [xR, y1]), hw, ['round', 'round']),
    st(lineSamples([xL + dmax, C * .5], [xR - dmax, C * .5]), hw * P.barK, ['butt', 'butt'], { bar: true }),
  ] };
}
function glyphA(P) {
  const { hw, cap: C, dmax, term } = P, Aw = P.Aw * P.wk, ra = P.ra;
  const Cc = [hw + Aw / 2, hw + ra], PL_ = [hw, C - hw], PR = [hw + Aw, C - hw];
  const tp = (Q, side) => { const v = sub(Q, Cc), d = len(v), be = Math.atan2(v[1], v[0]), ga = Math.acos(clamp(ra / d, -1, 1)); const cs = [be + ga, be - ga].map(a => ({ p: [Cc[0] + ra * Math.cos(a), Cc[1] + ra * Math.sin(a)], a: a / D2R })); return cs.reduce((m, q) => (side < 0 ? q.p[0] < m.p[0] : q.p[0] > m.p[0]) ? q : m); };
  const TL = tp(PL_, -1), TR = tp(PR, 1);
  let aL = ((TL.a % 360) + 360) % 360, aR = ((TR.a % 360) + 360) % 360; if (aR < aL) aR += 360;
  const feetL = term === 'flat' ? ext(TL.p, PL_, hw * 1.6) : PL_, feetR = term === 'flat' ? ext(TR.p, PR, hw * 1.6) : PR;
  const pts = joinPts(lineSamples(feetL, TL.p), arcSamples(Cc, ra, aL, aR), lineSamples(TR.p, feetR));
  const yb = C * P.yA, xl = PL_[0] + (TL.p[0] - PL_[0]) * (yb - PL_[1]) / (TL.p[1] - PL_[1]), xr = PR[0] + (TR.p[0] - PR[0]) * (yb - PR[1]) / (TR.p[1] - PR[1]);
  const sn = Math.abs(Math.sin(Math.atan2(TL.p[1] - PL_[1], TL.p[0] - PL_[0]))), tr = dmax / Math.max(.3, sn);
  return { adv: Aw + 2 * hw, arcs: [{ c: Cc, r: ra }], strokes: [st(pts, hw, ['round', 'round']), st(lineSamples([xl + tr, yb], [xr - tr, yb]), hw * P.barK, ['butt', 'butt'], { bar: true })] };
}
function glyphL(P) {
  const { hw, cap: C, term } = P, Lw = P.Lw * P.wk, rc = P.rc, y0 = term === 'flat' ? -hw : hw, x1 = term === 'flat' ? hw + Lw + hw : hw + Lw;
  const r = roundedPts([[hw, y0], [hw, C - hw], [x1, C - hw]], [rc]);
  return { adv: Lw + 2 * hw, arcs: r.arcs, strokes: [st(r.pts, hw, ['round', 'round'])] };
}
function glyphE(P) {
  const { hw, cap: C, dmax, term } = P, Ew = P.Ew * P.wk, rc = P.rc, x1 = term === 'flat' ? hw + Ew + hw : hw + Ew;
  const r = roundedPts([[x1, hw], [hw, hw], [hw, C - hw], [x1, C - hw]], [rc, rc]);
  const mid = st(lineSamples([hw + dmax, C * .5], [hw + Ew * .86, C * .5]), hw * P.barK, ['butt', 'round'], { bar: true });
  return { adv: Ew + 2 * hw, arcs: r.arcs, strokes: [st(r.pts, hw, ['round', 'round']), mid] };
}
function glyphS(P) {
  const { hw, cap: C } = P, k = C / 100, r1 = P.r1 * k, r2v = P.r2 * k, s0 = P.s0, e0 = P.e0;
  const y1 = r1 + hw, y2 = C - r2v - hw, cx = r2v + hw, Dd = y2 - y1, ny = -(r1 + r2v) / Dd, nx = Math.sqrt(Math.max(0, 1 - ny * ny));
  const O1 = [cx, y1], O2 = [cx, y2], T1 = [O1[0] - r1 * nx, O1[1] - r1 * ny], T2 = [O2[0] + r2v * nx, O2[1] + r2v * ny];
  const aT1 = Math.atan2(T1[1] - O1[1], T1[0] - O1[0]) / D2R, aT2 = Math.atan2(T2[1] - O2[1], T2[0] - O2[0]) / D2R;
  const pts = joinPts(arcSamples(O1, r1, s0, aT1 - 360), lineSamples(T1, T2), arcSamples(O2, r2v, aT2, e0));
  const g = { adv: 2 * (r2v + hw), arcs: [{ c: O1, r: r1 }, { c: O2, r: r2v }], strokes: [st(pts, hw, ['round', 'round'])] };
  if (P.wk !== 1) { g.strokes[0].pts = g.strokes[0].pts.map(p => [p[0] * P.wk, p[1]]); g.adv *= P.wk; g.arcs = []; }
  return g;
}
function glyphW(P) {
  const { hw, cap: C, term } = P, Ww = P.Ww * P.wk, rw = P.rw, y0 = term === 'flat' ? -hw : hw;
  const V = [[hw, y0], [hw + Ww * .25, C - hw], [hw + Ww * .5, hw + (P.wmid || 0)], [hw + Ww * .75, C - hw], [hw + Ww, y0]];
  const r = roundedPts(V, [rw, rw, rw], { apex: true });
  return { adv: Ww + 2 * hw, arcs: r.arcs, strokes: [st(r.pts, hw, ['round', 'round'])] };
}
const GLY = { H: glyphH, A: glyphA, L: glyphL, E: glyphE, S: glyphS, W: glyphW };
function glyph(ch, P0) {
  const P = prm(P0), g = GLY[ch](P), dy = 100 - P.cap;
  if (dy) { g.strokes.forEach(s => { s.pts = s.pts.map(p => [p[0], p[1] + dy]); }); g.arcs = g.arcs.map(a => ({ c: [a.c[0], a.c[1] + dy], r: a.r })); }
  g.strokes.forEach(s => { const xs = s.pts.map(p => p[0]), ys = s.pts.map(p => p[1]); s.bb = [Math.min(...xs) - s.hw, Math.min(...ys) - s.hw, Math.max(...xs) + s.hw, Math.max(...ys) + s.hw];
    const dp = [s.pts[0]]; let acc = 0; for (let i = 1; i < s.pts.length; i++) { acc += len(sub(s.pts[i], s.pts[i - 1])); if (acc >= 2.4 || i === s.pts.length - 1) { dp.push(s.pts[i]); acc = 0; } } s.dp = dp; }); // coarser copy for distance queries
  g.P = P; g.ch = ch; return g;
}
/* set a word: Pfn(ch, i) gives the parameters of each letter; kern in cap units */
const KERN = { HA: -3, AL: -4, LE: -9, ES: 0, WH: -2 };
function setWord(str, Pfn, track = 12) {
  let x = 0; const letters = [];
  str.split('').forEach((ch, i) => {
    const g = glyph(ch, Pfn(ch, i));
    if (i > 0) x += track + (KERN[str[i - 1] + ch] || 0);
    letters.push({ ch, x, g }); x += g.adv;
  });
  return { letters, w: x, str };
}

/* ---- signed distance to the word's silhouette (inside > 0), per point ---- */
function wordSDF(word, x, y, reach = 12) {
  let best = -1e9;
  for (const L of word.letters) {
    const lx = x - L.x;
    for (const s of L.g.strokes) {
      const b = s.bb; if (lx < b[0] - reach || lx > b[2] + reach || y < b[1] - reach || y > b[3] + reach) continue;
      const d = s.hw - distPoly([lx, y], s.dp); if (d > best) best = d;
    }
  }
  return best;
}

/* ---- stroke → closed polygon (round or butt caps), consistently oriented ---- */
function strokePoly(pts, hwFn, caps = ['round', 'round']) {
  const n = pts.length, up = [], dn = [], hw = typeof hwFn === 'function' ? hwFn : () => hwFn;
  for (let j = 0; j < n; j++) { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(n - 1, j + 1)], d = nrm(sub(b, a)), nn = [-d[1], d[0]], h = hw(j, n); up.push(add(pts[j], mul(nn, h))); dn.push(sub(pts[j], mul(nn, h))); }
  const cap = (p, dir, h) => { const out = []; const a0 = Math.atan2(dir[1], dir[0]); for (let i = 1; i < 10; i++) { const a = a0 + Math.PI / 2 - Math.PI * i / 10; out.push([p[0] + h * Math.cos(a), p[1] + h * Math.sin(a)]); } return out; }; // from the up side, round the front, to the down side
  const e1 = caps[1] === 'round' ? cap(pts[n - 1], nrm(sub(pts[n - 1], pts[n - 2])), hw(n - 1, n)) : [];
  const e0 = caps[0] === 'round' ? cap(pts[0], nrm(sub(pts[0], pts[1])), hw(0, n)) : [];
  const poly = [...up, ...e1, ...dn.reverse(), ...e0];
  let area = 0; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; area += p[0] * q[1] - q[0] * p[1]; }
  return area < 0 ? poly.reverse() : poly;
}
const polyPath = poly => PL(poly, true);
/* offset a polyline by d (left normal), for the bundle texture */
function offsetPts(pts, d) { const n = pts.length, out = []; for (let j = 0; j < n; j++) { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(n - 1, j + 1)], u = nrm(sub(b, a)); out.push([pts[j][0] - u[1] * d, pts[j][1] + u[0] * d]); } return out; }
function cumLen(pts) { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + len(sub(pts[i], pts[i - 1]))); return c; }

/* ===== textures: how a skeleton letter is inked. All take (word, ctx, sel) and return ops in the word's units.
   ctx: { th, rows, pitch, lw, sig, tfn(x) → 0..1 across the word, flat }  sel: letters to draw (array of word.letters) ===== */
const LTH = { // letter colours: ramp across the word (t), mixed toward `low` for the lower rows (u), like the mark
  light: { ramp: [[0, '#1F4170'], [1, '#17304F']], low: '#A9D6E6', lowMix: .55, mist: '#9AA6B4', ink: '#17304F', bg: '#FFFFFF' },
  dark:  { ramp: [[0, '#BBD2EC'], [1, '#EAF0F7']], low: '#B6D0EC', lowMix: .28, mist: '#5E6F88', ink: '#E8ECF2', bg: '#0E1531' },
  mono:  { ramp: [[0, '#111111'], [1, '#111111']], low: '#111111', lowMix: 0, mist: '#777777', ink: '#111111', bg: '#FFFFFF' },
  rev:   { ramp: [[0, '#FFFFFF'], [1, '#FFFFFF']], low: '#FFFFFF', lowMix: 0, mist: '#999999', ink: '#FFFFFF', bg: '#111111' },
};
const ramp01 = (ramp, t) => { t = clamp(t, 0, 1); for (let i = 0; i < ramp.length - 1; i++) { const a = ramp[i], b = ramp[i + 1]; if (t >= a[0] && t <= b[0]) return mixHex(a[1], b[1], (t - a[0]) / (b[0] - a[0] || 1)); } return ramp[ramp.length - 1][1]; };
const letterCol = (th, t, u) => mixHex(ramp01(th.ramp, t), th.low, th.lowMix * clamp(u, 0, 1));
function rowsFor(pitch, phase, uFn) { const rows = []; const j0 = Math.ceil((-phase + .6) / pitch), j1 = Math.floor((99.4 - phase) / pitch); for (let j = j0; j <= j1; j++) { const y = phase + pitch * j; rows.push({ y, j, u: uFn ? uFn(y) : clamp((y - 20) / 80, 0, 1) }); } return rows; }
const letterT = (ctx, L) => ctx.tfn(L.x + L.g.adv / 2);
const colOf = (ctx, L) => L.col || ((t, u) => letterCol(ctx.th, t, u)); // a letter may carry its own colour fn (emphasis by colour)

/* solid monoline: union of the strokes' polygons, filled; o.vgrad → paler toward the baseline like the mark's lower lines */
function texSolid(word, ctx, sel, o = {}) {
  const ops = [];
  for (const L of sel) {
    const hwm = o.hwMul || 1;
    const d = L.g.strokes.map(s => polyPath(strokePoly(s.pts, s.hw * hwm, s.caps))).join('');
    const t = letterT(ctx, L), c = colOf(ctx, L);
    const op = o.vgrad === false ? F(d, c(t, .25), { a: o.a }) : GV(d, 0, 100, [[0, c(t, 0), 1], [1, c(t, 1), 1]], { a: o.a });
    ops.push(Gp([op], { tx: L.x }));
  }
  return ops;
}
/* streamline stripes: the mark's lines (same pitch, same weight) cut by the letter silhouettes with soft edges */
function texStripes(word, ctx, sel, o = {}) {
  const ops = [], W = { letters: sel }, sig = ctx.sig, lw = ctx.lw, dx = o.dx || .5, x0 = Math.min(...sel.map(L => L.x)) - 3, x1 = Math.max(...sel.map(L => L.x + L.g.adv)) + 3;
  const mask = o.mask || (() => 1);
  for (const row of ctx.rows) {
    const y = row.y, m = mask(y); if (m < .02) continue;
    let run = [];
    const flush = () => {
      if (run.length > 2) {
        const d = ribbon(run, p => lw / 2 * (.08 + .92 * Math.pow(p[2], .7)));
        const gs = thinStops(run, p => [p[3](ctx.tfn(p[0]), row.u), clamp(p[2] * m, 0, 1)]);
        if (d && gs.stops.some(s => s[2] > .03)) ops.push(GF(d, gs.x0, gs.x1, gs.stops));
      }
      run = [];
    };
    for (let x = x0; x <= x1; x += dx) {
      const sd = wordSDF(W, x, y, sig + 2), v = sm(-sig * .2, sig * .8, sd);
      if (v > .025) { const L = sel.find(q => x >= q.x - 2 && x <= q.x + q.g.adv + 2) || sel[0]; run.push([x, y, v, colOf(ctx, L)]); } else flush();
    }
    flush();
  }
  return ops;
}
/* particles: the same rows, as dots (the mark's particle texture) */
function texParticles(word, ctx, sel, o = {}) {
  const ops = [], W = { letters: sel }, sig = ctx.sig, lw = ctx.lw, sp = (o.sp || 2.25) * ctx.pitch / 5.42, x0 = Math.min(...sel.map(L => L.x)) - 3, x1 = Math.max(...sel.map(L => L.x + L.g.adv)) + 3;
  ctx.rows.forEach((row, ri) => {
    const y = row.y; let jid = 0;
    for (let x = x0 + (ri % 3) * sp * .33; x <= x1; x += sp) {
      jid++;
      const sd = wordSDF(W, x, y, sig + 2), v = sm(-sig * .2, sig * .8, sd);
      if (v > .05) {
        const L = sel.find(q => x >= q.x - 2 && x <= q.x + q.g.adv + 2) || sel[0];
        const jx = (hsh(ri, jid) - .5) * .9, jy = (hsh(ri + 40, jid) - .5) * .9, r = lw * .62 * (.55 + .45 * v);
        ops.push(O(x + jx, y + jy, Math.max(.22, r), colOf(ctx, L)(ctx.tfn(x), row.u), { a: clamp(v * 1.05, 0, 1) }));
      }
    }
  });
  return ops;
}
/* bundle: N parallel lines follow each stroke, at the mark's pitch and weight; the ends stagger along the round cap */
function texBundle(word, ctx, sel) {
  const ops = [], lw = ctx.lw, g = ctx.pitch;
  for (const L of sel) {
    const N = L.g.P.N || 3, t = letterT(ctx, L), c = colOf(ctx, L), R = L.g.P.hw;
    for (const s of L.g.strokes) {
      const n = s.pts.length;
      for (let i = 0; i < N; i++) {
        const d = (i - (N - 1) / 2) * g;
        let P = offsetPts(s.pts, d);
        const e = Math.sqrt(Math.max(0, R * R - d * d)) - lw / 2; // how far this line runs past the skeleton end to meet the round cap
        if (s.caps[0] === 'round') P = [ext(P[1], P[0], Math.max(0, e)), ...P.slice(1)];
        if (s.caps[1] === 'round') P = [...P.slice(0, n - 1), ext(P[n - 2], P[n - 1], Math.max(0, e))];
        ops.push(GSV(PL(P), lw, 0, 100, [[0, c(t, 0), 1], [1, c(t, 1), 1]], { cap: 'round', join: 'round' }));
      }
    }
  }
  return ops;
}
function texBundleWord(word, ctx, sel) { return sel.map(L => Gp(texBundle(word, ctx, [L]), { tx: L.x })); }
/* tapered ribbons: every free end thins and pales like the tail tip; junction ends stay full */
function texTaper(word, ctx, sel, o = {}) {
  const ops = [], Lt = o.Lt || 22, fl = o.floor ?? .5, af = o.afloor ?? .62;
  for (const L of sel) {
    const t = letterT(ctx, L), c = colOf(ctx, L), lops = [];
    for (const s of L.g.strokes) {
      const cl = cumLen(s.pts), Lsum = cl[cl.length - 1], n = s.pts.length;
      const near = i => { const sv = cl[i]; const a = s.caps[0] === 'round' ? sv / Lt : 9, b = s.caps[1] === 'round' ? (Lsum - sv) / Lt : 9; return Math.pow(clamp(Math.min(a, b), 0, 1), .85); };
      const chunk = Math.max(2, Math.round(4 / (Lsum / n)));
      for (let i0 = 0; i0 < n - 1; i0 += chunk) {
        const i1 = Math.min(n - 1, i0 + chunk), sub_ = s.pts.slice(Math.max(0, i0 - 1), Math.min(n, i1 + 2)); if (sub_.length < 2) continue; // chunks overlap by a sample: opaque, so no seams
        const j0 = Math.max(0, i0 - 1), poly = strokePoly(sub_, j => s.hw * lerp(fl, 1, near(Math.min(n - 1, j0 + j))), [i0 === 0 ? s.caps[0] : 'butt', i1 === n - 1 ? s.caps[1] : 'butt']);
        const im = Math.min(n - 1, i0 + Math.floor(chunk / 2)), mid = s.pts[im], w = near(im);
        lops.push(F(polyPath(poly), mixHex(c(ctx.tfn(L.x + mid[0]), mid[1] / 100), ctx.th.bg, (1 - lerp(af, 1, w)))));
      }
    }
    ops.push(Gp(lops, { tx: L.x }));
  }
  return ops;
}
/* waterline: solid above yw, dissolving into the stripes below */
function texWater(word, ctx, sel, o = {}) {
  const yw = o.yw ?? 56, b = o.b ?? 16, ops = [];
  for (const L of sel) {
    const d = L.g.strokes.map(s => polyPath(strokePoly(s.pts, s.hw, s.caps))).join(''), t = letterT(ctx, L), c = colOf(ctx, L);
    ops.push(Gp([GV(d, 0, 100, [[0, c(t, 0), 1], [(yw - b) / 100, c(t, .45), 1], [(yw + b * .9) / 100, c(t, .8), 0]])], { tx: L.x }));
  }
  ops.push(...texStripes(word, ctx, sel, { mask: y => sm(yw - b * .8, yw + b, y) }));
  return ops;
}

/* ---- iso-contours of the word's distance field (marching squares) → closed polylines; used by the contour texture ---- */
function isoContours(word, sel, levels, step = .7, pad = 4) {
  const W = { letters: sel }, x0 = Math.min(...sel.map(L => L.x)) - pad, x1 = Math.max(...sel.map(L => L.x + L.g.adv)) + pad, y0 = -pad, y1 = 100 + pad;
  const nx = Math.ceil((x1 - x0) / step) + 1, ny = Math.ceil((y1 - y0) / step) + 1, F0 = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F0[j * nx + i] = wordSDF(W, x0 + i * step, y0 + j * step, 6);
  const key = p => (Math.round(p[0] * 100)) + ',' + (Math.round(p[1] * 100));
  const ip = (ax, ay, av, bx, by, bv) => { const t = av / (av - bv); return [ax + (bx - ax) * t, ay + (by - ay) * t]; };
  return levels.map(level => {
    const F = F0.map(v => v - level), segs = [];
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = F[j * nx + i], b = F[j * nx + i + 1], c = F[(j + 1) * nx + i + 1], d = F[(j + 1) * nx + i];
      const cs = (a > 0 ? 8 : 0) | (b > 0 ? 4 : 0) | (c > 0 ? 2 : 0) | (d > 0 ? 1 : 0); if (cs === 0 || cs === 15) continue;
      const X = x0 + i * step, Y = y0 + j * step, X1 = X + step, Y1 = Y + step;
      const T = () => ip(X, Y, a, X1, Y, b), R = () => ip(X1, Y, b, X1, Y1, c), B = () => ip(X, Y1, d, X1, Y1, c), Lf = () => ip(X, Y, a, X, Y1, d);
      const put = (p, q) => segs.push([p, q]);
      switch (cs) {
        case 1: case 14: put(Lf(), B()); break; case 2: case 13: put(B(), R()); break; case 3: case 12: put(Lf(), R()); break;
        case 4: case 11: put(T(), R()); break; case 6: case 9: put(T(), B()); break; case 7: case 8: put(Lf(), T()); break;
        case 5: put(Lf(), T()); put(B(), R()); break; case 10: put(T(), R()); put(Lf(), B()); break;
      }
    }
    const byKey = new Map(); segs.forEach((s, i) => { for (const p of s) { const k = key(p); if (!byKey.has(k)) byKey.set(k, []); byKey.get(k).push(i); } });
    const used = new Uint8Array(segs.length), loops = [];
    for (let i = 0; i < segs.length; i++) {
      if (used[i]) continue; used[i] = 1; const pts = [segs[i][0], segs[i][1]];
      for (let guard = 0; guard < segs.length; guard++) {
        const last = pts[pts.length - 1], cand = (byKey.get(key(last)) || []).find(q => !used[q]); if (cand == null) break;
        used[cand] = 1; const s = segs[cand]; pts.push(key(s[0]) === key(last) ? s[1] : s[0]);
      }
      if (pts.length > 4) loops.push(pts);
    }
    return loops;
  });
}
/* light Chaikin smoothing for the marching-squares staircase */
function smoothLoop(pts, it = 2) { let P = pts; for (let k = 0; k < it; k++) { const Q = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; Q.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } P = Q; } return P; }
/* contour texture: the letter silhouette's iso-lines at the mark's pitch, drawn with the mark's line weight */
const _ctCache = new Map();
function texContour(word, ctx, sel) {
  const ops = [], lw = ctx.lw, g = ctx.pitch;
  for (const L of sel) {
    const t = letterT(ctx, L), c = colOf(ctx, L), hw = L.g.P.hw, lops = [], levels = [];
    for (let lev = lw * .55; lev < hw - lw * .3; lev += g) levels.push(lev);
    const key = L.ch + JSON.stringify(L.g.P) + levels.map(r2).join(',');
    let loopsByLevel = _ctCache.get(key); if (!loopsByLevel) { loopsByLevel = isoContours(word, [Object.assign({}, L, { x: 0 })], levels).map(ls => ls.map(lp => smoothLoop(lp))); _ctCache.set(key, loopsByLevel); }
    for (const loops of loopsByLevel) for (const lp of loops) lops.push(GSV(PL(lp, true), lw, 0, 100, [[0, c(t, 0), 1], [1, c(t, 1), 1]], { join: 'round' }));
    ops.push(Gp(lops, { tx: L.x }));
  }
  return ops;
}

/* ===== the designs: one skeleton family, seven ways of inking it so HALES belongs to the mark ===== */
const HAS = new Set(['W', 'H', 'A', 'S']); // the letters that carry the meaning: W (the mark), Human, AI, Science
const DESIGNS = [
  { id: 'stripes', zh: '流线字', en: 'Streamline', tex: 'stripes', markTex: 'lines', sig: 5, track: 15, gap: 20,
    P: { hw: 10.5, ra: 7, rc: 9, r1: 15.5, r2: 17.5, Hs: 52, Aw: 62, Lw: 40, Ew: 42, Ww: 102, rw: 6.5, barK: .9, s0: -28, e0: 142 } },
  { id: 'water', zh: '水位', en: 'Waterline', tex: 'water', markTex: 'lines', sig: 4, track: 14, gap: 20, yw: 56, b: 17,
    P: { hw: 7.5, ra: 8, rc: 10, r1: 17, r2: 19, Hs: 54, Aw: 62, Lw: 40, Ew: 42, Ww: 102, rw: 7 } },
  { id: 'round', zh: '圆弧单线', en: 'Arc monoline', tex: 'solid', markTex: 'lines', sig: 4, track: 14, gap: 20, vgrad: true,
    P: { hw: 5.5, ra: 9, rc: 11, r1: 19.5, r2: 21.5, Hs: 56, Aw: 64, Lw: 42, Ew: 44, Ww: 104, rw: 7 } },
  { id: 'bundle', zh: '束线', en: 'Bundle', tex: 'bundle', markTex: 'lines', sig: 4, track: 16, gap: 22, N: 3,
    P: { ra: 10, rc: 12, r1: 20, r2: 22, Hs: 54, Aw: 64, Lw: 42, Ew: 44, Ww: 104, rw: 9 } },
  { id: 'taper', zh: '渐隐笔画', en: 'Tapered', tex: 'taper', markTex: 'morph', sig: 4, track: 14, gap: 20, Lt: 26,
    P: { hw: 6.5, ra: 8.5, rc: 10.5, r1: 19, r2: 21, Hs: 56, Aw: 64, Lw: 42, Ew: 44, Ww: 104, rw: 7 } },
  { id: 'dots', zh: '星尘字', en: 'Particles', tex: 'particles', markTex: 'particles', sig: 3.6, track: 15, gap: 20,
    P: { hw: 10.5, ra: 7, rc: 9, r1: 15.5, r2: 17.5, Hs: 52, Aw: 62, Lw: 40, Ew: 42, Ww: 102, rw: 6.5, barK: .9, s0: -28, e0: 142 } },
  { id: 'contour', zh: '等高线', en: 'Contour', tex: 'contour', markTex: 'lines', sig: 4, track: 15, gap: 20,
    P: { hw: 10.8, ra: 7, rc: 9, r1: 15.5, r2: 17.5, Hs: 52, Aw: 62, Lw: 40, Ew: 42, Ww: 102, rw: 6.5, barK: .9, s0: -28, e0: 142 } },
  { id: 'under', zh: '暗流', en: 'Undercurrent', tex: 'solid', markTex: 'lines', sig: 4, track: 14, gap: 18, vgrad: false, under: true,
    P: { hw: 6, ra: 9, rc: 11, r1: 19.5, r2: 21.5, Hs: 56, Aw: 64, Lw: 42, Ew: 44, Ww: 104, rw: 7 } },
];
const EMPH = [
  { id: 'none', zh: '不强调', en: 'all equal' },
  { id: 'tex', zh: '质感对比', en: 'H·A·S textured, L·E hairline' },
  { id: 'col', zh: '颜色对比', en: 'H·A·S in colour, L·E muted' },
  { id: 'size', zh: '大小对比', en: 'L·E as small capitals' },
];
/* parameters of one letter under a design + emphasis + context (pitch/lw matter for the bundle) */
function letterParams(D, ch, ctx, emph, wk) {
  const P = Object.assign({ wk }, D.P);
  const key = HAS.has(ch);
  if (D.tex === 'bundle') { const N = emph === 'tex' && !key ? 1 : (emph === 'size' || emph === 'col' || emph === 'none' ? D.N : (key ? D.N : D.N)); P.N = N; P.hw = (N - 1) / 2 * ctx.pitch + ctx.lw / 2; P.dmax = N > 1 ? P.hw : 0; if (N === 1) { P.hw = ctx.lw / 2 + .2; } P.ra = Math.max(P.ra, P.dmax + 3); P.rc = Math.max(P.rc, P.dmax + 4); P.rw = Math.max(P.rw, P.dmax + 3); }
  if (emph === 'size' && !key) P.cap = 78;
  if (emph === 'tex' && !key) { P.hw = D.tex === 'bundle' ? P.hw : 2.4; P.ra = Math.max(P.ra, 9); P.rc = Math.max(P.rc, 11); P.r1 = 19.5; P.r2 = 21.5; P.Hs = 56; P.Aw = 64; P.Lw = 42; P.Ew = 44; P.Ww = 104; P.barK = 1; P.s0 = -32; P.e0 = 146; P.dmax = 0; }
  return P;
}
/* the word in a design: ops in word units (cap 100) + width */
const _woCache = new Map();
function wordOps(D, str, ctx, emph = 'none', wk = 1) {
  const key = [D.id, D.tex, D.vgrad, D.under, str, emph, wk, ctx.th.ink, r2(ctx.pitch), r2(ctx.lw), ctx.rows.length, ctx.rows[0] ? r2(ctx.rows[0].y) : 0, ctx.tfn(100)].join('|');
  const hit = _woCache.get(key); if (hit) return hit;
  const out = wordOps0(D, str, ctx, emph, wk); if (_woCache.size > 400) _woCache.clear(); _woCache.set(key, out); return out;
}
function wordOps0(D, str, ctx, emph = 'none', wk = 1) {
  const word = setWord(str, ch => letterParams(D, ch, ctx, emph, wk), D.track);
  if (emph === 'col') word.letters.forEach(L => { if (!HAS.has(L.ch)) L.col = () => ctx.th.mist; });
  const main = emph === 'tex' ? word.letters.filter(L => HAS.has(L.ch)) : word.letters, hair = emph === 'tex' ? word.letters.filter(L => !HAS.has(L.ch)) : [];
  let ops = [];
  if (main.length) switch (D.tex) {
    case 'stripes': ops = texStripes(word, ctx, main); break;
    case 'particles': ops = texParticles(word, ctx, main); break;
    case 'bundle': ops = texBundleWord(word, ctx, main); break;
    case 'taper': ops = texTaper(word, ctx, main, { Lt: D.Lt }); break;
    case 'water': ops = texWater(word, ctx, main, { yw: D.yw, b: D.b }); break;
    case 'contour': ops = texContour(word, ctx, main); break;
    default: ops = texSolid(word, ctx, main, { vgrad: D.vgrad });
  }
  if (hair.length) ops.push(...(D.tex === 'bundle' ? texBundleWord(word, ctx, hair) : texSolid(word, ctx, hair, { vgrad: false })));
  return { ops, w: word.w, word };
}
/* construction overlay for a word: the circles the letters are built on, skeleton, cap + base lines */
function constructionOps(word, theme) {
  const col = theme === 'dark' ? '#E9C97C' : '#A8844A', ops = [];
  ops.push(S(`M-8 0H${r2(word.w + 8)}M-8 100H${r2(word.w + 8)}`, .5, col, { dash: [2, 2], a: .7 }));
  for (const L of word.letters) {
    const lops = [];
    for (const s of L.g.strokes) lops.push(S(PL(s.pts), .55, col, { a: .9, cap: 'round', join: 'round' }));
    for (const a of L.g.arcs) { lops.push(O(a.c[0], a.c[1], 1.1, col)); lops.push(S(circPath(a.c[0], a.c[1], a.r), .45, col, { a: .75 })); lops.push(S(circPath(a.c[0], a.c[1], a.r + L.g.P.hw), .3, col, { a: .45 })); if (a.r > L.g.P.hw) lops.push(S(circPath(a.c[0], a.c[1], a.r - L.g.P.hw), .3, col, { a: .45 })); }
    ops.push(Gp(lops, { tx: L.x }));
  }
  return ops;
}
/* undercurrent: the mark's lower lines continue under the word, faintly, and fade out */
function underOps(ctx, xs, xe, th) {
  const ops = [];
  for (const row of ctx.rows) {
    if (row.y < 42) continue;
    const y = row.y, run = []; for (let x = xs; x <= xe; x += 3) run.push([x, y, 1]);
    const d = ribbon(run, () => ctx.lw / 2 * .9), c = letterCol(th, .1, row.u), a = .42 * (.55 + .45 * row.u);
    ops.push(GF(d, xs, xe, [[0, c, .05], [.14, c, a], [.7, c, a], [1, c, 0]]));
  }
  return ops;
}

/* ---------- lockups ---------- */
const MS = 1.12; // the mark runs a little past the cap height in the inline lockup, like a swash W
// (superseded by a later declaration) function inlineCtx(D, theme) {
//   const pitch = WH.step * WH.S * MS, lw = 1.55 * WH.S * MS, ty = 100 - 100 * MS;
//   const phase = ((FLOW_Y - WH.Y0) * WH.S) * MS + ty;
//   const uFn = y => clamp(((y - ty) / (WH.S * MS) + WH.Y0 - 38) / 56, 0, 1);
//   return { th: LTH[theme] || LTH.light, pitch, lw, sig: D.sig, rows: rowsFor(pitch, phase, uFn), tfn: x => 0 };
// }
function lockInlineD(D, k, theme, o = {}) {
  const emph = o.emph || 'none', ctx = inlineCtx(D, theme);
  const e = whaleExtent(k), S_ = WH.S, markW = (e.x1 - WH.X0) * S_ * MS, hx = markW + (D.gap ?? 20);
  // word width first (tfn needs it), then the real pass
  let W = wordOps(D, 'HALES', Object.assign({}, ctx, { rows: [] }), emph, o.wk || 1);
  ctx.tfn = x => x / W.w; W = wordOps(D, 'HALES', ctx, emph, o.wk || 1);
  if (o.solid) { // the smallest sizes: solid mark, solid letters of the same silhouettes
    const D2 = Object.assign({}, D, { tex: 'solid', vgrad: false, under: false });
    W = wordOps(D2, 'HALES', ctx, emph === 'tex' ? 'none' : emph, o.wk || 1); // a hairline would vanish at this size
  }
  const mark = o.solid ? whaleMarkOps(k, 'lines', theme, { solid: true }) : whaleMarkOps(k, o.markTex || D.markTex, theme, { lw: 1.55, dotScale: 1.15 });
  const ops = [];
  if (D.under && !o.solid) ops.push(Gp(underOps(ctx, -(D.gap ?? 20) + 2, W.w + 30, ctx.th), { tx: hx }));
  ops.push(Gp(mark, { s: MS, ty: 100 - 100 * MS }), Gp(W.ops, { tx: hx }));
  if (o.construct) ops.push(Gp(constructionOps(W.word, theme), { tx: hx }));
  const box = [-6, Math.min(-30, (e.y0 - WH.Y0 - 22) * S_ * MS + 100 - 100 * MS), hx + W.w + 10, Math.max(106, (e.y1 - WH.Y0 + 4) * S_ * MS + 100 - 100 * MS)];
  return { box, ops, w: W.w, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function lockStackD(D, k, theme, o = {}) {
  const emph = o.emph || 'none', ctx = inlineCtx(D, theme);
  const b = whaleBoxCap(k), mw = b[2] - b[0], mh = b[3] - b[1], target = (o.ratio || 1.32) * mw;
  let W = wordOps(D, 'WHALES', Object.assign({}, ctx, { rows: [] }), emph, o.wk || 1);
  ctx.tfn = x => x / W.w; W = wordOps(D, 'WHALES', ctx, emph, o.wk || 1); // the wordmark is one fixed artwork, scaled as a unit
  const ws = target / W.w, ww = W.w * ws, cx = Math.max(mw, ww) / 2, ty = mh + 16;
  const ops = [Gp(whaleMarkOps(k, o.markTex || D.markTex, theme, {}), { tx: cx - mw / 2 - b[0], ty: -b[1] }), Gp(W.ops, { tx: cx - ww / 2, ty, s: ws })];
  const box = [-12, -8, 2 * cx + 12, ty + 100 * ws + 12];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function wordAloneD(D, str, theme, o = {}) {
  const ctx = inlineCtx(D, theme); let W = wordOps(D, str, Object.assign({}, ctx, { rows: [] }), o.emph || 'none', o.wk || 1);
  ctx.tfn = x => x / W.w; W = wordOps(D, str, ctx, o.emph || 'none', o.wk || 1);
  const ops = [...W.ops]; if (o.construct) ops.push(...constructionOps(W.word, theme));
  const box = [-8, -14, W.w + 10, 114];
  return { box, ops, w: W.w, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}

/* ===== Round 10 — one family, deformed letter by letter.
   Base: the arc monoline (lines + circular arcs, round terminals). Each letter has variants that carry its meaning
   (H = Human, A = AI, S = Science, E = the three S's), and the word has connections (shared bar, merged legs, shared foot,
   a line flowing in from the whale). Everything is still skeleton strokes, so the same textures ink it. ===== */

const dotStroke = (p, r) => st([p, [p[0], p[1] + .01]], r, ['round', 'round'], { dot: true });
const legGeom = (P, Aw, ra) => {
  const { hw, cap: C } = P, Cc = [hw + Aw / 2, hw + ra], PL_ = [hw, C - hw], PR = [hw + Aw, C - hw];
  const tp = (Q, side) => { const v = sub(Q, Cc), d = len(v), be = Math.atan2(v[1], v[0]), ga = Math.acos(clamp(ra / d, -1, 1)); const cs = [be + ga, be - ga].map(a => ({ p: [Cc[0] + ra * Math.cos(a), Cc[1] + ra * Math.sin(a)], a: a / D2R })); return cs.reduce((m, q) => (side < 0 ? q.p[0] < m.p[0] : q.p[0] > m.p[0]) ? q : m); };
  const TL = tp(PL_, -1), TR = tp(PR, 1);
  let aL = ((TL.a % 360) + 360) % 360, aR = ((TR.a % 360) + 360) % 360; if (aR < aL) aR += 360;
  const xAt = (A, B, y) => A[0] + (B[0] - A[0]) * (y - A[1]) / (B[1] - A[1]);
  return { Cc, PL_, PR, TL, TR, aL, aR, xl: y => xAt(PL_, TL.p, y), xr: y => xAt(PR, TR.p, y) };
};

/* ---- H: std · ii (two people) · arch (a bridge) · hands (two bars hooked) ---- */
function glyphH2(P, v = 'std', o = {}) {
  const { hw, cap: C } = P, Hs = P.Hs * P.wk, xL = hw, xR = hw + Hs, barY = o.barY ?? (v === 'ii' ? 54 : 50);
  const strokes = [], arcs = [];
  const stemTop = v === 'ii' ? 3 * hw + hw * .7 : hw;
  strokes.push(st(lineSamples([xL, stemTop], [xL, C - hw]), hw, ['round', 'round']), st(lineSamples([xR, stemTop], [xR, C - hw]), hw, ['round', 'round']));
  if (v === 'ii') strokes.push(dotStroke([xL, hw], hw), dotStroke([xR, hw], hw));
  if (o.bar !== 'none') {
    if (v === 'arch') { const c = [hw + Hs / 2, barY + 12], r = Math.hypot(Hs / 2, 12); let a0 = Math.atan2(barY - c[1], xL - c[0]) / D2R, a1 = Math.atan2(barY - c[1], xR - c[0]) / D2R; a0 = ((a0 % 360) + 360) % 360; a1 = ((a1 % 360) + 360) % 360; if (a1 < a0) a1 += 360; strokes.push(st(arcSamples(c, r, a0, a1), hw * .92, ['butt', 'butt'], { bar: true })); arcs.push({ c, r }); }
    else if (v === 'hands') { const m = hw + Hs / 2, off = hw * 1.05; strokes.push(st(lineSamples([xL, barY - off], [m + hw * 1.3, barY - off]), hw * .78, ['butt', 'round'], { bar: true }), st(lineSamples([m - hw * 1.3, barY + off], [xR, barY + off]), hw * .78, ['round', 'butt'], { bar: true })); }
    else strokes.push(st(lineSamples([xL, barY], [xR, barY]), hw * P.barK, ['butt', 'butt'], { bar: true }));
  }
  return { adv: xR + hw, strokes, arcs, meta: { xL, xR, barY } };
}
/* ---- A: std · star (a four-point star for the apex: the AI spark, a star) · ai (an i standing inside Λ) · node (a ring for the apex) ---- */
function glyphA2(P, v = 'std', o = {}) {
  const { hw, cap: C } = P, Aw = P.Aw * P.wk, ra = v === 'node' ? Math.max(P.ra, hw * 1.7) : P.ra, G = legGeom(P, Aw, ra);
  const strokes = [], arcs = [], extras = [], barY = o.barY ?? C * P.yA;
  const legL = () => lineSamples(G.PL_, G.TL.p), legR = () => lineSamples(G.TR.p, G.PR);
  if (v === 'star') {
    const R = hw * 2.5, c = [G.Cc[0], hw + ra - 2], yCut = c[1] + R * .3 + hw; // the star is the apex; the legs reach up between its lower arms
    const cutL = [G.xl(yCut), yCut], cutR = [G.xr(yCut), yCut];
    strokes.push(st(lineSamples(G.PL_, cutL), hw, ['round', 'round']), st(lineSamples(cutR, G.PR), hw, ['round', 'round']));
    extras.push({ kind: 'fill', d: sparkle(c, R, .3, 0) });
  } else if (v === 'node') {
    strokes.push(st(legL(), hw, ['round', 'butt']), st(legR(), hw, ['butt', 'round']));
    const ring = arcSamples(G.Cc, ra, 0, 360); strokes.push(st(ring, hw * .9, ['butt', 'butt']));
    arcs.push({ c: G.Cc, r: ra });
  } else {
    const right = o.rightVertical ? [...arcSamples(G.Cc, ra, G.aL, 360), ...lineSamples([G.Cc[0] + ra, G.Cc[1]], [G.Cc[0] + ra, C - hw])] : [...arcSamples(G.Cc, ra, G.aL, G.aR), ...legR()];
    strokes.push(st(joinPts(legL(), right), hw, ['round', o.openEnd ? 'butt' : 'round']));
    arcs.push({ c: G.Cc, r: ra });
  }
  if (v === 'ai') { const xc = G.Cc[0]; strokes.push(st(lineSamples([xc, C - hw], [xc, C * .60]), hw, ['round', 'round']), dotStroke([xc, C * .60 - hw - hw * .7 - hw], hw)); }
  const xr = y => o.rightVertical ? G.Cc[0] + ra : G.xr(y);
  if (o.bar !== 'none' && v !== 'ai') { const tr = P.dmax || 0; strokes.push(st(lineSamples([G.xl(barY) + tr, barY], [xr(barY) - tr, barY]), hw * P.barK, ['butt', 'butt'], { bar: true })); }
  const adv = o.rightVertical ? G.Cc[0] + ra + hw : Aw + 2 * hw;
  return { adv, strokes, arcs, extras, meta: { xl: G.xl, xr, barY, G } };
}
/* ---- L: the foot can run on under the E ---- */
function glyphL2(P, o = {}) {
  const { hw, cap: C } = P, Lw = P.Lw * P.wk, rc = P.rc, x1 = hw + Lw + (o.footExtra || 0);
  const r = roundedPts([[hw, hw], [hw, C - hw], [x1, C - hw]], [rc]);
  return { adv: Lw + 2 * hw, arcs: r.arcs, strokes: [st(r.pts, hw, ['round', o.footExtra ? 'round' : 'round'])] };
}
/* ---- A + L merged: the A's right leg stands up straight and is the L's stem; one stroke from foot to foot ---- */
function glyphAL(P, v = 'std', o = {}) {
  const { hw, cap: C } = P, Aw = P.Aw * P.wk, Lw = P.Lw * P.wk, ra = P.ra, rc = P.rc, G = legGeom(P, Aw, ra);
  const xv = G.Cc[0] + ra, x1 = xv + Lw * .92 + (o.footExtra || 0);
  const corner = roundedPts([[xv, G.Cc[1]], [xv, C - hw], [x1, C - hw]], [rc]);
  const pts = joinPts(lineSamples(G.PL_, G.TL.p), arcSamples(G.Cc, ra, G.aL, 360), corner.pts);
  const strokes = [st(pts, hw, ['round', 'round'])], arcs = [{ c: G.Cc, r: ra }, ...corner.arcs], extras = [];
  const barY = o.barY ?? C * P.yA;
  if (v === 'ai') { const xc = (G.xl(C - hw) + xv) / 2 - 1; strokes.push(st(lineSamples([xc, C - hw], [xc, C * .60]), hw, ['round', 'round']), dotStroke([xc, C * .60 - hw - hw * .7 - hw], hw)); }
  else if (o.bar !== 'none') strokes.push(st(lineSamples([G.xl(barY), barY], [xv, barY]), hw * P.barK, ['butt', 'butt'], { bar: true }));
  if (v === 'star') { const R = hw * 2.3; extras.push({ kind: 'fill', d: sparkle([G.Cc[0], R * .78], R, .3, 0) }); }
  return { adv: x1 + hw - (o.footExtra || 0), strokes, arcs, extras, meta: { xl: G.xl, xr: () => xv, barY } };
}
/* ---- E: std · lines (≡ — three lines, no stem: Science · Sensemaking · Society, and the whale's streamlines) ---- */
function glyphE2(P, v = 'std', o = {}) {
  const { hw, cap: C } = P, Ew = P.Ew * P.wk, rc = P.rc, strokes = [], arcs = [];
  if (v === 'lines') {
    const x0 = hw, x1 = hw + Ew * .92;
    strokes.push(st(lineSamples([x0, hw], [x1, hw]), hw, ['round', 'round']), st(lineSamples([x0, C * .5], [x1 - Ew * .1, C * .5]), hw, ['round', 'round']));
    if (!o.noBottom) strokes.push(st(lineSamples([x0, C - hw], [x1, C - hw]), hw, ['round', 'round']));
    return { adv: Ew * .92 + 2 * hw, strokes, arcs, meta: { x0, x1 } };
  }
  const x1 = hw + Ew;
  if (o.noBottom) { const r = roundedPts([[x1, hw], [hw, hw], [hw, C - hw]], [rc]); strokes.push(st(r.pts, hw, ['round', 'butt'])); arcs.push(...r.arcs); }
  else { const r = roundedPts([[x1, hw], [hw, hw], [hw, C - hw], [x1, C - hw]], [rc, rc]); strokes.push(st(r.pts, hw, ['round', 'round'])); arcs.push(...r.arcs); }
  strokes.push(st(lineSamples([hw + (P.dmax || 0), C * .5], [hw + Ew * .86, C * .5]), hw * P.barK, ['butt', 'round'], { bar: true }));
  return { adv: Ew + 2 * hw, strokes, arcs, meta: { x0: hw, x1 } };
}
/* ---- S: std · dots (a ball at each end: bonds, electrons) · int (∫ — runs past cap and baseline) · spray (the top hook evaporates into dots, like the tail tip) ---- */
function glyphS2(P, v = 'std') {
  const { hw } = P;
  if (v === 'int') {
    const e = 13, C = 100 + 2 * e, Q = Object.assign({}, P, { cap: C, s0: -16, e0: 164 });
    const g = glyphS(Q); const k = 100 / C;
    g.strokes.forEach(s => { s.pts = s.pts.map(p => [p[0] * k, p[1] - e]); }); g.arcs = g.arcs.map(a => ({ c: [a.c[0] * k, a.c[1] - e], r: a.r * k })); g.adv *= k;
    return g;
  }
  const Q = v === 'spray' ? Object.assign({}, P, { s0: -58 }) : P;
  const g = glyphS(Q); g.extras = [];
  const r1 = P.r1, O1 = g.arcs[0].c, O2 = g.arcs[1].c;
  if (v === 'dots') {
    const a0 = P.s0 * D2R, a1 = P.e0 * D2R;
    g.strokes.push(dotStroke([O1[0] + r1 * Math.cos(a0), O1[1] + r1 * Math.sin(a0)], hw * 1.35), dotStroke([O2[0] + P.r2 * Math.cos(a1), O2[1] + P.r2 * Math.sin(a1)], hw * 1.35));
  }
  if (v === 'spray') { // the hook breaks into dots that rise up and to the right, like the whale's tail tip
    const a0 = -46 * D2R, T = [O1[0] + r1 * Math.cos(a0), O1[1] + r1 * Math.sin(a0)];
    for (let i = 0; i < 6; i++) { const d = hw * 1.9 + i * hw * 1.55, ang = (-62 + i * 6) * D2R, p = [T[0] + d * Math.cos(ang), T[1] + d * Math.sin(ang)]; g.strokes.push(dotStroke(p, hw * (0.78 - i * .1))); }
  }
  return g;
}

/* ---- the catalog (for the board) ---- */
const VAR = {
  H: [{ id: 'std', zh: '标准', note: '两竖一横。' }, { id: 'ii', zh: '两个人', note: '两根竖笔各断成一个 i：两个人站在一起，横杠是牵着的手。' }, { id: 'arch', zh: '桥', note: '横杠拱成一道桥，人与人之间的连接；拱也是一段圆弧，和标志同源。' }, { id: 'hands', zh: '握手', note: '横杠断成两段、上下错开相扣，像两只手握在一起。' }],
  A: [{ id: 'std', zh: '标准', note: '两腿一尖一横，尖是一个圆。' }, { id: 'star', zh: '星', note: '尖端换成一颗四角星：AI 的通用符号 ✦，也是问卷里的星辰。' }, { id: 'ai', zh: 'A 里有 i', note: '去掉横杠，Λ 里站着一个 i：一个字母拼出 AI。' }, { id: 'node', zh: '节点', note: '尖端是一个空心圆，两腿从圆上切出：网络里的一个节点。' }],
  E: [{ id: 'std', zh: '标准', note: '一竖三横，角是圆角。' }, { id: 'lines', zh: '三条线', note: '去掉竖笔只剩三条线：Science · Sensemaking · Society，也是鲸身上的流线。' }],
  S: [{ id: 'std', zh: '标准', note: '两个圆加一条切线。' }, { id: 'dots', zh: '球棍', note: '两端各一个球：化学键、轨道上的电子。' }, { id: 'int', zh: '积分', note: '∫：上下各出头 13，科学与数学的记号；和 Koff. 的 f 一样是一个出头的字母。' }, { id: 'spray', zh: '星尘', note: '上端的钩散成一串点，和鲸尾尖一模一样：词的开头和结尾互相呼应。' }],
};
const CON = [
  { id: 'HA', zh: 'H–A 一条横线', note: 'H 的横杠穿过右竖、越过字距、成为 A 的横杠：Human 和 AI 由一条线连着。' },
  { id: 'WH', zh: '线从鲸里来', note: '这条横线再向左延伸，从鲸尾下方淡入：是鲸身上的一条线流进了字里。（需要 H–A）' },
  { id: 'AL', zh: 'A–L 合体', note: 'A 的右腿站直，就是 L 的竖笔；一笔从 A 的左脚画到 L 的脚尖。' },
  { id: 'LE', zh: 'L–E 共用底线', note: 'L 的脚一直延伸到 E 的右端，E 不再画底线。' },
];

/* ---- compose the word from a spec: { H, A, E, S, con: [...] } ---- */
const KERN2 = { HA: -3, AL: -4, LE: -9, 'AL-E': -9, ES: 0, WH: -2 };
function composeWord(spec, P0, o = {}) {
  const P = prm(P0), con = new Set(spec.con || []), track = o.track ?? 14, gap = o.gap ?? 20;
  const HA = con.has('HA'), AL = con.has('AL'), LE = con.has('LE'), WH = con.has('WH') && HA && !o.withW; // no whale to flow from in the stacked word
  const barY = HA ? 52 : undefined;
  const gE = glyphE2(P, spec.E, { noBottom: LE });
  const eBarsW = gE.meta.x1 - gE.meta.x0, kLE = LE ? 0 : KERN2.LE; // how far the foot must run under the E
  const footExtra = LE ? (track + kLE + 2 * P.hw + eBarsW) : 0;
  const items = [];
  const hKeeps = spec.H === 'arch' || spec.H === 'hands'; // these H's keep their own bar; the shared line then runs from H's right stem into A
  items.push({ ch: 'H', g: glyphH2(P, spec.H, { bar: HA && !hKeeps ? 'none' : 'std', barY: HA && !hKeeps ? barY : undefined }) });
  if (AL) items.push({ ch: 'AL', g: glyphAL(P, spec.A, { bar: HA ? 'none' : 'std', barY, footExtra }) });
  else { items.push({ ch: 'A', g: glyphA2(P, spec.A, { bar: HA ? 'none' : 'std', barY }) }); items.push({ ch: 'L', g: glyphL2(P, { footExtra }) }); }
  items.push({ ch: 'E', g: gE }); items.push({ ch: 'S', g: glyphS2(P, spec.S) });
  if (o.withW) items.unshift({ ch: 'W', g: glyphW(P) });
  // position
  let x = 0; const letters = [];
  items.forEach((it, i) => {
    if (i > 0) { const prev = items[i - 1].ch.slice(-1), k = it.ch === 'E' ? kLE : (KERN2[prev + it.ch] ?? 0); x += track + k; }
    finishGlyph(it.g, P, it.ch); letters.push({ ch: it.ch, x, g: it.g }); x += it.g.adv;
  });
  const w = x;
  // connections drawn across letters live in a pseudo-letter at x = 0
  const joins = { adv: 0, strokes: [], arcs: [], extras: [], P };
  if (HA) {
    const H = letters.find(l => l.ch === 'H'), A = letters.find(l => l.ch === 'A' || l.ch === 'AL');
    const x0 = H.x + (hKeeps ? H.g.meta.xR : H.g.meta.xL), xEnd = spec.A === 'ai' ? A.x + A.g.meta.xl(barY) + P.hw * .2 : A.x + A.g.meta.xr(barY);
    joins.strokes.push(st(lineSamples([x0, barY], [xEnd, barY]), P.hw * P.barK, ['butt', 'butt'], { bar: true }));
    if (WH) { // the same line, fading in from under the whale's tail
      const xs = -(gap + 9), run = []; for (let xx = xs; xx <= x0 + 1; xx += 2) run.push([xx, barY, 1]);
      const d = ribbon(run, p => P.hw * P.barK * lerp(.12, 1, Math.pow(sm(xs, x0 - 4, p[0]), .8)));
      joins.extras.push({ kind: 'gf', d, x0: xs, x1: x0, stops: [[0, 0], [.35, .5], [1, 1]] });
    }
  }
  finishGlyph(joins, P, '~'); letters.push({ ch: '~', x: 0, g: joins });
  return { letters, w, str: 'HALES', spec };
}
/* bounding boxes + coarse points, like glyph() does */
function finishGlyph(g, P, ch) {
  g.P = g.P || P; g.ch = ch; g.extras = g.extras || [];
  g.strokes.forEach(s => { const xs = s.pts.map(p => p[0]), ys = s.pts.map(p => p[1]); s.bb = [Math.min(...xs) - s.hw, Math.min(...ys) - s.hw, Math.max(...xs) + s.hw, Math.max(...ys) + s.hw];
    const dp = [s.pts[0]]; let acc = 0; for (let i = 1; i < s.pts.length; i++) { acc += len(sub(s.pts[i], s.pts[i - 1])); if (acc >= 2.4 || i === s.pts.length - 1) { dp.push(s.pts[i]); acc = 0; } } s.dp = dp; });
  return g;
}
/* extras (filled star, fading line) → ops, coloured like the letter */
function renderExtras(word, ctx, sel) {
  const ops = [];
  for (const L of sel) {
    if (!L.g.extras || !L.g.extras.length) continue;
    const t = letterT(ctx, L), c = colOf(ctx, L), lops = [];
    for (const e of L.g.extras) {
      if (e.kind === 'fill') lops.push(F(e.d, c(t, .2)));
      else if (e.kind === 'gf') { const col = c(ctx.tfn(L.x + (e.x0 + e.x1) / 2), .5); lops.push(GF(e.d, e.x0, e.x1, e.stops.map(([q, a]) => [q, col, a]))); }
    }
    ops.push(Gp(lops, { tx: L.x }));
  }
  return ops;
}

/* ===== Round 10 lockups ===== */
const BASE_P = { hw: 6.2, ra: 9, rc: 11, r1: 19.5, r2: 21.5, Hs: 56, Aw: 64, Lw: 42, Ew: 44, Ww: 104, rw: 7 };
const STRIPE_P = { hw: 10.5, ra: 7, rc: 9, r1: 15.5, r2: 17.5, Hs: 52, Aw: 62, Lw: 40, Ew: 42, Ww: 102, rw: 6.5, barK: .9, s0: -28, e0: 142 };
const PRESETS = [
  { id: 'handshake', zh: '牵手', en: 'Hand in hand', H: 'ii', A: 'star', E: 'lines', S: 'std', con: ['HA'] },
  { id: 'oneline', zh: '一条线', en: 'One line', H: 'std', A: 'std', E: 'lines', S: 'spray', con: ['HA', 'WH'] },
  { id: 'ai', zh: 'A 里有 i', en: 'An i in the A', H: 'std', A: 'ai', E: 'lines', S: 'dots', con: ['LE'] },
  { id: 'stars', zh: '星辰', en: 'Stars', H: 'ii', A: 'star', E: 'lines', S: 'spray', con: [] },
  { id: 'nodes', zh: '节点', en: 'Nodes', H: 'arch', A: 'node', E: 'std', S: 'dots', con: [] },
  { id: 'integral', zh: '积分', en: 'Integral', H: 'hands', A: 'std', E: 'lines', S: 'int', con: [] },
  { id: 'merged', zh: '合体', en: 'Merged', H: 'std', A: 'std', E: 'lines', S: 'std', con: ['HA', 'AL', 'LE'] },
  { id: 'onetrick', zh: '只动一处', en: 'One trick', H: 'std', A: 'star', E: 'std', S: 'std', con: [] },
];
const _w2Cache = new Map();
function word2Ops(spec, ctx, o = {}) {
  const key = JSON.stringify([spec, o.tex, o.withW, o.mute, ctx.th.ink, r2(ctx.pitch), ctx.rows.length, ctx.tfn(100)]);
  const hit = _w2Cache.get(key); if (hit) return hit;
  const P = o.tex === 'stripes' ? STRIPE_P : BASE_P;
  const word = composeWord(spec, P, { track: o.tex === 'stripes' ? 15 : 14, gap: 20, withW: o.withW });
  if (o.mute) word.letters.forEach(L => { if (L.ch === 'L' || L.ch === 'E') L.col = () => ctx.th.mist; });
  const ops = o.tex === 'stripes' ? texStripes(word, ctx, word.letters) : texSolid(word, ctx, word.letters, { vgrad: true });
  ops.push(...renderExtras(word, ctx, word.letters));
  const out = { ops, w: word.w, word }; if (_w2Cache.size > 300) _w2Cache.clear(); _w2Cache.set(key, out); return out;
}
function lockInline2(spec, k, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), e = whaleExtent(k), S_ = WH.S, markW = (e.x1 - WH.X0) * S_ * MS, hx = markW + 20;
  let W = word2Ops(spec, Object.assign({}, ctx, { rows: [] }), o); ctx.tfn = x => x / W.w; W = word2Ops(spec, ctx, o);
  const mark = o.solid ? whaleMarkOps(k, 'lines', theme, { solid: true }) : whaleMarkOps(k, o.markTex || 'lines', theme, { lw: 1.55, dotScale: 1.15 });
  const ops = [Gp(mark, { s: MS, ty: 100 - 100 * MS }), Gp(W.ops, { tx: hx })];
  if (o.construct) ops.push(Gp(constructionOps(W.word, theme), { tx: hx }));
  const box = [-6, Math.min(-30, (e.y0 - WH.Y0 - 22) * S_ * MS + 100 - 100 * MS), hx + W.w + 10, Math.max(116, (e.y1 - WH.Y0 + 4) * S_ * MS + 100 - 100 * MS)];
  return { box, ops, w: W.w, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function lockStack2(spec, k, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), b = whaleBoxCap(k), mw = b[2] - b[0], mh = b[3] - b[1], target = (o.ratio || 1.32) * mw;
  const oo = Object.assign({}, o, { withW: true });
  let W = word2Ops(spec, Object.assign({}, ctx, { rows: [] }), oo); ctx.tfn = x => x / W.w; W = word2Ops(spec, ctx, oo);
  const ws = target / W.w, ww = W.w * ws, cx = Math.max(mw, ww) / 2, ty = mh + 16;
  const ops = [Gp(whaleMarkOps(k, o.markTex || 'lines', theme, {}), { tx: cx - mw / 2 - b[0], ty: -b[1] }), Gp(W.ops, { tx: cx - ww / 2, ty, s: ws })];
  const box = [-12, -8, 2 * cx + 12, ty + 100 * ws + 18];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function wordAlone2(spec, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), oo = Object.assign({}, o, { withW: o.withW !== false });
  let W = word2Ops(spec, Object.assign({}, ctx, { rows: [] }), oo); ctx.tfn = x => x / W.w; W = word2Ops(spec, ctx, oo);
  const ops = [...W.ops]; if (o.construct) ops.push(...constructionOps(W.word, theme));
  const box = [-8, -18, W.w + 10, 118];
  return { box, ops, w: W.w, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
/* a single letter variant, for the catalog */
function glyphTile(ch, v, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), P = prm(BASE_P);
  let g; if (ch === 'H') g = glyphH2(P, v); else if (ch === 'A') g = glyphA2(P, v); else if (ch === 'E') g = glyphE2(P, v); else if (ch === 'S') g = glyphS2(P, v); else g = glyphL2(P);
  finishGlyph(g, P, ch);
  const word = { letters: [{ ch, x: 0, g }], w: g.adv, str: ch }; ctx.tfn = x => .3;
  const ops = [...texSolid(word, ctx, word.letters, { vgrad: true }), ...renderExtras(word, ctx, word.letters)];
  if (o.construct) ops.push(...constructionOps(word, theme));
  const box = [-10, -20, g.adv + 10, 120];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}

/* ===== Round 11 — real typefaces, three quiet moves.
   The word is set in a real font (L, E and any untouched letter are the font's own glyphs). Three letters may be redrawn in
   the same stem, width and bar height as that font — measured from the rendered font at load time, so they always match:
     A → Ai   the top of the A bends into an arch with a small break at the right shoulder: the arch's end is the dot of an i,
              the right stem below is the i's body and still the A's right leg; the crossbar stays.
     H → A    the H's bar splits into two slightly offset arcs that hook together in the middle; the right one runs on
              across the gap and becomes the A's crossbar.
     S        starts from a hollow point, runs along itself to a solid point; a thin companion line inside the top bowl. ===== */

const FONTS3 = [
  { id: 'futura', name: 'Futura', css: '"Futura", "Futura-Medium", "Jost", sans-serif', note: '本机有 Futura 时就是 Futura（macOS 自带）；没有时用 Jost（Futura 的开源复刻）。最几何：尖 A、圆 O、细长比例。' },
  { id: 'ubuntu', name: 'Ubuntu', css: '"Ubuntu", sans-serif', note: '人文几何：端头方切、转角柔和、字腔开阔。和圆弧构造的标志最容易相处。' },
  { id: 'outfit', name: 'Outfit', css: '"Outfit", sans-serif', note: '当代几何：比 Futura 温和，比 Ubuntu 工整；科技公司常用，中性。' },
  { id: 'noto', name: 'Noto Sans SC', css: '"Noto Sans SC", "Noto Sans CJK SC", "Source Han Sans SC", sans-serif', note: '中英同一个家族：网站上的中文说明和字标可以用同一套字；拉丁部分偏 grotesque，最"不设计"。' },
];
const MOVES = [
  { id: 'ai', zh: 'A → Ai', note: '把 A 的上部弯成圆拱，在右肩留一个小断口。圆端变成 i 的点，下面的右竖变成 i 的身体，同时仍是 A 的右腿；横杠保留，所以第一眼还是 A，第二眼才看见 Ai。' },
  { id: 'ha', zh: 'H → A', note: 'H 的横杠分成两段略微错位的弧线，在中央扣合；右边那段继续向 A 延伸，接上 A 自己的横杠。H 的两侧像相向伸出的手，Human 和 AI 的联系就发生在字母之间。' },
  { id: 's', zh: 'S', note: 'S 从一个空心端点出发，沿着自身的曲线走到实心端点；内侧多一条细的伴随线，呼应鲸身的流线。待证问题 → 追踪 → 证据：S 自己就是这段过程的路径。' },
];

/* ---------- measuring a font: everything the redrawn letters need, in cap units (cap = 100, baseline y = 100) ---------- */
const _fmCache = new Map();
function measureFont(F, weight = 400) {
  const key = F.id + ':' + weight; if (_fmCache.has(key)) return _fmCache.get(key);
  const PX = 240, cv = measureFont._cv || (measureFont._cv = document.createElement('canvas')), ctx = cv.getContext('2d', { willReadFrequently: true });
  cv.width = 520; cv.height = 400;
  const font = `${weight} ${PX}px ${F.css}`; ctx.font = font; ctx.textBaseline = 'alphabetic';
  const capPx = ctx.measureText('H').actualBoundingBoxAscent || PX * .7, u = 100 / capPx; // px → units
  const M = { font, u, fs: PX * u, letters: {} };
  for (const ch of 'HALESW') { const m = ctx.measureText(ch); M.letters[ch] = { adv: m.width * u, l: -m.actualBoundingBoxLeft * u, r: m.actualBoundingBoxRight * u }; }
  // bitmap scans
  const scan = (ch) => { ctx.clearRect(0, 0, cv.width, cv.height); ctx.fillStyle = '#000'; ctx.font = font; ctx.fillText(ch, 60, 300); return ctx.getImageData(0, 0, cv.width, cv.height).data; };
  const ink = (d, x, y) => d[(Math.round(y) * cv.width + Math.round(x)) * 4 + 3] > 128;
  const runsRow = (d, y, x0, x1) => { const out = []; let s = null; for (let x = x0; x <= x1; x++) { const k = ink(d, x, y); if (k && s == null) s = x; if (!k && s != null) { out.push([s, x - 1]); s = null; } } if (s != null) out.push([s, x1]); return out; };
  const runsCol = (d, x, y0, y1) => { const out = []; let s = null; for (let y = y0; y <= y1; y++) { const k = ink(d, x, y); if (k && s == null) s = y; if (!k && s != null) { out.push([s, y - 1]); s = null; } } if (s != null) out.push([s, y1]); return out; };
  const toU = px => (px - 60) * u, toUy = py => 100 + (py - 300) * u; // canvas px → units
  // H: stem width from a row at 25% cap; bar from the centre column
  { const d = scan('H'), L = M.letters.H, y = 300 - capPx * .75, rr = runsRow(d, y, 40, 500);
    M.stem = rr.length ? (rr[0][1] - rr[0][0] + 1) * u : 12;
    const xc = 60 + (L.l + L.r) / 2 / u, rc = runsCol(d, xc, 300 - capPx - 5, 305).filter(r => r[1] - r[0] > 2);
    const bar = rc.length ? rc[0] : [300 - capPx * .55, 300 - capPx * .45];
    M.barH = { y: toUy((bar[0] + bar[1]) / 2), t: (bar[1] - bar[0] + 1) * u }; }
  // A: crossbar (second run down the centre column), leg centres at the bar height, leg thickness
  { const d = scan('A'), L = M.letters.A, xc = 60 + (L.l + L.r) / 2 / u;
    const rc = runsCol(d, xc, 300 - capPx - 5, 305).filter(r => r[1] - r[0] >= 1);
    const bar = rc.length >= 2 ? rc[1] : (rc.length ? rc[0] : [300 - capPx * .4, 300 - capPx * .3]);
    const by = (bar[0] + bar[1]) / 2, rr = runsRow(d, by, 40, 500);
    M.barA = { y: toUy(by), t: (bar[1] - bar[0] + 1) * u, legL: rr.length ? toU((rr[0][0] + rr[0][1]) / 2) : L.l + M.stem / 2, legR: rr.length > 1 ? toU((rr[rr.length - 1][0] + rr[rr.length - 1][1]) / 2) : L.r - M.stem / 2 };
    const r85 = runsRow(d, 300 - capPx * .15, 40, 500); M.legT = r85.length ? (r85[0][1] - r85[0][0] + 1) * u : M.stem; }
  _fmCache.set(key, M); return M;
}

/* ---------- the redrawn letters (stroke skeletons in the same format as before; hw = half the font's stem) ---------- */
const btt = (pts, hw, o = {}) => st(pts, hw, ['butt', 'butt'], o);
/* A → Ai: arch + break + i-dot; width 0.86 of the font's A */
function drawAi(M) {
  const L = M.letters.A, hw = M.stem / 2, w = (L.r - L.l) * .86, x0 = L.l, r = (w - 2 * hw) / 2, c = [x0 + hw + r, hw + r];
  const aEnd = -28; // where the arch stops: the dot of the i
  const strokes = [
    btt(lineSamples([x0 + hw, c[1]], [x0 + hw, 100]), hw),                               // left stem
    st(joinPts(lineSamples([x0 + hw, c[1] + .01], [x0 + hw, c[1]]), arcSamples(c, r, 180, 360 + aEnd)), hw, ['butt', 'round']), // arch ending in a round dot
  ];
  const yEnd = c[1] + r * Math.sin(aEnd * D2R), xR = x0 + w - hw, yTop = yEnd + hw + hw * .9; // the gap at the shoulder
  strokes.push(btt(lineSamples([xR, yTop], [xR, 100]), hw));                               // right stem = the i's body = A's right leg
  strokes.push(btt(lineSamples([x0 + hw, M.barA.y], [xR, M.barA.y]), M.barA.t / 2, { bar: true })); // the A's crossbar, at the font's height
  return { adv: L.adv, strokes, arcs: [{ c, r }], extras: [], meta: { xL: x0 + hw, xR, barY: M.barA.y, barT: M.barA.t, inkR: x0 + w } };
}
/* H → A: two interlocking bar pieces; the right one is returned separately so it can run on into the A */
function drawHlink(M) {
  const L = M.letters.H, hw = M.stem / 2, xL = L.l + hw, xR = L.r - hw, yb = M.barH.y, tb = M.barH.t / 2, xc = (xL + xR) / 2, a = tb * 1.5, o = tb * 5.2, k = tb * 6.2;
  const stems = [btt(lineSamples([xL, 0], [xL, 100]), hw), btt(lineSamples([xR, 0], [xR, 100]), hw)];
  const left = catmull([[xL, yb], [xc - k, yb], [xc - k * .45, yb + a], [xc + k * .2, yb + a * .75], [xc + o, yb - a * .55]], 12);
  const right = catmull([[xc - o, yb + a * .55], [xc - k * .2, yb - a * .75], [xc + k * .45, yb - a], [xc + k, yb], [xR, yb]], 12);
  return { adv: L.adv, strokes: [...stems, btt(left, tb, { bar: true }), btt(right, tb, { bar: true })], arcs: [], extras: [], meta: { xL, xR, yb, tb } };
}
/* the bridge from H's right stem to the A's crossbar (word coordinates) */
function drawBridge(xFrom, yFrom, xTo, yTo, t) {
  const n = 40, pts = []; for (let i = 0; i <= n; i++) { const s = i / n, e = s * s * (3 - 2 * s); pts.push([lerp(xFrom, xTo, s), lerp(yFrom, yTo, e)]); }
  return btt(pts, t, { bar: true });
}
/* S: hollow start, solid end, a thin companion line inside. The centreline is a smooth spline through the points a
   classic geometric S passes, sized to the font's own S width and stem. */
/* centreline of a geometric S: two circular bowls (stacked, touching at mid-height) joined by a cubic spine with matching
   tangents, then stretched in x to the font's S width. s0 / e0: terminal angles on the top / bottom bowl. */
function sCentre(w, hw, s0 = -22, e0 = 154) {
  const Hd = 100 - 2 * hw, Wd = w - 2 * hw, r = Hd / 4, kx = (Wd / 2) / r;
  const O1 = [r, hw + r], O2 = [r, 100 - hw - r], aA = 150, aB = -30;
  const P0 = [O1[0] + r * Math.cos(aA * D2R), O1[1] + r * Math.sin(aA * D2R)], P1 = [O2[0] + r * Math.cos(aB * D2R), O2[1] + r * Math.sin(aB * D2R)];
  const T = [Math.sin(aA * D2R), -Math.cos(aA * D2R)], Lh = len(sub(P1, P0)) / 2.6;
  const spine = []; for (let i = 0; i <= 30; i++) spine.push(bz(P0, add(P0, mul(T, Lh)), sub(P1, mul(T, Lh)), P1, i / 30));
  const pts = joinPts(arcSamples(O1, r, s0, aA - 360, 1), spine, arcSamples(O2, r, aB, e0, 1));
  return { pts: pts.map(p => [hw + p[0] * kx, p[1]]), iSpine: arcSamples(O1, r, s0, aA - 360, 1).length };
}
function drawS(M) {
  const L = M.letters.S, hw = M.stem / 2 * .96, w = L.r - L.l;
  const SC = sCentre(w, hw), C = SC.pts.map(p => [p[0] + L.l, p[1]]), cl = cumLen(C);
  const ringR = hw * 1.3, ringW = hw * .7, dotR = hw * 1.15;
  const at = s => { let i = 1; while (i < cl.length - 1 && cl[i] < s) i++; const k = (s - cl[i - 1]) / (cl[i] - cl[i - 1] || 1); return lerpP(C[i - 1], C[i], k); };
  const from = s => { const out = [at(s)]; for (let i = 0; i < C.length; i++) if (cl[i] > s) out.push(C[i]); return out; };
  const main = from(hw * .5), clm = cumLen(main), Lt = cl[cl.length - 1] * .3; // the stroke starts thin at the ring and grows to full weight
  const hwFn = j => lerp(ringW / 2, hw, sstep(0, Lt, clm[Math.min(j, clm.length - 1)]));
  const Tstart = C[0], Tend = C[C.length - 1];
  // companion line: inside the top bowl, from just past the ring to the middle of the spine
  const iEnd = SC.iSpine + 19, seg = C.slice(0, iEnd + 1), bowlC = [L.l + w / 2, hw + (100 - 2 * hw) * .25];
  const o1 = offsetPts(seg, hw * 1.95), o2 = offsetPts(seg, -hw * 1.95), q = Math.round(seg.length * .3);
  const innerAll = len(sub(o1[q], bowlC)) < len(sub(o2[q], bowlC)) ? o1 : o2, cli = cumLen(innerAll); let i0 = 0; while (i0 < innerAll.length - 1 && cli[i0] < hw * 1.7) i0++;
  const inner = innerAll.slice(i0);
  const strokes = [st(main, hw, ['butt', 'round'], { hwFn }), dotStroke(Tend, dotR), st(arcSamples(Tstart, ringR, 0, 360, .8), ringW / 2, ['butt', 'butt'], { ring: true })];
  return { adv: L.adv, strokes, arcs: [], extras: [{ kind: 'taper', pts: inner, hw: hw * .42 }], meta: { ring: Tstart, dot: Tend } };
}

/* ---------- set the word: real glyphs + redrawn letters ---------- */
function setFontWord(F, weight, moves, str = 'HALES', track = 6) {
  const M = measureFont(F, weight), letters = []; let x = 0;
  const on = id => moves.includes(id);
  str.split('').forEach((ch, i) => {
    if (i > 0) x += track;
    const Lm = M.letters[ch] || M.letters.H; let item = { ch, x, text: true, adv: Lm.adv, l: Lm.l, r: Lm.r };
    if (ch === 'A' && on('ai')) item = Object.assign(item, { text: false, g: drawAi(M) });
    if (ch === 'H' && on('ha')) item = Object.assign(item, { text: false, g: drawHlink(M) });
    if (ch === 'S' && on('s')) item = Object.assign(item, { text: false, g: drawS(M) });
    if (item.g) finishGlyph(item.g, prm({ hw: M.stem / 2 }), ch);
    letters.push(item); x += Lm.adv;
  });
  const joins = { strokes: [], arcs: [], extras: [], adv: 0 };
  if (on('ha')) { // the bridge: from H's right stem to the A's crossbar (the font's own bar, or the Ai's)
    const H = letters.find(l => l.ch === 'H'), A = letters.find(l => l.ch === 'A');
    const xFrom = H.x + H.g.meta.xR, yFrom = H.g.meta.yb, yTo = A.g ? A.g.meta.barY : M.barA.y, xTo = A.x + (A.g ? A.g.meta.xL : M.barA.legL) + M.stem * .1;
    joins.strokes.push(drawBridge(xFrom, yFrom, xTo, yTo, H.g.meta.tb));
  }
  finishGlyph(joins, prm({ hw: M.stem / 2 }), '~'); letters.push({ ch: '~', x: 0, g: joins, text: false, adv: 0 });
  return { F, M, weight, letters, w: x, str };
}
/* ops: text for real glyphs (vertical gradient fill), strokes for redrawn letters, extras */
const GTXT = (t, x, y, ff, fs, fw, y0, y1, stops, o = {}) => Object.assign({ k: 'gtxt', t, x, y, ff, fs, fw, y0, y1, stops }, o);
function fontWordOps(word, ctx, o = {}) {
  const ops = [], th = ctx.th;
  for (const L of word.letters) {
    const t = L.ch === '~' && L.g.strokes.length ? ctx.tfn(L.g.strokes[0].pts.reduce((a, p) => a + p[0], 0) / L.g.strokes[0].pts.length) : ctx.tfn(L.x + L.adv / 2), c = (q, u) => letterCol(th, q, u);
    if (L.text) { ops.push(GTXT(L.ch, L.x, 100, word.F.css, word.M.fs, word.weight, 0, 100, [[0, c(t, 0), 1], [1, c(t, 1), 1]])); continue; }
    const strokes = L.g.strokes.filter(s => !s.ring), rings = L.g.strokes.filter(s => s.ring);
    const d = strokes.map(s => polyPath(strokePoly(s.pts, s.hwFn || s.hw, s.caps))).join('');
    const lops = [];
    if (d) lops.push(GV(d, 0, 100, [[0, c(t, 0), 1], [1, c(t, 1), 1]]));
    for (const s of rings) { const cen = L.g.meta.ring, R = len(sub(s.pts[0], cen)); lops.push(O(cen[0], cen[1], R - s.hw * .9, th.bg)); lops.push(F(polyPath(strokePoly(s.pts, s.hw, s.caps)), c(t, .25), {})); } // a bg disc under a thin ring: the hollow point
    for (const e of (L.g.extras || [])) if (e.kind === 'taper') { // thin companion line, tapered at both ends
      const n = e.pts.length, poly = strokePoly(e.pts, (j) => e.hw * Math.pow(Math.sin(Math.PI * clamp(j / (n - 1), 0, 1)), .45), ['round', 'round']);
      lops.push(F(polyPath(poly), c(t, .3)));
    }
    ops.push(Gp(lops, { tx: L.x }));
  }
  return ops;
}
/* ---------- lockups ---------- */
function fontInline3(F, weight, moves, k, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), e = whaleExtent(k), S_ = WH.S, markW = (e.x1 - WH.X0) * S_ * MS, hx = markW + (o.gap ?? 16);
  const word = setFontWord(F, weight, o.solid ? [] : moves, 'HALES', o.track ?? 6); ctx.tfn = x => x / word.w; // the small solid version keeps the plain letters
  const wops = fontWordOps(word, ctx);
  const mark = o.solid ? whaleMarkOps(k, 'lines', theme, { solid: true }) : whaleMarkOps(k, o.markTex || 'lines', theme, { lw: 1.55, dotScale: 1.15 });
  const ops = [Gp(mark, { s: MS, ty: 100 - 100 * MS }), Gp(wops, { tx: hx })];
  const box = [-6, Math.min(-30, (e.y0 - WH.Y0 - 22) * S_ * MS + 100 - 100 * MS), hx + word.w + 10, Math.max(112, (e.y1 - WH.Y0 + 4) * S_ * MS + 100 - 100 * MS)];
  return { box, ops, word, hx, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function fontStack3(F, weight, moves, k, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), b = whaleBoxCap(k), mw = b[2] - b[0], mh = b[3] - b[1], target = (o.ratio || 1.32) * mw;
  const word = setFontWord(F, weight, moves, 'WHALES', o.track ?? 6); ctx.tfn = x => x / word.w;
  const wops = fontWordOps(word, ctx);
  const ws = target / word.w, ww = word.w * ws, cx = Math.max(mw, ww) / 2, ty = mh + 16;
  const ops = [Gp(whaleMarkOps(k, o.markTex || 'lines', theme, {}), { tx: cx - mw / 2 - b[0], ty: -b[1] }), Gp(wops, { tx: cx - ww / 2, ty, s: ws })];
  const box = [-12, -8, 2 * cx + 12, ty + 100 * ws + 18];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function fontWordAlone3(F, weight, moves, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), word = setFontWord(F, weight, moves, o.str || 'WHALES', o.track ?? 6); ctx.tfn = x => x / word.w;
  const ops = fontWordOps(word, ctx);
  const box = [-8, -18, word.w + 10, 118];
  return { box, ops, word, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
/* zoom: a crop of the word around one move */
function fontZoom3(F, weight, moves, move, theme) {
  const ctx = inlineCtx({ sig: 5 }, theme), word = setFontWord(F, weight, moves, 'HALES', 6); ctx.tfn = x => x / word.w;
  const keep = move === 'ai' ? ['A'] : move === 'ha' ? ['H', 'A', '~'] : ['S'];
  const ops = fontWordOps(Object.assign({}, word, { letters: word.letters.filter(l => keep.includes(l.ch)) }), ctx), at = ch => word.letters.find(l => l.ch === ch);
  let box;
  if (move === 'ai') { const A = at('A'); box = [A.x + A.l - 5, -12, A.x + A.r + 5, 112]; }
  else if (move === 'ha') { const H = at('H'), A = at('A'); box = [H.x + H.l - 5, -8, A.x + A.r + 5, 108]; }
  else { const S = at('S'); box = [S.x + S.l - 5, -14, S.x + S.r + 12, 114]; }
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}

/* ===== Round 12 — the same idea (a real typeface, a few quiet moves), reworked:
     H–A   共轴: the H's bar drops to the A's bar height and runs straight into the A's own bar — one bar for two letters.
           相接: the same, with a thin slanted seam at the H's centre: two halves meeting.
     A     内含: an arch with splayed legs; the right shoulder's round end parts from the right leg → an i.
           斜置: the font's pointed A; a dot and a gap cut out of the right leg → an oblique i.
           切肩: asymmetric arch, right side upright; the shoulder is cut off → the i.
     S     不动 / 渐隐 (the top terminal thins and fades like the whale's lines) / 流线 (three streamlines at the mark's pitch).
     L·E   收短: L's foot and E's middle bar a little shorter, so the shared bar has room to read. ===== */

const GROUPS = [
  { id: 'ha', zh: 'H–A', opts: [{ id: 'none', zh: '不动' }, { id: 'axis', zh: '共轴', en: 'Shared axis', note: 'H 的横杠下移到 A 横杠的高度，向右穿过字距，和 A 自己的横杠连成一笔。Human 与 AI 共用一条支撑线。' }, { id: 'seam', zh: '相接', en: 'Soft contact', note: '同样共轴，但 H 横杠的两半在中央以一道斜切缝相接；缝只在放大时出现。两侧像相向伸出的手。' }] },
  { id: 'a', zh: 'A', opts: [{ id: 'none', zh: '不动' }, { id: 'arch', zh: '内含', en: 'AI within', note: 'A 改成略向外张开的圆拱；右肩的圆端与右腿分开，恰好是一个 i。横杠保留，第一眼仍是 A。' }, { id: 'oblique', zh: '斜置', en: 'Oblique i', note: '保留尖顶 A，在右斜腿中切出一颗圆点和一段间隔；下面的斜腿就是一个倾斜的 i。点不是装饰，是从腿上分出来的。' }, { id: 'shoulder', zh: '切肩', en: 'Human curve', note: '左腿外张、右腿立直、拱顶略偏左；右肩末端切开形成 i。理性的 A 和柔和的曲线并存。' }] },
  { id: 's', zh: 'S', opts: [{ id: 'plain', zh: '不动' }, { id: 'fade', zh: '渐隐', en: 'Fading end', note: '只动上端：笔画向末端渐细、渐淡，像鲸身上每一条线的收尾。整个词从鲸的线开始，到一条线结束。' }, { id: 'lines', zh: '流线', en: 'Streamlines', note: 'S 用标志的三条线画：间距、粗细都和鲸的线一样，总宽度正好是一个笔画。词的两端是同一种东西。' }] },
];
const DEFAULT_SPEC = { ha: 'axis', a: 'arch', s: 'fade', le: true };

/* ---------- drawn letters ---------- */
const orient = poly => { let a = 0; for (let i = 0; i < poly.length; i++) { const p = poly[i], q = poly[(i + 1) % poly.length]; a += p[0] * q[1] - q[0] * p[1]; } return a < 0 ? poly.slice().reverse() : poly; };
function drawH2(M, o = {}) {
  const L = M.letters.H, hw = M.stem / 2, xL = L.l + hw, xR = L.r - hw, yb = M.barA.y, tb = M.barA.t / 2;
  const strokes = [btt(lineSamples([xL, 0], [xL, 100]), hw), btt(lineSamples([xR, 0], [xR, 100]), hw)], polys = [];
  if (o.seam) { // two halves with a slanted seam at the centre
    const xc = (xL + xR) / 2, s = Math.max(1.2, tb * .34), k = tb * Math.tan(28 * D2R);
    polys.push([[xL, yb - tb], [xc - s / 2 + k, yb - tb], [xc - s / 2 - k, yb + tb], [xL, yb + tb]]);
    polys.push([[xc + s / 2 + k, yb - tb], [xR, yb - tb], [xR, yb + tb], [xc + s / 2 - k, yb + tb]]);
  } else strokes.push(btt(lineSamples([xL, yb], [xR, yb]), tb, { bar: true }));
  return { adv: L.adv, strokes, polys, extras: [], meta: { xL, xR, yb, tb } };
}
/* A 内含: splayed legs, an arch, the right shoulder parts from the right leg */
function drawAarch(M) {
  const L = M.letters.A, hw = M.stem / 2, w = (L.r - L.l) * .94, x0 = L.l, yb = M.barA.y, tb = M.barA.t / 2;
  const fl = [x0 + hw, 100], fr = [x0 + w - hw, 100], r = (w - 2 * hw) / 2 * .84, C = [x0 + w / 2, hw + r];
  const tp = (Q, side) => { const v = sub(Q, C), d = len(v), be = Math.atan2(v[1], v[0]), ga = Math.acos(clamp(r / d, -1, 1)); const cs = [be + ga, be - ga].map(a => ({ p: [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)], a: a / D2R })); return cs.reduce((m, q) => (side < 0 ? q.p[0] < m.p[0] : q.p[0] > m.p[0]) ? q : m); };
  const TL = tp(fl, -1), TR = tp(fr, 1); let aL = ((TL.a % 360) + 360) % 360; const aEnd = 360 - 24; // the arch ends at the right shoulder
  const dn = (p, q) => sub(p, mul(nrm(sub(q, p)), 10)); // start the legs under the baseline; the clip cuts the feet flat
  const arch = joinPts(lineSamples(dn(fl, TL.p), TL.p), arcSamples(C, r, aL, aEnd));
  const pEnd = arch[arch.length - 1], yCut = pEnd[1] + hw + hw * .95; // the right leg starts a gap below the shoulder's round end
  const ptAt = y => { const t = (y - fr[1]) / (TR.p[1] - fr[1]); return lerpP(fr, TR.p, t); };
  const strokes = [st(arch, hw, ['butt', 'round']), btt(lineSamples(dn(fr, TR.p), ptAt(yCut)), hw)];
  const xl = y => lerpP(fl, TL.p, (y - fl[1]) / (TL.p[1] - fl[1]))[0], xr = y => ptAt(y)[0];
  strokes.push(btt(lineSamples([xl(yb), yb], [xr(yb), yb]), tb, { bar: true }));
  return { adv: L.adv, strokes, polys: [], extras: [], clipY: true, meta: { legL: xl(yb), legR: xr(yb), yb } };
}
/* A 斜置: the pointed A, a dot and a gap cut from the right leg */
function drawAoblique(M) {
  const L = M.letters.A, yb = M.barA.y, tb = M.barA.t / 2, legT = M.legT, xc = (L.l + L.r) / 2;
  const fl = [L.l + legT / 2, 100], fr = [L.r - legT / 2, 100], apex = [xc, 0];
  // leg thickness perpendicular to the leg
  const ang = Math.atan2(100, xc - fl[0]), th = legT * Math.sin(ang), hw = th / 2;
  const up = p => add(p, mul(nrm(sub(apex, p)), 28)), dn = p => sub(p, mul(nrm(sub(apex, p)), 10)); // past the apex and under the baseline; the clip cuts both flat
  const legL = lineSamples(dn(fl), up(fl));
  // the cut: centred at 44% height on the right leg
  const Lr = len(sub(up(fr), fr)), u = nrm(sub(up(fr), fr)), sAt = y => (fr[1] - y) / Math.sin(ang);
  const sC = sAt(43), half = th * 1.05, dotR = th * .46;
  const lower = lineSamples(dn(fr), add(fr, mul(u, sC - half))), upper = lineSamples(add(fr, mul(u, sC + half)), up(fr));
  const dot = add(fr, mul(u, sC));
  const strokes = [btt(legL, hw), btt(lower, hw), btt(upper, hw), dotStroke(dot, dotR)];
  const xl = y => fl[0] + (apex[0] - fl[0]) * (fl[1] - y) / 100, xr = y => fr[0] + (apex[0] - fr[0]) * (fr[1] - y) / 100;
  strokes.push(btt(lineSamples([xl(yb), yb], [xr(yb), yb]), tb, { bar: true }));
  return { adv: L.adv, strokes, polys: [], extras: [], clipY: true, meta: { legL: xl(yb), legR: xr(yb), yb } };
}
/* A 切肩: left leg splayed, right side upright, arch shifted left, the shoulder cut off */
function drawAshoulder(M) {
  const L = M.letters.A, hw = M.stem / 2, w = (L.r - L.l) * .9, x0 = L.l, yb = M.barA.y, tb = M.barA.t / 2;
  const fl = [x0 + hw, 100], xR = x0 + w - hw, r = (w - 2 * hw) * .46, C = [xR - r, hw + r];
  const tp = Q => { const v = sub(Q, C), d = len(v), be = Math.atan2(v[1], v[0]), ga = Math.acos(clamp(r / d, -1, 1)); const cs = [be + ga, be - ga].map(a => ({ p: [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a)], a: a / D2R })); return cs.reduce((m, q) => q.p[0] < m.p[0] ? q : m); };
  const TL = tp(fl); let aL = ((TL.a % 360) + 360) % 360; const aEnd = 360 - 16;
  const dn = (p, q) => sub(p, mul(nrm(sub(q, p)), 10));
  const arch = joinPts(lineSamples(dn(fl, TL.p), TL.p), arcSamples(C, r, aL, aEnd)), pEnd = arch[arch.length - 1];
  const yTop = pEnd[1] + hw * .5 + hw * 1.1; // the upright stem starts a gap under the cut shoulder
  const strokes = [btt(arch, hw), btt(lineSamples([xR, yTop], [xR, 100]), hw)];
  const xl = y => lerpP(fl, TL.p, (y - fl[1]) / (TL.p[1] - fl[1]))[0];
  strokes.push(btt(lineSamples([xl(yb), yb], [xR, yb]), tb, { bar: true }));
  return { adv: L.adv, strokes, polys: [], extras: [], clipY: true, meta: { legL: xl(yb), legR: xR, yb } };
}
/* S 渐隐: the spline S; the stroke thins and pales toward the top terminal (a gradient along x — the top hook runs left) */
function drawSfade(M) {
  const L = M.letters.S, hw = M.stem / 2 * .97, w = L.r - L.l, C = sCentre(w, hw, -14, 154).pts.map(p => [p[0] + L.l, p[1]]), cl = cumLen(C), tot = cl[cl.length - 1], Lt = tot * .22;
  const wf = j => lerp(.2, 1, Math.pow(sstep(0, Lt, cl[j]), .85));
  const iEnd = cl.findIndex(s => s >= Lt);
  const head = strokePoly(C.slice(0, iEnd + 2), j => hw * wf(j), ['butt', 'butt']), rest = strokePoly(C.slice(iEnd), j => hw * wf(iEnd + j), ['butt', 'butt']);
  return { adv: L.adv, strokes: [], polys: [], extras: [{ kind: 'gfpoly', pts: head, x0: C[0][0], x1: C[iEnd][0], mixTip: .9 }, { kind: 'poly', pts: rest }], meta: {} };
}
/* S 流线: three lines along the S at the mark's pitch and weight */
function drawSlines(M, ctx) {
  const L = M.letters.S, p = ctx.pitch, lw = ctx.lw, hw = p + lw / 2, w = L.r - L.l;
  const C = sCentre(w, hw, -16, 150).pts.map(q => [q[0] + L.l, q[1]]);
  const lines = [-p, 0, p].map(d => offsetPts(C, d));
  return { adv: L.adv, strokes: [], polys: [], extras: [{ kind: 'lines', lines, lw }], meta: {} };
}
/* L and E with a little less reach */
function drawL2(M) { const L = M.letters.L, hw = M.stem / 2, tb = M.barA.t / 2; return { adv: L.adv, strokes: [btt(lineSamples([L.l + hw, 0], [L.l + hw, 100]), hw), btt(lineSamples([L.l, 100 - tb], [L.l + (L.r - L.l) * .9, 100 - tb]), tb)], polys: [], extras: [], meta: {} }; }
function drawE2(M) { const L = M.letters.E, hw = M.stem / 2, tb = M.barA.t / 2, w = L.r - L.l, x = L.l; return { adv: L.adv, strokes: [btt(lineSamples([x + hw, 0], [x + hw, 100]), hw), btt(lineSamples([x, tb], [x + w, tb]), tb), btt(lineSamples([x, 50], [x + w * .8, 50]), tb), btt(lineSamples([x, 100 - tb], [x + w, 100 - tb]), tb)], polys: [], extras: [], meta: {} }; }

/* ---------- the word ---------- */
function setFontWord2(F, weight, spec, ctx, str = 'HALES', track = 6) {
  const M = measureFont(F, weight), letters = []; let x = 0;
  str.split('').forEach((ch, i) => {
    if (i > 0) x += track;
    const Lm = M.letters[ch] || M.letters.H; let item = { ch, x, text: true, adv: Lm.adv, l: Lm.l, r: Lm.r };
    if (ch === 'H' && spec.ha !== 'none') item = Object.assign(item, { text: false, g: drawH2(M, { seam: spec.ha === 'seam' }) });
    if (ch === 'A' && spec.a !== 'none') item = Object.assign(item, { text: false, g: spec.a === 'arch' ? drawAarch(M) : spec.a === 'oblique' ? drawAoblique(M) : drawAshoulder(M) });
    if (ch === 'S' && spec.s !== 'plain') { const mk = { fade: () => drawSfade(M), lines: () => drawSlines(M, ctx), converge: () => drawSconverge(M, ctx), diverge: () => drawSconverge(M, ctx, true), split: () => drawSsplit(M), thin: () => drawSthin(M, ctx), endpoint: () => drawSendpoint(M), tail: () => drawStail(M), orbit: () => drawSorbit(M, ctx, 'orbit', spec.sbase), trail: () => drawSorbit(M, ctx, 'trail', spec.sbase), twin: () => drawSorbit(M, ctx, 'twin', spec.sbase), trace: () => drawSorbit(M, ctx, 'trace', spec.sbase), ring: () => drawSorbit(M, ctx, 'ring', spec.sbase), extend: () => drawSorbit(M, ctx, 'extend', spec.sbase) }[spec.s]; if (mk) item = Object.assign(item, { text: false, g: mk() }); }
    if (spec.le && ch === 'L') item = Object.assign(item, { text: false, g: drawL2(M) });
    if (spec.le && ch === 'E') item = Object.assign(item, { text: false, g: drawE2(M) });
    if (item.g) finishGlyph(item.g, prm({ hw: M.stem / 2 }), ch);
    letters.push(item); x += item.g ? item.g.adv : Lm.adv;
  });
  const joins = { strokes: [], polys: [], extras: [], adv: 0 };
  if (spec.ha !== 'none') { // the bar runs on from the H's right stem into the A's bar (the font's own, or the drawn one)
    const H = letters.find(l => l.ch === 'H'), A = letters.find(l => l.ch === 'A');
    const xTo = A.x + (A.g ? A.g.meta.legL : M.barA.legL) + M.stem * .15;
    joins.strokes.push(btt(lineSamples([H.x + H.g.meta.xR, M.barA.y], [xTo, M.barA.y]), M.barA.t / 2, { bar: true }));
  }
  finishGlyph(joins, prm({ hw: M.stem / 2 }), '~'); letters.push({ ch: '~', x: 0, g: joins, text: false, adv: 0 });
  return { F, M, weight, letters, w: x, str, spec };
}
function fontWordOps2(word, ctx) {
  const ops = [], th = ctx.th;
  for (const L of word.letters) {
    const xm = L.ch === '~' && L.g.strokes.length ? L.g.strokes[0].pts.reduce((a, p) => a + p[0], 0) / L.g.strokes[0].pts.length : L.x + L.adv / 2;
    const t = ctx.tfn(xm), c = (q, u) => letterCol(th, q, u), grad = [[0, c(t, 0), 1], [1, c(t, 1), 1]];
    if (L.text) { ops.push(GTXT(L.ch, L.x, 100, word.F.css, word.M.fs, word.weight, 0, 100, grad)); continue; }
    let d = L.g.strokes.map(s => polyPath(strokePoly(s.pts, s.hwFn || s.hw, s.caps))).join('') + (L.g.polys || []).map(p => polyPath(orient(p))).join('');
    const lops = [], under = [];
    for (const e of (L.g.extras || [])) {
      if (e.kind === 'poly') d += polyPath(orient(e.pts));
      else if (e.kind === 'gfpoly') { const col = c(t, .15); lops.push(GF(polyPath(orient(e.pts)), e.x0, e.x1, [[0, mixHex(col, th.bg, e.mixTip), 1], [.55, mixHex(col, th.bg, e.mixTip * .45), 1], [1, col, 1]])); }
      else if (e.kind === 'gf') { const col = c(t, .3); lops.push(GF(e.d, e.x0, e.x1, e.stops.map(([q, a]) => [q, col, a]))); }
      else if (e.kind === 'thin') { const col = ctx.accCol || c(t, e.u ?? .55); for (const ln of e.lines) (e.under ? under : lops).push(S(PL(ln), e.lw, col, { cap: 'round', join: 'round', a: e.a ?? 1 })); }
      else if (e.kind === 'ribbons') { const col = ctx.accCol || c(t, e.u ?? .55); for (const rb of e.ribbons) lops.push(F(polyPath(rb), col, { a: e.a ?? 1 })); }
      else if (e.kind === 'dots') { const col = ctx.accCol || c(t, e.u ?? .55); for (const d0 of e.dots) lops.push(O(d0[0], d0[1], d0[2], col, { a: e.a ?? 1 })); }
      else if (e.kind === 'lines') for (const ln of e.lines) lops.push(GSV(PL(ln), e.lw, 0, 100, grad, { cap: 'butt', join: 'round' }));
    }
    if (d) lops.unshift(GV(d, 0, 100, grad));
    lops.unshift(...under);
    ops.push(L.g.clipY ? Gp([capClip(2000, lops, 0, 100)], { tx: L.x }) : Gp(lops, { tx: L.x }));
  }
  return ops;
}
/* ---------- lockups ---------- */
function fontInline4(F, weight, spec, k, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), e = whaleExtent(k), S_ = WH.S, markW = (e.x1 - WH.X0) * S_ * MS, hx = markW + (o.gap ?? 16);
  const sp = o.solid ? { ha: 'none', a: 'none', s: 'plain', le: false } : spec;
  const word = setFontWord2(F, weight, sp, ctx, 'HALES', o.track ?? 6); ctx.tfn = x => x / word.w;
  const wops = fontWordOps2(word, ctx);
  const mark = o.solid ? whaleMarkOps(k, 'lines', theme, { solid: true }) : whaleMarkOps(k, o.markTex || 'lines', theme, { lw: 1.55, dotScale: 1.15 });
  const ops = [Gp(mark, { s: MS, ty: 100 - 100 * MS }), Gp(wops, { tx: hx })];
  const box = [-6, Math.min(-30, (e.y0 - WH.Y0 - 22) * S_ * MS + 100 - 100 * MS), hx + word.w + 10, Math.max(112, (e.y1 - WH.Y0 + 4) * S_ * MS + 100 - 100 * MS)];
  return { box, ops, word, hx, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function fontStack4(F, weight, spec, k, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), b = whaleBoxCap(k), mw = b[2] - b[0], mh = b[3] - b[1], target = (o.ratio || 1.32) * mw;
  const word = setFontWord2(F, weight, spec, ctx, 'WHALES', o.track ?? 6); ctx.tfn = x => x / word.w;
  const wops = fontWordOps2(word, ctx), ws = target / word.w, ww = word.w * ws, cx = Math.max(mw, ww) / 2, ty = mh + 16;
  const ops = [Gp(whaleMarkOps(k, o.markTex || 'lines', theme, {}), { tx: cx - mw / 2 - b[0], ty: -b[1] }), Gp(wops, { tx: cx - ww / 2, ty, s: ws })];
  const box = [-12, -8, 2 * cx + 12, ty + 100 * ws + 18];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function fontWordAlone4(F, weight, spec, theme, o = {}) {
  const ctx = inlineCtx({ sig: 5 }, theme), word = setFontWord2(F, weight, spec, ctx, o.str || 'WHALES', o.track ?? 6); ctx.tfn = x => x / word.w;
  const ops = fontWordOps2(word, ctx), box = [-8, -18, word.w + 10, 118];
  return { box, ops, word, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function fontZoom4(F, weight, spec, group, theme) {
  const ctx = inlineCtx({ sig: 5 }, theme), word = setFontWord2(F, weight, spec, ctx, 'HALES', 6); ctx.tfn = x => x / word.w;
  const keep = group === 'ha' ? ['H', 'A', '~'] : group === 'a' ? ['A'] : ['S'], at = ch => word.letters.find(l => l.ch === ch);
  const ops = fontWordOps2(Object.assign({}, word, { letters: word.letters.filter(l => keep.includes(l.ch)) }), ctx);
  let box;
  if (group === 'a') { const A = at('A'); box = [A.x + A.l - 5, -12, A.x + A.r + 5, 112]; }
  else if (group === 'ha') { const H = at('H'), A = at('A'); box = [H.x + H.l - 5, -8, A.x + A.r + 5, 108]; }
  else { const S = at('S'); box = [S.x + S.l - 12, -22, S.x + Math.max(S.r, S.g ? S.g.adv : 0) + 12, 122]; }
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}

/* ===== Round 13 — the S on its own. Each option is one geometric idea about what the S stands for:
   discovery, policy, sensemaking. All on the same spline S, sized to the font. ===== */
function sCentre2(w, hw, s0 = -14, e0 = 154) {
  const Hd = 100 - 2 * hw, Wd = w - 2 * hw, r = Hd / 4, kx = (Wd / 2) / r;
  const O1 = [r, hw + r], O2 = [r, 100 - hw - r], aA = 150, aB = -30;
  const P0 = [O1[0] + r * Math.cos(aA * D2R), O1[1] + r * Math.sin(aA * D2R)], P1 = [O2[0] + r * Math.cos(aB * D2R), O2[1] + r * Math.sin(aB * D2R)];
  const T = [Math.sin(aA * D2R), -Math.cos(aA * D2R)], Lh = len(sub(P1, P0)) / 2.6;
  const top = arcSamples(O1, r, s0, aA - 360, 1), spine = []; for (let i = 0; i <= 30; i++) spine.push(bz(P0, add(P0, mul(T, Lh)), sub(P1, mul(T, Lh)), P1, i / 30));
  const bot = arcSamples(O2, r, aB, e0, 1);
  const X = p => [hw + p[0] * kx, p[1]];
  const pts = joinPts(top.map(X), spine.map(X), bot.map(X));
  const near = q => { let bi = 0, bd = 1e9; const Q = X(q); pts.forEach((p, i) => { const d = len(sub(p, Q)); if (d < bd) { bd = d; bi = i; } }); return bi; };
  return { pts, i0: near(P0), i1: near(P1), O1, O2, r, kx, X };
}
function sGeom(M, o = {}) {
  const L = M.letters.S, hw = (o.hw ?? M.stem / 2 * .97), w = L.r - L.l, G = sCentre2(w, hw, o.s0, o.e0);
  const C = G.pts.map(p => [p[0] + L.l, p[1]]), cl = cumLen(C);
  const orbit = (which, R, a0, a1, step = 1) => { const O = which === 'top' ? G.O1 : G.O2; return arcSamples(O, R, a0, a1, step).map(q => { const m = G.X(q); return [m[0] + L.l, m[1]]; }); }; // a concentric arc of either bowl, in word units
  return { L, hw, w, C, cl, i0: G.i0, i1: G.i1, tot: cl[cl.length - 1], r: G.r, kx: G.kx, orbit, cx: L.l + w / 2 };
}
const sub_ = (C, a, b) => C.slice(Math.max(0, a), Math.min(C.length, b + 1));
/* 汇聚 converge: three lines over the top bowl, drawing together along the spine into one full stroke */
function drawSconverge(M, ctx, reverse = false) {
  const p = ctx.pitch, lw = ctx.lw, g = sGeom(M, { hw: p + lw / 2 });
  let C = g.C, i0 = g.i0, i1 = g.i1; if (reverse) { C = C.slice().reverse(); const n = C.length - 1; [i0, i1] = [n - g.i1, n - g.i0]; }
  const t = j => clamp((j - i0) / Math.max(1, i1 - i0), 0, 1), e = x => x * x * (3 - 2 * x);
  const lines = [-p, 0, p].map(d => { const off = offsetPts(C, d); return off.slice(0, i1 + 1).map((q, j) => lerpP(q, C[j], e(t(j)))); });
  const solid = strokePoly(C.slice(i0), (j) => lerp(lw / 2, g.hw, e(t(i0 + j))), ['butt', 'butt']);
  return { adv: g.L.adv, strokes: [], polys: [], extras: [{ kind: 'lines', lines, lw }, { kind: 'poly', pts: solid }], meta: {} };
}
/* 断脊 split: one S cut into two strokes at the middle of the spine */
function drawSsplit(M) {
  const g = sGeom(M), gap = g.hw * .55, mid = (g.cl[g.i0] + g.cl[g.i1]) / 2;
  const at = s => { let i = 1; while (i < g.cl.length - 1 && g.cl[i] < s) i++; const k = (s - g.cl[i - 1]) / (g.cl[i] - g.cl[i - 1] || 1); return { p: lerpP(g.C[i - 1], g.C[i], k), i }; };
  const a = at(mid - gap / 2), b = at(mid + gap / 2);
  const first = [...g.C.slice(0, a.i), a.p], second = [b.p, ...g.C.slice(b.i)];
  return { adv: g.L.adv, strokes: [btt(first, g.hw), btt(second, g.hw)], polys: [], extras: [], meta: {} };
}
/* 细脊 thin spine: two full bowls joined by a hairline */
function drawSthin(M, ctx) {
  const g = sGeom(M), thin = Math.max(ctx.lw * .6, g.hw * .3), n = g.C.length, L0 = g.cl[g.i0], L1 = g.cl[g.i1], ramp = Math.min(15, (L1 - L0) * .3);
  const hwAt = j => { const s = g.cl[j]; if (s < L0) return g.hw; if (s > L1) return g.hw; const a = sstep(L0, L0 + ramp, s), b = sstep(L1 - ramp, L1, s); return lerp(g.hw, thin, a) * (1 - b) + lerp(thin, g.hw, b) * b; };
  const hwFn = j => hwAt(j);
  return { adv: g.L.adv, strokes: [st(g.C, g.hw, ['butt', 'butt'], { hwFn })], polys: [], extras: [], meta: {} };
}
/* 终点 endpoint: starts thin, ends in a solid point */
function drawSendpoint(M) {
  const g = sGeom(M), Lt = g.tot * .2, wf = j => lerp(.22, 1, Math.pow(sstep(0, Lt, g.cl[j]), .85));
  const iEnd = g.cl.findIndex(s => s >= Lt), head = strokePoly(g.C.slice(0, iEnd + 2), j => g.hw * wf(j), ['butt', 'butt']), rest = strokePoly(g.C.slice(iEnd), j => g.hw * wf(iEnd + j), ['butt', 'round']);
  const end = g.C[g.C.length - 1];
  return { adv: g.L.adv, strokes: [dotStroke(end, g.hw * 1.12)], polys: [], extras: [{ kind: 'gfpoly', pts: head, x0: g.C[0][0], x1: g.C[iEnd][0], mixTip: .9 }, { kind: 'poly', pts: rest }], meta: {} };
}
/* 尾线 tail: the top hook is cut at the crown and runs on to the right as a line that fades */
function drawStail(M) {
  const g = sGeom(M, { s0: -88 }), x0 = g.C[0][0], y0 = g.C[0][1], run = [], tailL = g.w * .9;
  for (let x = x0; x <= x0 + tailL; x += 2) run.push([x, y0, 1]);
  const d = ribbon(run, p => g.hw * lerp(1, .18, Math.pow(sstep(x0, x0 + tailL, p[0]), .8)));
  return { adv: g.L.adv + tailL * .55, strokes: [btt(g.C, g.hw)], polys: [], extras: [{ kind: 'gf', d, x0, x1: x0 + tailL, stops: [[0, 1], [.5, .55], [1, 0]] }], meta: {} };
}
const S_OPTS = [
  { id: 'plain', zh: '不动', en: 'As set', idea: '字体自己的 S。', meaning: '对照组：如果 H–A 和 A 已经把话说完了，S 可以什么都不说。', how: '—', risk: '—' },
  { id: 'fade', zh: '渐隐', en: 'Fading end', idea: '只动上端：笔画向末端渐细、渐淡。', meaning: '科学是开放的过程：词从鲸的线开始，到一条渐渐消失的线结束。发现没有终点。', how: '上端 22% 的长度内宽度收到 0.2、颜色向底色过渡；下端不动。', risk: '浅色底上末端会"断"，字号小于 40 px 时建议换不动。' },
  { id: 'lines', zh: '三线', en: 'Three strands', idea: 'S 用三条线画，间距、粗细同标志的线。', meaning: '三个 S 并行：Science discovery · Science policy · Sensemaking，三股线走同一条路。总宽正好一个笔画。', how: '沿 S 的中线向两侧各偏移一个线距（4.1），三条线各自平行。', risk: '是词里唯一的"线"字母，和 W 一头一尾呼应；40 px 以下三线会糊。' },
  { id: 'converge', zh: '汇聚', en: 'Converge', idea: '上半是三条线，经过脊部汇成一条实笔画。', meaning: 'Sensemaking：许多信号（数据、证据、观点）在中间汇聚，成为一个判断。上半是输入，下半是结论。', how: '三条线沿脊部向中线收拢，同时实笔画从线宽长到全宽；两者在脊部重叠。', risk: '含义最具体的一版；需要足够尺寸看清上半的三条线。' },
  { id: 'diverge', zh: '发散', en: 'Diverge', idea: '上半是实笔画，经过脊部散成三条线。', meaning: 'Science policy：一个决定从中间散开、进入社会的多条线。也是"一个发现，多种用法"。', how: '汇聚的镜像：实笔画在脊部收窄，三条线从中线分开。', risk: '下半的三条线会和下一行文字打架；适合单独使用的字标。' },
  { id: 'split', zh: '断脊', en: 'Split spine', idea: 'S 在脊部中点断成两笔，留一道斜缝。', meaning: '两个领域——发现（上）和政策（下）——在中间相接；缝就是 Sensemaking 发生的地方。和 H 的"相接"是同一种语言。', how: '沿中线在脊部中点切开，缝宽约半个笔画，垂直于脊的方向。', risk: '最克制的一版，远看就是 S；缝的方向和 H 的缝一致才成立。' },
  { id: 'thin', zh: '细脊', en: 'Thin spine', idea: '两个碗全宽，脊部收成一根细线。', meaning: '上碗是发现，下碗是政策，中间那根细线是把两者连起来的 Sensemaking——细，但在。', how: '脊部两端各用 10 个单位把宽度从全宽收到线宽。', risk: '字号小时脊会断，S 变成两个钩；适合 60 px 以上。' },
  { id: 'endpoint', zh: '终点', en: 'End point', idea: '细线开始，实心点结束。', meaning: '一个问题（细）走到一个答案（点）：Science discovery 的路径。', how: '上端如"渐隐"，下端终点加一个与笔画等宽的圆点。', risk: '点是唯一的附加形；如果嫌多，用渐隐。' },
  { id: 'tail', zh: '尾线', en: 'Trailing line', idea: '上钩在顶点处切开，向右拉成一条渐隐的线。', meaning: '科学向外延伸：词的最后一笔不收回来，而是继续向前。也可以当作网站上文字的引导线。', how: '顶点以右的钩去掉，换成一条等宽起步、渐细渐隐的水平线，长度约一个字宽。', risk: '标志整体变宽；S 少了上钩，第一眼会像 "ʃ"，靠尾线补足。' },
];


/* ===== Round 13b — arcs around the S: orbits, traces, new tracks. The S itself stays intact (whole, or the 断脊 split). ===== */
function sBase(M, base) {
  if (base === 'split') { const g = drawSsplit(M); return g.strokes; }
  const g = sGeom(M); return [btt(g.C, g.hw)];
}
const taperRib = (pts, lw, k0 = 0, k1 = 1) => strokePoly(pts, (j, n) => { const u = j / (n - 1); const a = u < k0 ? 1 : 1, w = Math.pow(Math.sin(Math.PI * u), .55); return lw / 2 * Math.max(.06, w); }, ['round', 'round']);
function drawSorbit(M, ctx, mode, base = 'split') {
  const g = sGeom(M), p = ctx.pitch, lw = ctx.lw, strokes = sBase(M, base), extras = [];
  const R1 = g.r + g.hw + p + lw / 2, R2 = R1 + p; // one pitch outside the bowl, like the next streamline
  const top = (R, a0, a1) => g.orbit('top', R, a0, a1), bot = (R, a0, a1) => g.orbit('bot', R, a0, a1);
  if (mode === 'orbit') extras.push({ kind: 'thin', lines: [top(R1, -22, -158), bot(R1, 22, 158)], lw, u: .5 });
  if (mode === 'twin') extras.push({ kind: 'thin', lines: [top(R1, -22, -158), bot(R1, 22, 158)], lw, u: .5 }, { kind: 'thin', lines: [top(R2, -42, -138), bot(R2, 42, 138)], lw: lw * .75, u: .7, a: .8 });
  if (mode === 'trail') extras.push({ kind: 'ribbons', ribbons: [taperRib(top(R1, -14, -166), lw * 1.3), taperRib(bot(R1, 14, 166), lw * 1.3)], u: .5 });
  if (mode === 'trace') { // dots along the arcs, smaller toward the ends
    const dotsOf = pts => { const cl = cumLen(pts), tot = cl[cl.length - 1], step = p * .62, out = []; for (let s = step / 2; s < tot; s += step) { let i = 1; while (i < cl.length - 1 && cl[i] < s) i++; const q = lerpP(pts[i - 1], pts[i], (s - cl[i - 1]) / (cl[i] - cl[i - 1] || 1)); const u = s / tot; out.push([q[0], q[1], lw * .55 * (.35 + .65 * Math.sin(Math.PI * u))]); } return out; };
    extras.push({ kind: 'dots', dots: [...dotsOf(top(R1, -16, -164)), ...dotsOf(bot(R1, 16, 164))], u: .5 });
  }
  if (mode === 'ring') { // one tilted orbit passing behind the S
    const rs = (typeof cfg !== 'undefined' && cfg.ring) || 1, a = g.w * .64 * rs, b = (100 - 2 * g.hw) * .16 * Math.sqrt(rs), th = -24 * D2R, cx = g.cx, cy = 50, pts = [];
    for (let i = 0; i <= 120; i++) { const t = i / 120 * Math.PI * 2, x = a * Math.cos(t), y = b * Math.sin(t); pts.push([cx + x * Math.cos(th) - y * Math.sin(th), cy + x * Math.sin(th) + y * Math.cos(th)]); }
    extras.push({ kind: 'thin', lines: [pts], lw, u: .5, under: true });
  }
  if (mode === 'extend') { // hairlines leave both terminals along the tangent, fading: where the S came from and where it goes
    const C = g.C, n = C.length, L0 = g.w * .42;
    const u0 = nrm(sub(C[0], C[3])), u1 = nrm(sub(C[n - 1], C[n - 4]));
    const t0 = lineSamples(add(C[0], mul(u0, g.hw * .2)), add(C[0], mul(u0, L0)), 1), t1 = lineSamples(add(C[n - 1], mul(u1, g.hw * .2)), add(C[n - 1], mul(u1, L0)), 1);
    extras.push({ kind: 'ribbons', ribbons: [taperFrom(t0, lw * 1.2), taperFrom(t1, lw * 1.2)], u: .4 });
  }
  return { adv: g.L.adv, strokes, polys: [], extras, meta: {} };
}
const taperFrom = (pts, lw) => strokePoly(pts, (j, n) => lw / 2 * Math.max(.06, Math.pow(1 - j / (n - 1), .7)), ['butt', 'round']);
const S_OPTS2 = [
  { id: 'orbit', zh: '轨道', en: 'Orbits', idea: 'S 的两个碗外侧各一道细弧，和碗同心，间距正好一个线距。', meaning: '两条新轨：发现打开一条轨道，政策打开另一条；S 是穿过两条轨道的那条路。细弧的间距和粗细就是标志里的线，像鲸身上的下一条线。', how: '取 S 两个碗的圆心，在半径外加一个线距处画弧，上弧跨过顶部，下弧跨过底部，各约 160°。', risk: '弧在字高之外，横排时 S 会比其他字母略高一点；竖排要多留上下空间。' },
  { id: 'trail', zh: '痕迹', en: 'Trails', idea: '同样的两道弧，两端渐细到无。', meaning: '某个东西刚刚经过留下的痕迹：发现的轨迹。比"轨道"轻，远看像 S 周围有一点气流。', how: '弧用两端收尖的带子画，中段略粗于标志的线。', risk: '最淡的一版，浅色底、小字号时几乎看不见——这也可以是优点。' },
  { id: 'twin', zh: '双轨', en: 'Twin tracks', idea: '每侧两道弧，外圈更短更细。', meaning: '轨道的复数：一条路打开多条轨。间距仍是标志的线距，所以两道弧就是鲸身上相邻的两条线。', how: '半径依次加一个线距；外圈跨度小、线宽 0.75。', risk: '比轨道更"显"，适合深色底和大尺寸。' },
  { id: 'trace', zh: '点迹', en: 'Dotted trace', idea: '弧用点画，两端的点更小。', meaning: '和鲸尾散出的星尘是同一种东西：词的开头有星尘，结尾也有。痕迹是点状的，像采样、像观测。', how: '沿弧每 0.6 个线距一个点，点径按正弦从两端向中间变大。', risk: '点在 30 px 以下会糊；配粒子版的标志最顺。' },
  { id: 'ring', zh: '环绕', en: 'Ring behind', idea: '一个倾斜的细椭圆从 S 后面绕过。', meaning: 'S 在轨道上：一条轨道穿过字母后面，只在笔画之外露出来。像原子的电子轨道，也像一个被环绕的核心。', how: '以 S 的中心为圆心画倾斜 24° 的椭圆，长轴约 0.8 字宽；画在 S 下层，被笔画遮住的部分自然断开。', risk: '和其他字母的字距要放大一点；是这组里最"图形"的一版。' },
  { id: 'extend', zh: '延轨', en: 'Carry on', idea: 'S 的两端各有一条细线沿切线方向离开，渐渐消失。', meaning: '笔画停了，路还在：S 从某处来、往某处去——发现之前有问题，政策之后有社会。两条细线一上一下，像鲸尾散出的星尘换成了线。', how: '从两端终点沿切线方向各画一条约 0.4 字宽的直线，线宽从标志的线宽收到无。', risk: '最贴 S 本身的一版，几乎不占额外空间；上端那条会伸到下一个元素的方向，排版时注意。' },
];

/* ===== Round 14 — the brand board: one config, every page ===== */
const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const DEFAULT_CFG = { k: .42, tex: .24, fill: 'none', lw: 1.2, step: 5.3, fold: 0, ha: 'axis', a: 'arch', s: 'ring', sbase: 'split', le: true, font: 'futura', weight: 400, track: 5, gap: 10, ring: .75, pal: 'indigo', custom: '#1F4170', customS: '#4683B3', customA: '#A8844A', accSpray: false, accOrbit: true, accDots: false, accBelly: false, bg: 'light' };
const cfg = Object.assign({}, DEFAULT_CFG);
const S_CHOICES = [{ id: 'ring', zh: '环绕', en: 'Ring behind' }, { id: 'orbit', zh: '轨道', en: 'Orbits' }, { id: 'split', zh: '断脊', en: 'Split spine' }, { id: 'plain', zh: '完整', en: 'Plain' }];
const fit = 'width="100%" height="100%" preserveAspectRatio="xMidYMid meet"';
const BGCOL = () => ({ light: '#FFFFFF', dark: WH_TH.dark.bg, mono: '#FFFFFF', rev: '#111111' });
const fontOf = id => FONTS3.find(f => f.id === id) || FONTS3[0];
const specOf = () => ({ ha: cfg.ha, a: cfg.a, s: cfg.s, sbase: cfg.sbase, le: cfg.le });
const PLAIN = { ha: 'none', a: 'none', s: 'plain', le: false };
const customOf = () => ({ p: cfg.custom, s: cfg.customS, a: cfg.customA });
let PAL = paletteOf(cfg.pal, customOf());
/* render with another scheme, then put the current one back (the schemes page) */
function withPalette(P, fn) { const keep = [WH_TH.light, WH_TH.dark, LTH.light, LTH.dark, PAL]; PAL = P; applyTheme(P, cfg.accBelly); try { return fn(); } finally { [WH_TH.light, WH_TH.dark, LTH.light, LTH.dark, PAL] = keep; } }
function applyGeom() { WH.step = cfg.step; WH.n = Math.round(20 * 4.1 / cfg.step); WH.j0 = Math.round(-6 * 4.1 / cfg.step); }
/* the letters' thin lines follow the mark's line weight */
function inlineCtx(D, theme) {
  const pitch = WH.step * WH.S * MS, lw = 1.55 * cfg.lw * WH.S * MS, ty = 100 - 100 * MS;
  const phase = ((FLOW_Y - WH.Y0) * WH.S) * MS + ty;
  const uFn = y => clamp(((y - ty) / (WH.S * MS) + WH.Y0 - 38) / 56, 0, 1);
  return { th: LTH[theme] || LTH.light, pitch, lw, sig: D.sig, rows: rowsFor(pitch, phase, uFn), tfn: x => 0 };
}
const markO = (mul = 1.55, extra = {}) => Object.assign({ lw: mul * cfg.lw, dotScale: 1.15 * Math.sqrt(cfg.lw), fold: cfg.fold, fill: cfg.fill, sprayCol: cfg.accSpray ? PAL.a : null, dotCol: cfg.accDots ? PAL.a : null }, extra);

/* ---------- lockups (all from cfg) ---------- */
const _wc = new Map(); // word + its ops, keyed by everything they depend on (the hero asks for the same word every frame)
function wordFor(F, theme, solid, str) {
  const key = [F.id, theme, solid ? 1 : 0, str, cfg.weight, cfg.track, cfg.lw, cfg.step, cfg.fold, cfg.ha, cfg.a, cfg.s, cfg.sbase, cfg.le, cfg.accOrbit, cfg.ring, PAL.p, PAL.a].join('|');
  if (_wc.has(key)) return _wc.get(key);
  const ctx = inlineCtx({ sig: 5 }, theme), word = setFontWord2(F, cfg.weight, solid ? PLAIN : specOf(), ctx, str, cfg.track); ctx.tfn = x => x / word.w;
  ctx.accCol = cfg.accOrbit && (theme === 'light' || theme === 'dark') ? (theme === 'dark' ? mixHex(PAL.a, '#FFFFFF', .12) : PAL.a) : null;
  const out = { word, wops: fontWordOps2(word, ctx) };
  if (_wc.size > 60) _wc.clear(); _wc.set(key, out); return out;
}
function lockInline(theme, o = {}) {
  const k = o.k ?? cfg.k, F = o.F || fontOf(cfg.font);
  const e = whaleExtent(k), S_ = WH.S, markW = (e.x1 - WH.X0) * S_ * MS, hx = markW + cfg.gap;
  const { word, wops: wops0 } = wordFor(F, theme, !!o.solid, 'HALES');
  let wops = wops0;
  if (o.letterFx) wops = wops.map((g, i) => Object.assign({}, g, o.letterFx(word.letters[i].ch === '~' ? 1 : i, word.letters[i])));
  const mark = o.solid ? whaleMarkOps(k, 0, theme, { solid: true }) : whaleMarkOps(k, cfg.tex, theme, markO(1.55, o.anim));
  const ops = [Gp(mark, { s: MS, ty: 100 - 100 * MS }), Gp(wops, { tx: hx })];
  const box = [-6, Math.min(-30, (e.y0 - WH.Y0 - 22) * S_ * MS + 100 - 100 * MS), hx + word.w + 10, Math.max(112, (e.y1 - WH.Y0 + 4) * S_ * MS + 100 - 100 * MS)];
  return { box, ops, word, hx, markW, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function lockStack(theme, o = {}) {
  const k = o.k ?? cfg.k, F = fontOf(cfg.font), b = whaleBoxCap(k), mw = b[2] - b[0], mh = b[3] - b[1], target = (o.ratio || 1.32) * mw;
  const { word, wops } = wordFor(F, theme, !!o.solid, 'WHALES'), ws = target / word.w, ww = word.w * ws, cx = Math.max(mw, ww) / 2, ty = mh + 16;
  const mark = o.solid ? whaleMarkOps(k, 0, theme, { solid: true }) : whaleMarkOps(k, cfg.tex, theme, markO(1.5, o.anim));
  const ops = [Gp(mark, { tx: cx - mw / 2 - b[0], ty: -b[1] }), Gp(wops, { tx: cx - ww / 2, ty, s: ws })];
  const box = [-12, -8, 2 * cx + 12, ty + 100 * ws + 18];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function markAlone(theme, o = {}) {
  const k = o.k ?? cfg.k, t = o.tex ?? cfg.tex, b = whaleBoxCap(k);
  const ops = o.solid ? whaleMarkOps(k, 0, theme, { solid: true }) : whaleMarkOps(k, t, theme, markO(1.5));
  const box = [b[0] - 4, b[1] - 4, b[2] + 4, b[3] + 4];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
function wordAlone(theme, o = {}) {
  const { word, wops } = wordFor(fontOf(cfg.font), theme, false, o.str || 'WHALES');
  const ops = wops, box = [-8, -18, word.w + 10, 118];
  return { box, ops, word, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
/* clear space: the H's height on every side */
function lockClear(theme) {
  const L = lockInline(theme), b = L.box, x = 100, th = LTH[theme], g = mixHex(th.ink, th.bg, .45), g2 = mixHex(th.ink, th.bg, .7);
  const inner = [b[0] + 4, -12, b[2] - 6, 104], outer = [inner[0] - x, inner[1] - x, inner[2] + x, inner[3] + x];
  const ops = [...L.ops,
    S(rectPath(inner[0], inner[1], inner[2] - inner[0], inner[3] - inner[1]), .7, g2, { dash: [3, 3] }),
    S(rectPath(outer[0], outer[1], outer[2] - outer[0], outer[3] - outer[1]), .9, g),
    F(rectPath(outer[0], outer[1], x, x), mixHex(th.ink, th.bg, .86)), S(rectPath(outer[0], outer[1], x, x), .7, g),
    F(rectPath(outer[2] - x, outer[3] - x, x, x), mixHex(th.ink, th.bg, .86)), S(rectPath(outer[2] - x, outer[3] - x, x, x), .7, g),
    { k: 'txt', t: 'x', x: outer[0] + x / 2, y: outer[1] + x / 2 + 5, fs: 14, c: g, anchor: 'middle', ff: 'IBM Plex Mono, monospace' },
    { k: 'txt', t: 'x', x: outer[2] - x / 2, y: outer[3] - x / 2 + 5, fs: 14, c: g, anchor: 'middle', ff: 'IBM Plex Mono, monospace' },
    { k: 'txt', t: 'x = cap height of H', x: inner[0], y: outer[3] + 22, fs: 9, c: g, ff: 'IBM Plex Mono, monospace' },
  ];
  const box = [outer[0] - 12, outer[1] - 12, outer[2] + 12, outer[3] + 34];
  return { box, ops, svg: (px, bg) => svgWrap(box, toSVG(ops, {}), px, bg) };
}
/* construction: the fitted circles behind the mark, the font's guides behind the letters */
function lockConstruct(theme) {
  const L = lockInline(theme), th = LTH[theme], k = cfg.k, g = whaleGeo(k), M = L.word.M;
  const c1 = mixHex(PAL.p, th.bg, .55), c2 = mixHex(PAL.p, th.bg, .8), over = [], grid = [];
  const b = L.box, x0 = Math.floor(b[0] / 10) * 10, x1 = Math.ceil(b[2] / 10) * 10, y0 = Math.floor(b[1] / 10) * 10, y1 = Math.ceil(b[3] / 10) * 10;
  for (let x = x0; x <= x1; x += 10) grid.push(S(`M${x} ${y0}V${y1}`, .25, c2));
  for (let y = y0; y <= y1; y += 10) grid.push(S(`M${x0} ${y}H${x1}`, .25, c2));
  const circles = [];
  for (const A of g.arcs) if (!A.line && A.r < 60 && A.r > 2) { circles.push(S(circPath(A.c[0], A.c[1], A.r), .5 / WH.S, c1)); circles.push(O(A.c[0], A.c[1], .9 / WH.S, c1)); }
  over.push(Gp([Gp(circles, { tx: -WH.X0 * WH.S, ty: -WH.Y0 * WH.S, s: WH.S })], { s: MS, ty: 100 - 100 * MS }));
  const lines = [S(`M${b[0]} 0H${b[2]}`, .6, c1), S(`M${b[0]} 100H${b[2]}`, .6, c1), S(`M${L.hx - 10} ${r2(M.barA.y)}H${b[2]}`, .5, c1, { dash: [2, 2] })];
  for (const Lt of L.word.letters) if (Lt.ch !== '~') { lines.push(S(`M${r2(L.hx + Lt.x + Lt.l)} -14V114`, .4, c1, { dash: [2, 2] })); lines.push(S(`M${r2(L.hx + Lt.x + Lt.r)} -14V114`, .4, c1, { dash: [2, 2] })); }
  const lab = (t, x, y) => ({ k: 'txt', t, x, y, fs: 5.5, c: c1, ff: 'IBM Plex Mono, monospace' });
  lines.push(lab('cap', b[0] + 2, -3), lab('baseline', b[0] + 2, 108), lab('bar ' + r2(M.barA.y), L.hx - 10, M.barA.y - 3), Object.assign(lab(`stem ${r2(M.stem)} · k ${cfg.k} · texture ${cfg.tex} · pitch ${r2(WH.step * WH.S * MS)}`, b[2] - 2, b[3] - 4), { anchor: 'end' }));
  const ops = [...grid, ...over, ...lines, ...L.ops];
  return { box: b, ops, svg: (px, bg) => svgWrap(b, toSVG(ops, {}), px, bg) };
}
/* ---------- the hero animation: same ops, drawn on canvas ---------- */
const hero = { t0: 0, raf: 0, on: true, stars: null, reduce: false };
function heroOps(T, W, H) {
  const kk = Math.round(cfg.k * ease(seg(T, 2.0, 3.8)) * 40) / 40, prog = ease(seg(T, .1, 2.2)), run = Math.max(0, T - 1.4), t0 = 2.3;
  const anim = { prog, T, wobble: .45 * seg(T, 2.4, 3.8), shift: run * 4.5, noSpray: T < 1.9, spray: (i, q) => { const ph = ((run * .2 + i / 11) % 1); return add(q, mul([.18, -1], ph * 9 * seg(T, 2, 3))); } };
  const L = lockInline('dark', { k: kk, anim, letterFx: i => { const a = easeOut(seg(T, t0 + i * .1, t0 + i * .1 + .8)); return { a, ty: (1 - a) * 10 }; } });
  const bw = L.box[2] - L.box[0], bh = L.box[3] - L.box[1], s = Math.min(W * (W < 560 ? .86 : .6) / bw, H * .5 / bh);
  const tx = (W - bw * s) / 2 - L.box[0] * s, ty = H * .5 - (L.box[1] + bh / 2) * s;
  return [Gp(L.ops, { tx, ty, s })];
}
function heroStars(T, W, H) {
  if (!hero.stars) { const R = rng(99); hero.stars = Array.from({ length: 110 }, () => ({ x: R(), y: R(), r: .3 + R() * .9, a: .1 + R() * .3, f: .4 + R() * 1.4, p: R() * 6.3 })); }
  return hero.stars.map(s => O(s.x * W, s.y * H * .92, s.r, '#DCE6F2', { a: s.a * (.6 + .4 * Math.sin(T * s.f + s.p)) * seg(T, 0, 1.2) }));
}
function heroDraw(T) {
  const cv = $('#heroCv'), ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
  if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = WH_TH.dark.bg; ctx.fillRect(0, 0, W, H);
  toCanvas(ctx, heroStars(T, W, H), {});
  toCanvas(ctx, heroOps(T, W, H), {});
  const cp = $('#heroCopy'), ca = hero.reduce ? 1 : easeOut(seg(T, 3.2, 4.0));
  cp.style.opacity = ca; cp.style.transform = `translateY(${(1 - ca) * 8}px)`;
}
function heroRestart(reset = true) { if (reset) hero.t0 = performance.now(); if (hero.reduce) heroDraw(30); else if (!hero.raf && hero.on) hero.raf = requestAnimationFrame(heroLoop); }
function heroLoop(now) { hero.raf = 0; if (!hero.on) return; heroDraw((now - hero.t0) / 1000); hero.raf = requestAnimationFrame(heroLoop); }
function heroFrameSVG(T, W = 480, H = 270) { return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" ${fit}><rect width="${W}" height="${H}" fill="${WH_TH.dark.bg}"/>${toSVG([...heroStars(T, W, H), ...heroOps(T, W, H)], {})}</svg>`; }

/* ---------- tiles ---------- */
function artSVG(kind, theme) {
  switch (kind) {
    case 'inline': return lockInline(theme).svg(fit);
    case 'inline-solid': return lockInline(theme, { solid: true }).svg(fit);
    case 'inline-serif': return lockInline(theme, { F: { id: 'serif', name: 'serif', css: 'Georgia, "Times New Roman", serif' } }).svg(fit);
    case 'stack': return lockStack(theme).svg(fit);
    case 'mark': case 'mark-big': return markAlone(theme).svg(fit);
    case 'mark-solid': return markAlone(theme, { solid: true }).svg(fit);
    case 'word': return wordAlone(theme).svg(fit);
    case 'clear': return lockClear(theme).svg(fit);
    case 'construct': return lockConstruct(theme).svg(fit);
  }
  return '';
}
function renderTile(el) {
  const theme = el.dataset.t === 'auto' ? cfg.bg : el.dataset.t;
  if (el.dataset.t === 'auto') { el.classList.toggle('dark', theme === 'dark'); el.classList.toggle('light', theme === 'light'); }
  el.innerHTML = artSVG(el.dataset.art, theme);
}


/* ======================================================================================
   React glue
   ====================================================================================== */
applyTheme(PAL, cfg.accBelly); applyGeom();

// recolour every mark the engine draws from now on ({ p, s, a } = primary, secondary, accent; null = the brand default)
let _brandCustom = false;
export function setBrandColors(c) {
  _brandCustom = !!c;
  PAL = c ? paletteOf('custom', c) : paletteOf(cfg.pal, customOf());
  applyTheme(PAL, cfg.accBelly); _wc.clear();
}

// the HALES / WHALES letters are measured from the web font (Jost): resolves once it has loaded and the caches are reset
let _fontsReady = null;
export function logoFontsReady() {
  if (!_fontsReady) {
    const fonts = ['300 100px Jost', '400 100px Jost', '500 100px Jost', '400 100px Futura'];
    _fontsReady = Promise.all(fonts.map(f => document.fonts ? document.fonts.load(f).catch(() => null) : null)).then(() => document.fonts && document.fonts.ready)
      .then(() => { _fmCache.clear(); _wc.clear(); }).catch(() => { });
  }
  return _fontsReady;
}

// a WHALES logo as an SVG string: 'mark' (the whale-W alone) · 'inline' (W + HALES) · 'stack' · 'markword' (the mark, then the full word WHALES; footer)
export function logoSVG(kind, theme = 'light') {
  if (kind === 'markword') {
    const k = cfg.k, e = whaleExtent(k), markW = (e.x1 - WH.X0) * WH.S * MS, hx = markW + 26, { word, wops } = wordFor(fontOf(cfg.font), theme, false, 'WHALES');
    const ops = [Gp(whaleMarkOps(k, cfg.tex, theme, markO(1.55, { fill: 'solid' })), { s: MS, ty: 100 - 100 * MS }), Gp(wops, { tx: hx })]; // footer: the solid-fill mark
    const box = [-6, Math.min(-30, (e.y0 - WH.Y0 - 22) * WH.S * MS + 100 - 100 * MS), hx + word.w + 10, Math.max(112, (e.y1 - WH.Y0 + 4) * WH.S * MS + 100 - 100 * MS)];
    return svgWrap(box, toSVG(ops, {}), 'width="100%" height="100%" preserveAspectRatio="xMinYMid meet" aria-hidden="true"');
  }
  if (kind === 'cosmos') return markCosmos();
  if (kind === 'flock') return markFlock(false);
  if (kind === 'dive') return markDive();
  if (kind === 'w') return markAlone('light', { k: 1 }).svg('width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true"');
  const L = kind === 'stack' ? lockStack(theme) : kind === 'inline' ? lockInline(theme) : markAlone(theme);
  return L.svg('width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true"');
}

/* ---- Brand story tiles: the four images, composed from the live mark (WHALES_Brand_Round15, p. 05) ---- */
const fitSlice = 'width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true"';
function _placeMark(M, cx, cy, w, extra = {}) { const [x0, y0, x1, y1] = M.box, mw = x1 - x0, mh = y1 - y0, s = w / mw; return Gp(M.ops, Object.assign({ tx: cx - (x0 + mw / 2) * s, ty: cy - (y0 + mh / 2) * s, s }, extra)); }
function markCosmos() { /* I · the whale among the stars: the dots texture is a night sky, the mark dissolves into it */
  const W = 400, H = 225, th = WH_TH.dark, R = rng(1109), ops = [];
  for (let i = 0; i < 70; i++) ops.push(O(R() * W, R() * H, 1.6 + R() * 2.2, rampAt(th.ramp, 14 + 117 * R()), { a: .05 + R() * .08 }));
  for (let i = 0; i < 520; i++) { const x = R() * W, y = R() * H, t = R(); ops.push(O(x, y, .3 + t * t * 1.5, rampAt(th.ramp, 14 + 117 * x / W), { a: .18 + R() * .72 })); }
  ops.push(_placeMark(markAlone('dark', { tex: Math.max(cfg.tex, .55) }), 200, 116, 215));
  return svgWrap([0, 0, W, H], toSVG(ops), fitSlice, th.bg);
}
function markFlock(sq) { /* II · Kun becomes Peng: whale (k 0) → W (k 1), one becomes many */
  const W = 400, H = sq ? 460 : 225, th = WH_TH.dark, R = rng(4242), ops = [], Y = sq ? 2.1 : 1;
  const chain = [[0, .15, 85, 150, 160, 1], [.2, .35, 205, 95, 90, .95], [.5, .55, 285, 66, 56, .9], [.8, .75, 338, 46, 40, .85], [1, .9, 375, 32, 28, .8]];
  chain.forEach(([k, tex, cx, cy, w, a]) => ops.push(_placeMark(markAlone('dark', { k, tex }), sq ? cx * .88 + 10 : cx, (cy - 112) * Y + 112 * Y, w, { a })));
  const B = markAlone('dark', { k: 1, tex: 0 });
  for (let i = 0; i < 11; i++) { const t = R(); ops.push(_placeMark(B, (215 + R() * 175) * (sq ? .9 : 1), (6 + R() * 60 + (1 - t) * 20) * Y, 7 + t * 12, { a: .2 + R() * .35 })); }
  return svgWrap([0, 0, W, H], toSVG(ops), fitSlice, th.bg);
}
function markDive() { /* III · the whale of the deep: a waterline, the mark below it, marine snow drifting down */
  const W = 400, H = 225, th = WH_TH.dark, R = rng(31), ops = [], yl = 56;
  ops.push({ k: 'gv', d: rectPath(0, 0, W, H), y0: 0, y1: H, stops: [[0, PAL.p, .6], [.26, PAL.p, .14], [1, PAL.p, 0]] });
  for (let i = 0; i < 70; i++) { const x = 30 + R() * 350, y = yl + 8 + R() * (H - yl - 8); ops.push(O(x, y, .35 + R() * 1.1, rampAt(th.ramp, 14 + 117 * R()), { a: .1 + R() * .32 })); }
  for (let i = 3; i >= 1; i--) ops.push(S(PL([[0, yl - i * 5], [W, yl - i * 5]]), .5, '#FFFFFF', { a: .1 / i }));
  ops.push(S(PL([[0, yl], [W, yl]]), .8, '#FFFFFF', { a: .4 }));
  ops.push(_placeMark(markAlone('dark', { tex: Math.min(cfg.tex, .35) }), 210, 140, 160));
  return svgWrap([0, 0, W, H], toSVG(ops), fitSlice, th.bg);
}

// run the opening animation inside `root` (the teaser <section>); returns a cleanup function
// scene (optional): a Möbius palette { bg1, bg2, bg3, ink, disc, gov, accent, glow, light } that the sky, birds and mark are drawn in
export function mountTeaser(root, scene) {
  'use strict';
  const q = s => root.querySelector(s), qa = s => [...root.querySelectorAll(s)];
  const bellT = (t, c, w) => Math.exp(-(((t - c) / w) ** 2));
  const TAU = Math.PI * 2;
  let dead = false;

  /* ======================================================================================
     TEASER · 鹏 → 鲲 → W → 星河
     I   a murmuration of tiny birds flies in from the right as one great Peng, wings beating
     II  the flock pours into the Kun: every bird lands on one of the whale's streamlines and the
         lines draw themselves through the dots (the engine's own `prog`); the whale swims in a dark sea
     III the camera pulls back while the whale grows into the W (k: 0 → brand k) and its tail dissolves
         into points; stardust from the tail writes H · A · L · E · S, the H–A bar runs across, the S ring orbits
     IV  the tail's stardust streams out as meteors into a spiral galaxy; the WHALES expansion appears
     Every frame is a pure function of time T, so replay / skip / resize are exact.
     ====================================================================================== */
  const TL = { flock: [0.1, 3.2], morph: [2.6, 5.0], draw: [4.4, 6.0], cam: [6.15, 7.9], letters: 7.7, river: [8.9, 11.6], slogan: 9.9, idle: 12.2 };
  const CHAPTERS = [[0, '其翼若垂天之云', 'wings like clouds hung across the sky'], [TL.morph[0] + .5, '北冥有鱼，其名为鲲', 'in the northern sea there is a fish called Kun'], [TL.cam[0], '鲸，也是 W', 'a whale that is also a W'], [TL.river[0], '绝云气，负青天', 'beyond the clouds, carrying the blue sky']];
  // tunable from the debug panel
  const TZP = { speed: 1.6, density: 1, blur: 1, ghost: 1, stars: true, grain: false, sea: true, scene: scene || null, deep: _brandCustom ? PAL.deep : null }; // deep: the sky leans toward the palette's darkest colour
  const tzTh = () => TZP.scene && TZP.scene.light ? 'light' : 'dark';
  const TZ = { on: true, raf: 0, t0: 0, pausedAt: 0, reduce: false, W: 0, H: 0, dpr: 1, built: false, warm: 0, fc: 0, chap: -1, slogan: null, mx: 0, my: 0 };

  const camE = T => ease(seg(T, TL.cam[0], TL.cam[1]));
  const wobAt = T => sstep(3.4, 4.8, T) * (.45 + .6 * (1 - sstep(5.8, 7.4, T)));
  const kAt = T => Math.round(cfg.k * ease(seg(T, TL.cam[0] + .1, TL.cam[1])) * 100) / 100;
  const texAt = T => cfg.tex * ease(seg(T, TL.cam[0] + .4, TL.cam[1] + .45));
  const letterT = j => TL.letters + j * .27 + 1.0; // when letter j (H A L E S) crystallises
  // lockup transform at time T: the big Kun (centred, drifting left as it swims) → the final lockup
  function camAt(T) {
    const B = TZ.big, F = TZ.lay, e = camE(T), c = TZ.kunC;
    const bx = B.cx - TZ.W * .035 * sstep(3.6, 6.4, T), by = B.cy;
    const s = Math.exp(lerp(Math.log(B.s), Math.log(F.s), e)), fx = F.tx + F.s * c[0], fy = F.ty + F.s * c[1];
    const cx = lerp(bx, fx, e), cy = lerp(by, fy, e);
    return { s, tx: cx - s * c[0], ty: cy - s * c[1] };
  }
  const toScr = (L, x, y) => [L.tx + L.s * MS * WH.S * (x - WH.X0), L.ty + L.s * (100 - 100 * MS + MS * WH.S * (y - WH.Y0))];

  /* --- 鹏 as a murmuration, not a drawn bird: a twisting sheet of birds seen from far away. Where the sheet turns
     edge-on the birds pile up into bright ridges; one side slowly lifts and falls like a wingbeat (展翅) —
     suggested, never outlined. Every bird keeps its own (u, v) address on the sheet. --- */
  function flockLocal(p, t) {
    const calm = sstep(1.6, 3.4, t), u = p.u + .05 * Math.sin(4 * p.u - 2.6 * t) + .03 * Math.sin(9 * p.u + 1.7 * t), v = p.v + .1 * Math.sin(5 * p.u + 3 * p.v - 1.8 * t) * (1 - p.v * p.v); // density waves run through the flock
    const cy = .07 * Math.sin(2.1 * u + 1.2 * t) + .04 * Math.sin(4.3 * u - .9 * t + 1);
    const w = .2 * Math.pow(Math.max(0, 1 - u * u), .5) * (1 + .32 * Math.sin(1.6 * u + .8 * t + .6)) + .02;
    const th = .2 + lerp(1.3, .62, calm) * (Math.sin(1.25 * u + .62 * t + .4) + .6 * Math.sin(2.6 * u - .5 * t));
    const c = Math.cos(th), s = Math.sin(th);
    const lift = lerp(1, .35, calm) * .34 * Math.pow(Math.max(0, v), 1.25) * Math.exp(-(((u + .08) / .45) ** 2)) * (.5 + .5 * Math.sin(t * 2.2 - .4));
    let x = u * .56 + .12 * v * w * s, y = cy + v * w * c - lift;
    x += .007 * Math.sin(t * 1.9 + p.r1 * 40) + .009 * Math.sin(u * 7 - t * 3.3);
    y += .007 * Math.cos(t * 1.6 + p.r2 * 40) + .005 * Math.sin(v * 5 + t * 2.1);
    // soft, ragged boundary: birds near the sheet's edges scatter outward and thin out
    const ed = Math.pow(Math.max(Math.abs(p.u), Math.abs(p.v)), 3);
    x += p.jx * (.008 + .08 * ed); y += p.jy * (.008 + .065 * ed);
    return [x * p.fr, y * p.fr];
  }
  function flockC(T) {
    const u = seg(T, TL.flock[0], TL.flock[1]), e = 1 - Math.pow(1 - u, 2);
    return [lerp(TZ.W + .72 * TZ.sc, TZ.W * .5, e) - Math.max(0, T - TL.flock[1]) * .02 * TZ.W, TZ.flockY + lerp(.06, 0, e) * TZ.H + .012 * TZ.sc * Math.sin(T * 1.1)];
  }
  const flockRot = T => -.06 + .07 * Math.sin(T * .55 + .3);
  // every bird is pulled part-way toward its own landing point on the Kun, blurred like ink in water: from the first frame the
  // murmuration carries a faint whale (鲲) inside it, so the later pour into the mark is a sharpening, not a jump
  function flockPos(p, T, C, ca, sa) {
    const l = flockLocal(p, T), sx = C[0] + (l[0] * ca - l[1] * sa) * TZ.sc, sy = C[1] + (l[0] * sa + l[1] * ca) * TZ.sc;
    if (!p.tg || !TZ.cam0) return [sx, sy];
    const g = toScr(TZ.cam0, p.tg.x, p.tg.y), B = TZ.big, k = 1.18, ed = Math.pow(Math.max(Math.abs(p.u), Math.abs(p.v)), 2), blur = (24 + 60 * ed) * TZ.zoom * (p.fr > 1 ? 2.2 : 1) * (1 - .3 * sstep(1.5, 3.2, T)) * TZP.blur;
    const gx = C[0] + (g[0] - B.cx) * k + p.jx * blur, gy = C[1] + (g[1] - B.cy) * k + p.jy * blur + Math.sin(T * 1.25 + p.tg.x * .11) * 4 * TZ.zoom;
    const beta = clamp((.45 + .25 * sstep(1.2, 3.2, T)) * TZP.ghost, 0, 1);
    return [lerp(sx, gx, beta), lerp(sy, gy, beta)];
  }
  // sort into x-bins, y inside each bin: a cheap order-preserving match between two point clouds
  function binOrder(P, nb) { const idx = P.map((_, i) => i).sort((i, j) => P[i][0] - P[j][0]), bs = Math.ceil(idx.length / nb), out = []; for (let k = 0; k < idx.length; k += bs) out.push(...idx.slice(k, k + bs).sort((i, j) => P[i][1] - P[j][1])); return out; }

  function tzBuild() {
    const cv = q('#tzCv'), W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return false;
    Object.assign(TZ, { W, H, dpr: Math.min(2, window.devicePixelRatio || 1) });
    cv.width = Math.round(W * TZ.dpr); cv.height = Math.round(H * TZ.dpr);
    const narrow = W < 720, dens = clamp(W * H / (1440 * 860), .42, 1.15), R = rng(20261020);
    TZ.narrow = narrow; TZ.zoom = clamp(Math.min(W, H * 1.6) / 1100, .62, 1.25);
    // the final lockup (brand k) decides where everything ends
    const L = lockInline(tzTh(), { k: cfg.k }), bw = L.box[2] - L.box[0], bh = L.box[3] - L.box[1];
    // fit any screen ratio: the lockup + slogan block (~ lockup + 170 px) must sit between the nav and the bottom controls
    const slH = narrow ? 175 : 150, top0 = 70, bot0 = 60, room = H - top0 - bot0 - slH;
    const s = Math.min(W * (narrow ? .86 : H > W * 1.1 ? .78 : .52) / bw, H * (narrow ? .21 : H > W * 1.1 ? .22 : .30) / bh, Math.max(40, room) / bh), cx = W / 2;
    const cy = Math.max(top0 + bh * s / 2, Math.min(H * (narrow ? .37 : .40), H - bot0 - slH - bh * s / 2));
    const lay = TZ.lay = { s, tx: cx - (L.box[0] + bw / 2) * s, ty: cy - (L.box[1] + bh / 2) * s, hx: L.hx };
    lay.top = lay.ty + L.box[1] * s; lay.bottom = lay.ty + L.box[3] * s; lay.lwPx = 1.55 * cfg.lw * WH.S * MS * s;
    // the Kun: the k = 0 whale, large and centred (lockup units)
    const e0 = whaleExtent(0), lx = x => MS * WH.S * (x - WH.X0), ly = y => 100 - 100 * MS + MS * WH.S * (y - WH.Y0);
    TZ.kunC = [lx((e0.x0 + e0.x1) / 2), ly((e0.y0 + e0.y1) / 2)];
    const sb = Math.min(W * (narrow ? .78 : .46) / (lx(e0.x1 + 3) - lx(e0.x0)), H * .40 / (ly(e0.y1) - ly(e0.y0)));
    TZ.big = { s: sb, cx: W * .52, cy: H * (narrow ? .43 : .47) };
    TZ.cur = camAt(0); TZ.cam0 = null;
    // the flock
    TZ.sc = narrow ? Math.min(W * 1.05, H * .6) : Math.min(W * .74, H * .95); TZ.flockY = H * (narrow ? .42 : .45);
    // Kun targets: points along the k = 0 streamlines (sizes in whale units; screen size follows the camera)
    const tg = [], sp = narrow ? 1.9 : 1.35;
    for (const l of whaleLines(0)) {
      const P = l.pts, c = arcLen(P), tot = c[c.length - 1];
      for (let d = (l.i % 2) * sp / 2; d < tot; d += sp) {
        let j = 1; while (j < c.length - 1 && c[j] < d) j++;
        const kk = (d - c[j - 1]) / (c[j] - c[j - 1] || 1), p = lerpP(P[j - 1], P[j], kk), v = lerp(P[j - 1][2], P[j][2], kk);
        if (v < .3) continue;
        tg.push({ x: p[0], y: p[1], v, li: l.i, col: whaleCol(WH_TH[tzTh()], p[0], l.u), ru: .5 * 1.55 * cfg.lw * (.08 + .92 * Math.pow(v, .7)) });
      }
    }
    const xs = tg.map(t => t.x), x0 = Math.min(...xs), x1 = Math.max(...xs);
    // the flock: many more birds than targets so the sheet is dense; the extras dissolve as they land
    const NF = Math.round((narrow ? 6200 : 13000) * clamp(dens, .75, 1.1) * TZP.density), F = [];
    for (let i = 0; i < NF; i++) {
      const k = R(), kind = k < .14 ? 1 : k < .8 ? 0 : 2; // 1 the dense ridge along one edge · 0 the sheet · 2 loose wisps
      const v = kind === 1 ? -1 + .5 * Math.pow(R(), 1.6) : kind === 0 ? -1 + 2 * Math.pow(R(), 1.1) : -1.15 + 2.4 * R();
      F.push({ u: (R() * 2 - 1) * (kind === 2 ? 1.08 : 1), v, r1: R(), r2: R(), fr: kind === 2 ? 1 + .3 * R() : 1, jx: (R() + R() + R() - 1.5) * 1.6, jy: (R() + R() + R() - 1.5) * 1.6, a: kind === 1 ? .24 + .26 * R() : kind === 0 ? .13 + .24 * R() : .08 + .12 * R(), sz: .7 + .6 * R(), warm: kind === 1 && R() < .5 ? 1 : 0 });
    }
    const Tr = TL.morph[0] + .6, Cr = flockC(Tr), ra = flockRot(Tr), rc = Math.cos(ra), rsn = Math.sin(ra);
    const bo = binOrder(F.map(p => flockPos(p, Tr, Cr, rc, rsn)), 40), to = binOrder(tg.map(t => [t.x, t.y]), 40), used = new Set();
    bo.forEach((bi, k) => {
      const ti = to[Math.min(to.length - 1, Math.floor(k * to.length / bo.length))], p = F[bi], t = tg[ti];
      p.tg = t; p.extra = used.has(ti); used.add(ti);
      p.d0 = TL.morph[0] + .95 * (t.x - x0) / (x1 - x0 || 1) + .35 * p.r1; p.dur = 1.2 + .4 * p.r2; p.sw = (p.r2 - .5) * .28;
    });
    TZ.flock = F; TZ.fb = new Float32Array(NF * 3);
    TZ.cam0 = { s: TZ.big.s, tx: TZ.big.cx - TZ.big.s * TZ.kunC[0], ty: TZ.big.cy - TZ.big.s * TZ.kunC[1] };
    // where the stardust comes from: the tail of the final mark (final placement)
    TZ.tail = [];
    for (const l of whaleLines(cfg.k)) for (const p of l.pts) if (p[0] > 112 && p[2] > .12) TZ.tail.push([p[0], p[1]]);
    if (!TZ.tail.length) TZ.tail.push([131, 7]);
    buildLetters(R);
    // 星河: a faint river of stardust that pours out of the tail and drifts off across the sky (no galaxy drawn)
    const tip = toScr(lay, 131, 7), mm = Math.min(W, H);
    TZ.riv = { a: tip, c: [tip[0] + W * (narrow ? .10 : .16), tip[1] - H * (narrow ? .24 : .30)], b: [W * 1.06, H * (narrow ? .02 : -.02)], w: s => 3 + mm * (narrow ? .17 : .2) * Math.pow(s, 1.3) };
    const NR = Math.round(3400 * dens), lanes = [-.5, .05, .55], riv = [];
    for (let i = 0; i < NR; i++) {
      const l = R() < .72 ? lanes[Math.floor(R() * 3)] + (R() + R() + R() - 1.5) * .16 : R() * 2 - 1;
      riv.push({ ph: R(), sp: .014 + .022 * R(), l, a: .12 + .42 * Math.pow(R(), 1.6), sz: (.45 + .9 * Math.pow(R(), 2)) * TZ.zoom, c: R() < .05 ? 1 : R() < .5 ? 2 : 0, tw: R() * TAU, tf: .5 + R() * 1.5 });
    }
    TZ.river = riv;
    // sky
    const NS = Math.round(260 * dens); TZ.stars = Array.from({ length: NS }, () => ({ x: R(), y: R() * .98, r: .25 + Math.pow(R(), 2.2) * 1.25, a: .15 + R() * .55, f: .4 + R() * 1.6, p: R() * TAU, c: R() < .06 ? PAL.a : R() < .5 ? '#DCE6F2' : '#BFD0EA' }));
    // the slogan sits under the lockup
    q('#tzSlogan').style.top = Math.round(lay.bottom + (narrow ? 10 : 18)) + 'px';
    TZ.built = true; return true;
  }
  /* stardust targets for H A L E S: sample the rendered letters (final placement) */
  function buildLetters(R = rng(7)) {
    const { W, H, lay } = TZ, { word, wops } = wordFor(fontOf(cfg.font), tzTh(), false, 'HALES');
    const oc = document.createElement('canvas'); oc.width = W; oc.height = H; const c = oc.getContext('2d', { willReadFrequently: true });
    const bodyOnly = wops.map((g, i) => word.letters[i].ch === 'S' ? Object.assign({}, g, { ops: g.ops.filter(o => o.k !== 's') }) : g);
    toCanvas(c, [Gp([Gp(bodyOnly, { tx: lay.hx })], { tx: lay.tx, ty: lay.ty, s: lay.s })]);
    const img = c.getImageData(0, 0, W, H).data, step = Math.max(2, Math.round(lay.lwPx * .8)), pts = [];
    const spans = 'HALES'.split('').map(ch => { const L = word.letters.find(l => l.ch === ch); return [lay.tx + lay.s * (lay.hx + L.x), lay.tx + lay.s * (lay.hx + L.x + (L.g ? L.g.adv : L.adv))]; });
    const y0 = Math.max(0, Math.floor(lay.top)), y1 = Math.min(H - 1, Math.ceil(lay.bottom));
    for (let y = y0; y <= y1; y += step) for (let x = Math.max(0, Math.floor(spans[0][0] - 4)); x < Math.min(W, spans[4][1] + 6); x += step) if (img[(y * W + x) * 4 + 3] > 150) pts.push([x + (R() - .5) * step * .6, y + (R() - .5) * step * .6]);
    const N = Math.min(pts.length, Math.round(440 * clamp(W / 1440, .5, 1.1)));
    for (let i = pts.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [pts[i], pts[j]] = [pts[j], pts[i]]; }
    TZ.lp = pts.slice(0, N).map(p => {
      let li = spans.findIndex(sp => p[0] < sp[1]); if (li < 0) li = 4;
      const st = toScr(lay, ...TZ.tail[Math.floor(R() * TZ.tail.length)]), e0 = letterT(li) - 1.0 + R() * .45, dur = .7 + R() * .3;
      return { x: p[0], y: p[1], li, sx: st[0], sy: st[1], cx: lerp(st[0], p[0], .55) + (R() - .5) * 30 * TZ.zoom, cy: Math.min(st[1], p[1]) - (20 + 70 * R()) * TZ.zoom, e0, dur, r: (.6 + R() * .6) * TZ.zoom, hot: R() < .22 };
    });
    // the H–A bar's span (it runs on from the H into the A) and the S ring's points
    const J = word.letters.find(l => l.ch === '~'), js = J && J.g.strokes[0] ? J.g.strokes[0].pts.map(p => p[0]) : [0, 0];
    TZ.joinX = [Math.min(...js), Math.max(...js)];
    const S_ = wops[word.letters.findIndex(l => l.ch === 'S')], ring = S_ && S_.ops.find(o => o.k === 's');
    TZ.ring = null;
    if (ring) { const pts2 = ring.d.slice(1).replace(/Z$/, '').split('L').map(t => t.trim().split(/\s+/).map(Number)); let Ln = 0; const cum = [0]; for (let i = 1; i < pts2.length; i++) { Ln += Math.hypot(pts2[i][0] - pts2[i - 1][0], pts2[i][1] - pts2[i - 1][1]); cum.push(Ln); } TZ.ring = { pts: pts2, cum, len: Ln, lw: ring.w, c: ring.c }; }
  }
  const qbz = (a, c, b, u) => { const v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; };
  function riverAt(s) { const R_ = TZ.riv, p = qbz(R_.a, R_.c, R_.b, s), dx = 2 * (1 - s) * (R_.c[0] - R_.a[0]) + 2 * s * (R_.b[0] - R_.c[0]), dy = 2 * (1 - s) * (R_.c[1] - R_.a[1]) + 2 * s * (R_.b[1] - R_.c[1]), n = Math.hypot(dx, dy) || 1; return [p[0], p[1], -dy / n, dx / n]; }
  function ringAt(f) { const R_ = TZ.ring, s = ((f % 1) + 1) % 1 * R_.len; let i = 1; while (i < R_.cum.length - 1 && R_.cum[i] < s) i++; return lerpP(R_.pts[i - 1], R_.pts[i], (s - R_.cum[i - 1]) / (R_.cum[i] - R_.cum[i - 1] || 1)); }

  /* --- the mark and HALES at time T, as engine ops in lockup units --- */
  function markOp(T) {
    const run = Math.max(0, T - TL.cam[0]), sprayOn = seg(T, TL.cam[1] - .3, TL.cam[1] + .7);
    const anim = { prog: ease(seg(T, TL.draw[0], TL.draw[1])), T, wobble: wobAt(T), shift: run * 4.5, noSpray: T < TL.cam[1] - .3, spray: (i, p) => add(p, mul([.18, -1], ((run * .2 + i / 11) % 1) * 9 * sprayOn)) };
    return Gp(whaleMarkOps(kAt(T), texAt(T), tzTh(), markO(1.55, anim)), { s: MS, ty: 100 - 100 * MS });
  }
  function wordOps(T) {
    const { word, wops } = wordFor(fontOf(cfg.font), tzTh(), false, 'HALES'), out = [];
    word.letters.forEach((L, i) => {
      const g = wops[i]; if (!g) return;
      if (L.ch === '~') {
        const p = ease(seg(T, letterT(1) - .05, letterT(1) + .5)); if (p <= 0) return;
        out.push({ ch: '~', op: Gp([CL(rectPath(TZ.joinX[0] - 2, -40, (TZ.joinX[1] - TZ.joinX[0] + 4) * p, 200), g.ops)], { tx: g.tx || 0 }) }); return;
      }
      const j = 'HALES'.indexOf(L.ch), a = easeOut(seg(T, letterT(j) - .2, letterT(j) + .42)); if (a <= 0) return;
      let ops = g.ops;
      if (L.ch === 'S' && TZ.ring) { // the ring draws itself as an orbit, then a small planet keeps going round
        const t0 = letterT(4) + .1, p = ease(seg(T, t0, t0 + .95)), R_ = TZ.ring, ri = ops.findIndex(o => o.k === 's');
        if (ri >= 0) {
          ops = ops.slice(); ops[ri] = p >= 1 ? ops[ri] : Object.assign({}, ops[ri], { dash: [Math.max(.01, R_.len * p), R_.len + 10], off: 0 });
          if (p > 0) { const pp = ringAt(p < 1 ? p : p + (T - t0 - .95) * .075); ops.splice(ri + 1, 0, O(pp[0], pp[1], R_.lw * 1.3, R_.c, { a: sstep(0, .2, p) })); }
        }
      }
      out.push({ ch: L.ch, op: Object.assign({}, g, { ops, a, ty: (1 - a) * 9 }) });
    });
    return out;
  }

  /* --- one frame --- */
  const BGK = [[0, '#0A0E2C', '#353C82', .42], [2.8, '#0A0E2C', '#2B3374', .30], [5.2, '#06102A', '#0C2850', .03], [8.4, '#060920', '#141A49', 0]];
  function bgAt(T) {
    const sc = TZP.scene; if (sc) { const g0 = bgAt0(T); return [mixHex(sc.bg3, sc.bg2, .35), mixHex(sc.bg1, sc.bg2, .6 * sstep(3, 8, T)), sc.glow ? g0[2] * .6 : 0]; }
    return bgAt0(T);
  }
  function bgAt0(T) { const c = bgAt00(T); if (!TZP.deep) return c; return [mixHex(c[0], TZP.deep, .45), mixHex(c[1], TZP.deep, .4), c[2]]; }
  function bgAt00(T) { let i = 0; while (i < BGK.length - 2 && T > BGK[i + 1][0]) i++; const a = BGK[i], b = BGK[i + 1], u = sstep(a[0], b[0], T); return [mixHex(a[1], b[1], u), mixHex(a[2], b[2], u), lerp(a[3], b[3], u)]; }
  function tzDraw(T) {
    if (!TZ.built && !tzBuild()) return;
    const cv = q('#tzCv'), ctx = cv.getContext('2d'), { W, H, zoom, lay } = TZ;
    const cam = TZ.cur = camAt(T);
    ctx.setTransform(TZ.dpr, 0, 0, TZ.dpr, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    // sky → sea → space
    const [top, bot, glow] = bgAt(T), bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, top); bg.addColorStop(.62, mixHex(top, bot, .55)); bg.addColorStop(1, bot);
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    if (glow > .005) { ctx.save(); ctx.translate(W * .5, H * 1.05); ctx.scale(1, .5); const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, W * .7); rg.addColorStop(0, `rgba(255,198,92,${glow * .65})`); rg.addColorStop(.4, `rgba(232,130,107,${glow * .3})`); rg.addColorStop(1, 'rgba(232,130,107,0)'); ctx.fillStyle = rg; ctx.fillRect(-W, -H * 2.2, W * 2, H * 2.4); ctx.restore(); }
    // stars (a little parallax with the pointer)
    const sa = TZP.stars ? .5 + .5 * sstep(5.5, 9, T) : 0;
    for (const s of TZ.stars) { const a = s.a * sa * (.55 + .45 * Math.sin(T * s.f + s.p)); if (a < .02) continue; ctx.globalAlpha = a; ctx.fillStyle = TZP.scene && TZP.scene.light ? TZP.scene.ink : s.c; const x = s.x * W + TZ.mx * 7 * s.r, y = s.y * H + TZ.my * 5 * s.r; if (s.r < .8) ctx.fillRect(x - s.r, y - s.r, s.r * 2, s.r * 2); else { ctx.beginPath(); ctx.arc(x, y, s.r, 0, TAU); ctx.fill(); } }
    ctx.globalAlpha = 1;
    // the sea: slow streamlines while the Kun swims
    const sea = TZP.sea ? .13 * bellT(T, 5.4, 1.9) : 0;
    if (sea > .004) { ctx.lineWidth = 1; for (let j = 0; j < 13; j++) { const y0 = H * (.12 + j * .068), A = 5 + (j % 4) * 2.2; ctx.strokeStyle = TZP.scene ? rgba(TZP.scene.light ? TZP.scene.ink : TZP.scene.disc, sea * (.55 + .45 * Math.sin(j * 1.7))) : `rgba(188,205,224,${sea * (.55 + .45 * Math.sin(j * 1.7))})`; ctx.beginPath(); for (let x = -10; x <= W + 10; x += 14) { const y = y0 + A * Math.sin(x * .005 + T * .55 + j * .9) + 3 * Math.sin(x * .013 + T * .9 + j); x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); } }
    // meteors off the tail tip: four in the intro, then one every few seconds
    // the mark + HALES
    if (T >= TL.draw[0] - .02) {
      const mk = markOp(T), wl = T > TL.letters ? wordOps(T) : [], lockT = op => Gp([op], cam);
      toCanvas(ctx, [lockT(mk), lockT(Gp(wl.map(w => w.op), { tx: lay.hx }))]);
      // as each word of the expansion appears, its letter glows once
      if (tzTh() === 'dark' && T > TL.slogan - .2 && T < TL.slogan + 2) {
        const gw = ch => bellT(T, TL.slogan + .28 + 'WHALES'.indexOf(ch) * .14, .24);
        ctx.save(); ctx.globalCompositeOperation = 'lighter';
        const gW = gw('W'); if (gW > .04) { ctx.shadowColor = rgba(PAL.a, .9 * gW); ctx.shadowBlur = 22 * zoom; ctx.globalAlpha = .55 * gW; toCanvas(ctx, [lockT(mk)]); }
        for (const w of wl) { if (w.ch === '~') continue; const g = gw(w.ch); if (g < .04) continue; ctx.shadowColor = rgba(PAL.a, .9 * g); ctx.shadowBlur = 20 * zoom; ctx.globalAlpha = .6 * g; toCanvas(ctx, [lockT(Gp([w.op], { tx: lay.hx }))]); }
        ctx.restore();
      }
    }
    drawFlock(ctx, T, cam);
    // stardust writing the letters
    if (false && T > TL.letters && T < letterT(4) + 1.2) { // stardust writing the letters — removed (Yifang, 2026-10-25); letters now simply fade and rise in
      ctx.lineCap = 'round';
      for (const p of TZ.lp) {
        if (T < p.e0) continue;
        const u = seg(T, p.e0, p.e0 + p.dur), e = ease(u), fade = 1 - seg(T, p.e0 + p.dur, p.e0 + p.dur + .4); if (fade <= 0) continue;
        const S0 = [p.sx, p.sy], C0 = [p.cx, p.cy], E0 = [p.x, p.y], h = qbz(S0, C0, E0, e);
        if (u < 1 && p.hot) { const t1 = qbz(S0, C0, E0, ease(Math.max(0, u - .07))); ctx.globalAlpha = .35 * fade; ctx.strokeStyle = PAL.a; ctx.lineWidth = p.r; ctx.beginPath(); ctx.moveTo(t1[0], t1[1]); ctx.lineTo(h[0], h[1]); ctx.stroke(); }
        ctx.globalAlpha = fade * sstep(0, .15, u); ctx.fillStyle = p.hot ? '#FFE6A8' : '#F1F5FB'; ctx.beginPath(); ctx.arc(h[0], h[1], p.r, 0, TAU); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    if (TZP.grain) { if (!TZ.grainPat) { const g = document.createElement('canvas'); g.width = g.height = 160; const gc = g.getContext('2d'), id = gc.createImageData(160, 160); for (let i = 0; i < id.data.length; i += 4) { const v = Math.random() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; } gc.putImageData(id, 0, 0); TZ.grainPat = ctx.createPattern(g, 'repeat'); } ctx.save(); ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = .09; ctx.fillStyle = TZ.grainPat; ctx.fillRect(0, 0, W, H); ctx.restore(); }
    // captions + slogan
    let c = 0; for (let i = 0; i < CHAPTERS.length; i++) if (T >= CHAPTERS[i][0]) c = i;
    if (c !== TZ.chap) { TZ.chap = c; qa('#tzSteps span').forEach((s, i) => s.classList.toggle('on', i === c)); const qt = q('#tzQuote'); if (qt) qt.innerHTML = `<em>${CHAPTERS[c][2]}</em>`; /* English only */ }
    const on = T >= TL.slogan; if (on !== TZ.slogan) { TZ.slogan = on; q('#tzSlogan').classList.toggle('on', on); }
    // pre-compute the whale → W steps a few frames apart, well before they are needed
    if (TZ.warm <= Math.round(cfg.k * 100) && T > .25 && ++TZ.fc % 3 === 0) { whaleLines(TZ.warm / 100); TZ.warm++; }
  }
  function drawFlock(ctx, T, cam) {
    if (T > TL.draw[1] + .5) return;
    const C = flockC(T), ra = flockRot(T), ca = Math.cos(ra), sa = Math.sin(ra), wob = wobAt(T), g0 = whaleGeo(0), xCut = g0.xMin + (g0.xMax - g0.xMin + 6) * ease(seg(T, TL.draw[0], TL.draw[1]));
    const F = TZ.flock, B = TZ.fb, dots = [], rs = cam.s * MS * WH.S, z = TZ.zoom, W = TZ.W, H = TZ.H, AM = .7, Q = 7;
    for (let i = 0; i < F.length; i++) {
      const p = F[i], t = p.tg, e = ease(seg(T, p.d0, p.d0 + p.dur)), a = p.a * (p.extra ? 1 - sstep(.5, 1, e) : 1 - sstep(.45, .85, e));
      let x, y;
      if (e <= 0) [x, y] = flockPos(p, T, C, ca, sa);
      else {
        const w = toScr(cam, t.x, t.y + Math.sin(T * 1.25 + t.x * .11 + t.li * .55) * wob);
        if (e >= 1) [x, y] = w;
        else { const pp = flockPos(p, T, C, ca, sa), dx = w[0] - pp[0], dy = w[1] - pp[1], sw = Math.sin(Math.PI * e) * p.sw, m = (1 - e) * e * 4 * 8 * z; x = lerp(pp[0], w[0], e) - dy * sw + Math.sin(T * 2.1 + p.r1 * 30) * m; y = lerp(pp[1], w[1], e) + dx * sw + Math.cos(T * 1.7 + p.r2 * 30) * m; }
        if (!p.extra) { const da = sstep(.55, 1, e) * (1 - sstep(t.x - 2, t.x + 10, xCut)); if (da > .02) dots.push(x, y, Math.max(.6, t.ru * rs * .5) * (.6 + .4 * sstep(.6, 1, e)), t.col, da * (.35 + .65 * t.v)); }
      }
      B[i * 3] = x; B[i * 3 + 1] = y; B[i * 3 + 2] = (x < -4 || x > W + 4 || y < -4 || y > H + 4) ? 0 : Math.round(clamp(a / AM, 0, 1) * Q);
    }
    // additive specks: where the sheet folds edge-on, the birds pile up into bright ridges
    TZ.bk = Array.from({ length: 2 * (Q + 1) }, () => []); for (let i = 0; i < F.length; i++) { const lv = B[i * 3 + 2]; if (lv > 0) TZ.bk[F[i].warm * (Q + 1) + lv].push(i); }
    const LT = TZP.scene && TZP.scene.light;
    ctx.save(); ctx.globalCompositeOperation = LT ? 'source-over' : 'lighter';
    const cols = LT ? [TZP.scene.ink, mixHex(TZP.scene.ink, PAL.p, .5)] : TZP.scene ? [mixHex(TZP.scene.disc, '#FFFFFF', .15), TZP.scene.gov] : ['#D6E1F2', '#F3D3A8'], k = clamp(z, .8, 1.2);
    for (let c = 0; c < 2; c++) {
      ctx.fillStyle = cols[c];
      for (let lv = 1; lv <= Q; lv++) {
        const list = TZ.bk[c * (Q + 1) + lv]; if (!list.length) continue;
        ctx.globalAlpha = lv / Q * AM;
        for (const i of list) { const s = F[i].sz * k; ctx.fillRect(B[i * 3] - s / 2, B[i * 3 + 1] - s / 2, s, s); }
      }
    }
    ctx.restore();
    for (let i = 0; i < dots.length; i += 5) { ctx.globalAlpha = dots[i + 4]; ctx.fillStyle = dots[i + 3]; ctx.beginPath(); ctx.arc(dots[i], dots[i + 1], dots[i + 2], 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;
  }
  function drawRiver(ctx, T) {
    if (T < TL.river[0]) return;
    const R_ = TZ.riv, dt = T - TL.river[0], front = easeOut(seg(T, TL.river[0], TL.river[0] + 3.0)), on = sstep(0, .5, dt), z = TZ.zoom;
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    // a soft haze along the river
    for (let k = 0; k < 10; k++) {
      const s = .06 + k * .1; if (s > front + .05) break;
      const p = riverAt(s), r = R_.w(s) * 1.6 + 24 * z, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r), col = k < 2 ? '255,214,150' : '170,192,228';
      g.addColorStop(0, `rgba(${col},${(k < 2 ? .05 : .032) * on})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r);
    }
    // stardust in a few loose filaments (the mark's streamlines, scattered) that keeps drifting outward
    const cols = ['#DCE6F2', '#FFD98A', '#AFC3E3'];
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = cols[c];
      for (const p of TZ.river) {
        if (p.c !== c) continue;
        const s = (p.ph + dt * p.sp) % 1; if (s > front) continue;
        const fa = p.a * on * sstep(0, .06, s) * (1 - sstep(.78, 1, s)) * (.6 + .4 * Math.sin(T * p.tf + p.tw)); if (fa < .015) continue;
        const q_ = riverAt(s), off = (p.l + .08 * Math.sin(s * 11 + p.ph * 30 + T * .22)) * R_.w(s);
        ctx.globalAlpha = fa; ctx.fillRect(q_[0] + q_[2] * off - p.sz / 2, q_[1] + q_[3] * off - p.sz / 2, p.sz, p.sz);
      }
    }
    if (front < 1) { const p = riverAt(front), r = 30 * z, g = ctx.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); g.addColorStop(0, `rgba(255,236,200,${.2 * (1 - front)})`); g.addColorStop(1, 'rgba(255,236,200,0)'); ctx.globalAlpha = 1; ctx.fillStyle = g; ctx.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); }
    ctx.restore();
  }
  function meteor(n) {
    const h = hsh(n, 7.3), h2 = hsh(n, 3.1), h3 = hsh(n, 9.7), z = TZ.zoom;
    const t0 = n < 2 ? TL.river[0] + [.2, 1.8][n] : TL.idle + (n - 2) * 6.5 + h * 3;
    return { t0, ang: (-78 + 60 * h2) * D2R, sp: (480 + 360 * h3) * z, life: .8 + .5 * h, len: (60 + 80 * h2) * z };
  }
  function drawMeteors(ctx, T) {
    if (T < TL.river[0]) return;
    const ns = new Set([0, 1]); if (T > TL.idle) { const k = Math.floor((T - TL.idle) / 6.5) + 2; [k - 1, k, k + 1].forEach(n => { if (n >= 2) ns.add(n); }); }
    const tip = toScr(TZ.cur, 131, 7);
    for (const n of ns) {
      const m = meteor(n), tau = T - m.t0; if (tau < 0 || tau > m.life) continue;
      const dir = [Math.cos(m.ang), Math.sin(m.ang)], d = m.sp * tau * (1 - .3 * tau / m.life), hx = tip[0] + dir[0] * d, hy = tip[1] + dir[1] * d, tl = m.len * Math.min(1, tau * 3.5);
      const a = .75 * Math.sin(Math.PI * tau / m.life), gr = ctx.createLinearGradient(hx - dir[0] * tl, hy - dir[1] * tl, hx, hy);
      gr.addColorStop(0, rgba(PAL.a, 0)); gr.addColorStop(.7, rgba(PAL.a, .4 * a)); gr.addColorStop(1, `rgba(255,255,255,${.9 * a})`);
      ctx.strokeStyle = gr; ctx.lineWidth = 1.2 * TZ.zoom; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hx - dir[0] * tl, hy - dir[1] * tl); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.globalAlpha = a; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(hx, hy, 1.3 * TZ.zoom, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    }
  }

  /* --- loop, controls --- */
  const now = () => performance.now();
  const tzT = () => TZ.reduce ? TL.idle + 3 : ((TZ.pausedAt || now()) - TZ.t0) / 1000 * TZP.speed;
  function tzLoop() { TZ.raf = 0; if (!TZ.on || dead) return; tzDraw(tzT()); if (!TZ.reduce) TZ.raf = requestAnimationFrame(tzLoop); }
  function tzPause(p) {
    if (p && !TZ.pausedAt) { TZ.pausedAt = now(); TZ.on = false; if (TZ.raf) cancelAnimationFrame(TZ.raf); TZ.raf = 0; }
    else if (!p && TZ.pausedAt) { TZ.t0 += now() - TZ.pausedAt; TZ.pausedAt = 0; TZ.on = true; if (!TZ.raf) TZ.raf = requestAnimationFrame(tzLoop); }
  }
  function tzJump(T) { const p = TZ.pausedAt; TZ.t0 = (p || now()) - T * 1000 / TZP.speed; TZ.slogan = null; TZ.chap = -1; if (!TZ.raf && TZ.on) TZ.raf = requestAnimationFrame(tzLoop); if (p || TZ.reduce) tzDraw(tzT()); }
  function wireTeaser() {
    TZ.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    TZ.t0 = now();
    q('#tzReplay').addEventListener('click', () => { if (TZ.reduce) { TZ.reduce = false; } q('#tzSlogan').classList.remove('on'); TZ.slogan = false; tzJump(0); });
    const sb = q('#tzStory'), cap = q('#tzCap'); if (sb && cap) sb.addEventListener('click', () => { const o = cap.hidden; cap.hidden = !o; sb.setAttribute('aria-expanded', o); sb.classList.toggle('on', o); });
    const tz = root;
    const io = new IntersectionObserver(es => tzPause(!es[0].isIntersecting), { threshold: .02 }); io.observe(tz);
    const onVis = () => tzPause(document.hidden); document.addEventListener('visibilitychange', onVis);
    tz.addEventListener('pointermove', e => { const r = tz.getBoundingClientRect(); TZ.mx = (e.clientX - r.left) / r.width * 2 - 1; TZ.my = (e.clientY - r.top) / r.height * 2 - 1; });
    let rt = 0; const onResize = () => { clearTimeout(rt); rt = setTimeout(() => { if (dead) return; TZ.built = false; tzBuild(); if (TZ.reduce || TZ.pausedAt) tzDraw(tzT()); }, 120); }; window.addEventListener('resize', onResize);
    tzBuild(); TZ.raf = requestAnimationFrame(tzLoop);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('resize', onResize); clearTimeout(rt); TZ.on = false; if (TZ.raf) cancelAnimationFrame(TZ.raf); TZ.raf = 0; };
  }

  const stop = wireTeaser();
  // the HALES letters are measured from the web font: rebuild once it has loaded
  logoFontsReady().then(() => {
    if (dead) return;
    if (TZ.built) { TZ.built = false; tzBuild(); if (TZ.reduce || TZ.pausedAt) tzDraw(tzT()); }
  });
  return () => { dead = true; stop(); };
}

/* ---------------- footer art: halftone dots over layered streamline ridges, in the current palette ---------------- */
// draws on `cv` now and again on every resize; returns a cleanup function
export function mountFootArt(cv) {
  const TAU = Math.PI * 2;
  function drawFootArt() {
    const W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const ctx = cv.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    const cs = getComputedStyle(cv), bg = (cs.getPropertyValue('--foot-bg').trim() || '#F6F4EE');
    const paper = /^#[0-9a-f]{3}$/i.test(bg) ? '#' + bg.slice(1).split('').map(c => c + c).join('') : bg; // #000 -> #000000, for the fade below
    const cols = [PAL.low, PAL.s, mixHex(PAL.s, PAL.p, .5), PAL.p, PAL.deep];
    const R = rng(7), layers = 5, step = W < 600 ? 4 : 4.5;
    // layered ridges (0 = far, top; 4 = near, bottom), each a few soft peaks; nearer = lower, darker, bigger dots
    const P_ = [[.42, .34, 1.2, .2], [.54, .3, 1.7, 1.4], [.66, .26, 2.3, 2.6], [.78, .22, 3.0, .7], [.9, .16, 3.8, 3.3]];
    const ridge = (L, x) => { const [b, a, f, ph] = P_[L], u = x / W; return b - a * (.55 * Math.pow(.5 + .5 * Math.sin(u * f * 3.1 + ph), 2.2) + .3 * Math.pow(.5 + .5 * Math.sin(u * f * 6.7 + ph * 2.1), 3) + .15 * Math.sin(u * 31 + ph)); };
    const noise = (x, y) => .5 + .25 * Math.sin(x * .045 + y * .03) * Math.sin(y * .07 - x * .02) + .25 * (R() - .5);
    for (let y = 0; y < H; y += step) for (let x = ((y / step) % 2) * step / 2; x < W; x += step) {
      const yn = y / H; let L = -1; for (let k = layers - 1; k >= 0; k--) if (yn > ridge(k, x)) { L = k; break; }
      if (L < 0) { if (R() < .1 * yn) { ctx.globalAlpha = .3; ctx.fillStyle = cols[0]; ctx.fillRect(x, y, 1, 1); } continue; }
      const below = yn - ridge(L, x), sh = clamp(below / .14, 0, 1), n = noise(x, y);
      const v = clamp(.12 + L * .17 + .32 * sh + .18 * (n - .5), 0, 1); // each ridge: a pale misty crest that darkens toward its foot
      const r = step * .5 * clamp(.2 + .85 * v, .15, .98);
      ctx.globalAlpha = clamp(.25 + .75 * v, 0, 1); ctx.fillStyle = mixHex(cols[Math.max(0, L - 1)], cols[Math.min(4, L)], sh);
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
    // fade into the page at the top
    const g = ctx.createLinearGradient(0, 0, 0, H * .3); g.addColorStop(0, paper); g.addColorStop(1, rgba(paper.length === 7 ? paper : '#F6F4EE', 0));
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .3);
  }
  let t = 0;
  const onResize = () => { clearTimeout(t); t = setTimeout(drawFootArt, 150); };
  window.addEventListener('resize', onResize);
  drawFootArt();
  return () => { clearTimeout(t); window.removeEventListener('resize', onResize); };
}
