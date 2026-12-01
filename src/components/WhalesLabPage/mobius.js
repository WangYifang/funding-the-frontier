/* eslint-disable */
/* ======================================================================================
   One surface, two loops — the figure-eight Möbius ribbon (discovery loop · governance loop).
   Ported from Research_Area_Mobius_3D.html (lab-logo-sketches/research-area): the same three.js
   scene, palette ('Cover light') and label overlay; mountMobius(stage) returns a cleanup function.
   ====================================================================================== */
import * as THREE from 'three';

// below this stage width the stage names and dots are hidden and only the loop / gate labels stay
var SMALL_W = 460;

// palette: { disc, gov, ink, dark, glow, stars, line, shadow } (as in the original's debug presets)
// returns { stop, apply } — apply(palette) recolours the ribbon in place
export function mountMobius(stage, palette) {
  var canvas = stage.querySelector('canvas');
  var ov = stage.querySelector('.m3-ov');
  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); }
  catch (e) { stage.classList.add('nogl'); return { apply: function () {}, stop: function () {} }; }
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.setClearColor(0x000000, 0);

  var TAU = Math.PI * 2;
  var NT = 520;                 // samples along the ribbon
  var NV = 12;                  // samples across each sheet
  var K = 5;                    // translucent sheets
  var NSL = 9;                  // strands drawn per sheet
  var HW = 0.105;               // half width
  var H = 0.27;                 // depth gap between the two passes at the crossing
  var T0 = 1.5 * Math.PI;       // the ARTIFACTS pass (discovery -> governance), in front
  var KAPPA = 1.5;              // how strongly the half twist gathers around the crossing (von Mises spread)

  function C(t) { var s = Math.sin(t), c = Math.cos(t), d = 1 + s * s; return [c / d, -s * c / d, -H * s]; }
  function sm5(x) { x = Math.max(0, Math.min(1, x)); return x * x * x * (x * (x * 6 - 15) + 10); }
  function nrm(v) { var l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; }
  function crs(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }

  var TS = new Float32Array(NT + 1), CX = [], TT = [], NN = [], BB = [], TONE = new Float32Array(NT + 1), WID = new Float32Array(NT + 1), BANK = new Float32Array(NT + 1);
  for (var i = 0; i <= NT; i++) {
    var t = TAU * i / NT, c = C(t), p0 = C(t - 1e-4), p1 = C(t + 1e-4);
    var T = nrm([p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]]);
    var N = nrm(crs([0, 0, 1], T)), B = nrm(crs(T, N));
    TS[i] = t; CX.push(c); TT.push(T); NN.push(N); BB.push(B);
    TONE[i] = sm5((c[0] + 0.3) / 0.6);                                   // 0 = discovery loop, 1 = governance loop
    WID[i] = HW * (0.84 + 0.22 * (0.5 + 0.5 * Math.cos(2 * t)));          // a little wider at the far ends of the loops
    var u = t - Math.PI / 2; u = Math.atan2(Math.sin(u), Math.cos(u));
    BANK[i] = 0.24 * Math.sin(2 * t) - 0.62 * Math.exp(-(u * u) / 0.5);   // banking along the loops + a soft roll on the back pass
  }

  var group = new THREE.Group();
  var surfMat = new THREE.MeshPhongMaterial({ vertexColors: true, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false, shininess: 46, specular: new THREE.Color(0.32, 0.32, 0.32) });
  var lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
  var ptsMat = new THREE.PointsMaterial({ vertexColors: true, size: 1.4, sizeAttenuation: false, transparent: true, opacity: 0.5, depthWrite: false });
  // particles: one point per vertex on every step-th ring (the sheet's triangle index would draw every vertex ~6 times)
  function ptIndex(step) { var a = []; for (var pi = 0; pi <= NT; pi += step) for (var pj = 0; pj <= NV; pj++) a.push(pi * (NV + 1) + pj); return a; }
  var PT = { on: false, step: 2, size: 1.4, opacity: 0.5 }, glowOn = false;
  var pidx = ptIndex(PT.step);

  var sheets = [];
  for (var k = 0; k < K; k++) {
    var mid = (K - 1) / 2, tw = (k - mid) * 0.12;
    var Wd = new Float32Array((NT + 1) * 3), Bd = new Float32Array((NT + 1) * 3);
    // The half twist is spread along the whole ribbon with a smooth periodic density peaked at the crossing,
    // so the twist rate never jumps: phi(0) = 0, phi(2pi) = pi.
    var dens = new Float64Array(NT + 1), acc = new Float64Array(NT + 1);
    for (i = 0; i <= NT; i++) dens[i] = Math.exp(KAPPA * Math.cos(TS[i] - (T0 + tw)));
    for (i = 1; i <= NT; i++) acc[i] = acc[i - 1] + 0.5 * (dens[i] + dens[i - 1]);
    for (i = 0; i <= NT; i++) {
      var ph = Math.PI * acc[i] / acc[NT] + BANK[i];
      var cp = Math.cos(ph), sp = Math.sin(ph), Nn = NN[i], Bn = BB[i];
      var W = [cp * Nn[0] + sp * Bn[0], cp * Nn[1] + sp * Bn[1], cp * Nn[2] + sp * Bn[2]];
      var Bp = crs(TT[i], W);
      Wd.set(W, i * 3); Bd.set(Bp, i * 3);
    }
    var sg = new THREE.BufferGeometry();
    var spos = new Float32Array((NT + 1) * (NV + 1) * 3), scol = new Float32Array((NT + 1) * (NV + 1) * 3);
    var sidx = [];
    for (i = 0; i < NT; i++) for (var j = 0; j < NV; j++) {
      var a = i * (NV + 1) + j, b = (i + 1) * (NV + 1) + j;
      sidx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    sg.setAttribute('position', new THREE.BufferAttribute(spos, 3).setUsage(THREE.DynamicDrawUsage));
    sg.setAttribute('color', new THREE.BufferAttribute(scol, 3));
    sg.setIndex(sidx);
    var mesh = new THREE.Mesh(sg, surfMat); mesh.frustumCulled = false; mesh.renderOrder = 1; group.add(mesh);
    var pg = new THREE.BufferGeometry();
    pg.setAttribute('position', sg.attributes.position); pg.setAttribute('color', sg.attributes.color); pg.setIndex(pidx);
    var pts = new THREE.Points(pg, ptsMat); pts.frustumCulled = false; pts.renderOrder = 3; pts.visible = false; group.add(pts);
    var lg = new THREE.BufferGeometry();
    var lpos = new Float32Array(NSL * (NT + 1) * 3), lcol = new Float32Array(NSL * (NT + 1) * 4), lidx = [];
    for (var m = 0; m < NSL; m++) for (i = 0; i < NT; i++) lidx.push(m * (NT + 1) + i, m * (NT + 1) + i + 1);
    lg.setAttribute('position', new THREE.BufferAttribute(lpos, 3).setUsage(THREE.DynamicDrawUsage));
    lg.setAttribute('color', new THREE.BufferAttribute(lcol, 4));
    lg.setIndex(lidx);
    var lines = new THREE.LineSegments(lg, lineMat); lines.frustumCulled = false; lines.renderOrder = 2; group.add(lines);
    sheets.push({ c0: k * 1.7, wf: 0.86 + 0.07 * k, D: (k - mid) * 0.014, Wd: Wd, Bd: Bd, sg: sg, spos: spos, scol: scol, lg: lg, lpos: lpos, lcol: lcol, pts: pts });
  }

  // Every term below is antiperiodic in t (curl, drift, sheet offset), so strand s meets strand -s at the seam:
  // the surface closes as a true Möbius band.
  function shape(flow) {
    for (var k = 0; k < sheets.length; k++) {
      var sh = sheets[k], Wd = sh.Wd, Bd = sh.Bd, spos = sh.spos, lpos = sh.lpos;
      for (var i = 0; i <= NT; i++) {
        var t = TS[i];
        var kap = 0.5 * Math.cos(1.5 * t + sh.c0 + flow);
        var und = 0.17 * Math.cos(1.5 * t + sh.c0 + 1.3 + 1.3 * flow);
        var dd = sh.D * Math.cos(t / 2), w = WID[i] * sh.wf, c = CX[i], i3 = i * 3;
        var wx = Wd[i3], wy = Wd[i3 + 1], wz = Wd[i3 + 2], bx = Bd[i3], by = Bd[i3 + 1], bz = Bd[i3 + 2];
        for (var j = 0; j <= NV; j++) {
          var s = -1 + 2 * j / NV, sp = s + und * (1 - s * s), on = w * sp, ob = w * kap * (sp * sp - 1 / 3) + dd, q = (i * (NV + 1) + j) * 3;
          spos[q] = c[0] + on * wx + ob * bx; spos[q + 1] = c[1] + on * wy + ob * by; spos[q + 2] = c[2] + on * wz + ob * bz;
        }
        for (var m = 0; m < NSL; m++) {
          var s2 = -1 + 2 * m / (NSL - 1), sp2 = s2 + und * (1 - s2 * s2), on2 = w * sp2, ob2 = w * kap * (sp2 * sp2 - 1 / 3) + dd, r = (m * (NT + 1) + i) * 3;
          lpos[r] = c[0] + on2 * wx + ob2 * bx; lpos[r + 1] = c[1] + on2 * wy + ob2 * by; lpos[r + 2] = c[2] + on2 * wz + ob2 * bz;
        }
      }
      sh.sg.attributes.position.needsUpdate = true; sh.sg.computeVertexNormals();
      sh.lg.attributes.position.needsUpdate = true;
    }
  }

  var scene = new THREE.Scene();
  scene.add(group);
  var hemi = new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 0.82); scene.add(hemi);
  scene.add(new THREE.AmbientLight(0xffffff, 0.12));
  var key = new THREE.DirectionalLight(0xffffff, 0.95); key.position.set(-1.6, 2.2, 3); scene.add(key);
  var rim = new THREE.DirectionalLight(0xffffff, 0.3); rim.position.set(2, -1, -2); scene.add(rim);

  var sc = document.createElement('canvas'); sc.width = sc.height = 256;
  var shadowTex = new THREE.CanvasTexture(sc);
  var shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
  var shadow = new THREE.Mesh(new THREE.PlaneGeometry(2.7, 1.0), shadowMat);
  shadow.rotation.x = -Math.PI / 2; shadow.position.set(0.08, -0.52, -0.05); shadow.renderOrder = 0; scene.add(shadow);
  function paintShadow(rgb, a0) {
    var x = sc.getContext('2d'); x.clearRect(0, 0, 256, 256);
    var g = x.createRadialGradient(128, 128, 0, 128, 128, 128), base = 'rgba(' + rgb.join(',') + ',';
    g.addColorStop(0, base + a0 + ')'); g.addColorStop(0.5, base + (a0 * 0.38).toFixed(3) + ')'); g.addColorStop(1, base + '0)');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); shadowTex.needsUpdate = true;
  }

  // a far, sparse star field (off unless a palette asks for it); a small seeded generator keeps it the same on every load
  var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  var NSTAR = 900, starPos = new Float32Array(NSTAR * 3);
  for (i = 0; i < NSTAR; i++) { starPos[i * 3] = (rnd() * 2 - 1) * 4.6; starPos[i * 3 + 1] = (rnd() * 2 - 1) * 2.1; starPos[i * 3 + 2] = -1.2 - rnd() * 3.5; }
  var starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  var starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.3, sizeAttenuation: false, transparent: true, opacity: 0.55, depthWrite: false });
  var stars = new THREE.Points(starGeo, starMat); stars.visible = false; stars.renderOrder = 0; scene.add(stars);

  var camera = new THREE.PerspectiveCamera(26, 2, 0.1, 50);

  /* ---------- palette ---------- */
  function hex3(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function apply(p) {
    var dark = !!p.dark, glow = !!p.glow;
    var dl = hex3(p.disc).map(lin), gl = hex3(p.gov).map(lin), il = hex3(p.ink).map(lin), fi = Math.max(0, Math.min(1, +p.line || 0));
    var edgeA = glow ? 0.5 : 0.7, innerA = glow ? 0.2 : 0.32;
    for (var k = 0; k < sheets.length; k++) {
      var sh = sheets[k], scol = sh.scol, lcol = sh.lcol;
      for (var i = 0; i <= NT; i++) {
        var tn = TONE[i], r = dl[0] + (gl[0] - dl[0]) * tn, g = dl[1] + (gl[1] - dl[1]) * tn, b = dl[2] + (gl[2] - dl[2]) * tn;
        for (var j = 0; j <= NV; j++) { var q = (i * (NV + 1) + j) * 3; scol[q] = r; scol[q + 1] = g; scol[q + 2] = b; }
        for (var m = 0; m < NSL; m++) { var o = (m * (NT + 1) + i) * 4; lcol[o] = r + (il[0] - r) * fi; lcol[o + 1] = g + (il[1] - g) * fi; lcol[o + 2] = b + (il[2] - b) * fi; lcol[o + 3] = (m === 0 || m === NSL - 1) ? edgeA : innerA; }
      }
      sh.sg.attributes.color.needsUpdate = true; sh.lg.attributes.color.needsUpdate = true;
    }
    var blend = glow ? THREE.AdditiveBlending : THREE.NormalBlending;
    surfMat.blending = blend; lineMat.blending = blend; ptsMat.blending = blend;
    glowOn = glow; levels();
    surfMat.needsUpdate = lineMat.needsUpdate = ptsMat.needsUpdate = true;
    hemi.groundColor.setHex(dark ? 0x2a2e36 : 0x8a8a8a);
    if (dark) { paintShadow(hex3(p.disc), 0.07); shadowMat.blending = THREE.AdditiveBlending; }
    else { paintShadow([30, 30, 30], p.shadow != null ? +p.shadow : 0.42); shadowMat.blending = THREE.NormalBlending; }
    shadowMat.needsUpdate = true;
    stars.visible = !!p.stars; starMat.color.setHex(parseInt(p.ink.replace('#', ''), 16));
    dirty = true;
  }
  function levels() {
    surfMat.opacity = glowOn ? (PT.on ? 0.06 : 0.075) : 0.2;
    lineMat.opacity = glowOn ? 0.85 : 1;
    ptsMat.opacity = PT.opacity * (glowOn ? 1 : 0.8); ptsMat.size = PT.size;
  }
  /* particles are independent of the palette: particles({ on, step, size, opacity }) */
  function particles(o) {
    o = o || {};
    if (o.step != null) {
      var st = Math.max(1, Math.min(8, Math.round(o.step)));
      if (st !== PT.step) { PT.step = st; var idx = ptIndex(st); for (var k = 0; k < sheets.length; k++) sheets[k].pts.geometry.setIndex(idx); }
    }
    if (o.on != null) PT.on = !!o.on;
    if (o.size != null) PT.size = +o.size;
    if (o.opacity != null) PT.opacity = +o.opacity;
    for (var n = 0; n < sheets.length; n++) sheets[n].pts.visible = PT.on;
    levels(); dirty = true;
    return { on: PT.on, step: PT.step, size: PT.size, opacity: PT.opacity };
  }

  /* ---------- labels (DOM overlay, projected each frame) ---------- */
  var FR = [0.2, 0.35, 0.5, 0.65, 0.8];
  var Mc = 4000, cum = [0], prev = C(0);
  for (i = 1; i <= Mc; i++) { var qq = C(TAU * i / Mc); cum.push(cum[i - 1] + Math.hypot(qq[0] - prev[0], qq[1] - prev[1], qq[2] - prev[2])); prev = qq; }
  var TOT = cum[Mc], LA = cum[Mc / 4], LB = cum[3 * Mc / 4];
  function tAt(len) { len = ((len % TOT) + TOT) % TOT; var lo = 0, hi = Mc; while (hi - lo > 1) { var md = (lo + hi) >> 1; if (cum[md] < len) lo = md; else hi = md; } return TAU * hi / Mc; }
  var STAGE_PTS = [];
  for (k = 0; k < 5; k++) STAGE_PTS.push({ p: C(tAt(LA + (LB - LA) * FR[k])), lobe: -1 });
  for (k = 0; k < 5; k++) STAGE_PTS.push({ p: C(tAt(LB + (TOT - LB + LA) * FR[k])), lobe: 1 });
  var dots = ov.querySelectorAll('[data-dot]'), sts = ov.querySelectorAll('[data-st]'), loops = ov.querySelectorAll('[data-loop]'), gates = ov.querySelectorAll('[data-gate]');
  var v3 = new THREE.Vector3(), Wpx = 1, Hpx = 1;
  function proj(p) { v3.set(p[0], p[1], p[2]).applyMatrix4(group.matrixWorld).project(camera); return [(v3.x * 0.5 + 0.5) * Wpx, (-v3.y * 0.5 + 0.5) * Hpx]; }
  function put(el, xy, ax) { el.style.transform = 'translate(' + xy[0].toFixed(1) + 'px,' + xy[1].toFixed(1) + 'px) translate(' + ax + ',-50%)'; }
  function placeLabels() {
    var lc = [proj([-0.56, 0, 0]), proj([0.56, 0, 0])];
    put(loops[0], lc[0], '-50%'); put(loops[1], lc[1], '-50%');
    put(gates[0], proj([0, 0.25, 0]), '-50%'); put(gates[1], proj([0, -0.25, 0]), '-50%');
    for (var n = 0; n < STAGE_PTS.length; n++) {
      var sp = STAGE_PTS[n], P = proj(sp.p), L = lc[sp.lobe < 0 ? 0 : 1];
      var dx = P[0] - L[0], dy = P[1] - L[1], d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d;
      var off = 26 + HW * Hpx * 0.42;
      var x = P[0] + dx * off, y = P[1] + dy * off * 0.85;
      put(dots[n], P, '-50%');
      // the first and last stage of each loop sit beside the crossing: centre them so they don't run into the gate labels
      var nearX = n % 5 === 0 || n % 5 === 4;
      put(sts[n], [x, y], (nearX || Math.abs(dx) < 0.35) ? '-50%' : (dx > 0 ? '0%' : '-100%'));
    }
  }

  /* ---------- sizing ---------- */
  var small = false;
  function resize() {
    var r = stage.getBoundingClientRect(); Wpx = Math.max(1, r.width); Hpx = Math.max(1, r.height);
    renderer.setSize(Wpx, Hpx, false);
    camera.aspect = Wpx / Hpx;
    small = Wpx < SMALL_W; ov.classList.toggle('small', small);
    var tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    var needX = small ? 1.3 : 1.72, needY = 0.64; // wider than the original (1.4): room for the outer stage labels in a narrow column
    var d = Math.max(needX / (tanH * camera.aspect), needY / tanH);
    camera.position.set(0, d * 0.3, d); camera.lookAt(0, -0.05, 0); camera.updateProjectionMatrix();
    dirty = true;
  }

  /* ---------- motion and input ---------- */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clock = 0, last = performance.now(), yawOff = 0, pitchOff = 0, dragging = false, lx = 0, ly = 0, visible = true, dirty = true;
  canvas.addEventListener('pointerdown', function (e) { dragging = true; lx = e.clientX; ly = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch (err) {} });
  canvas.addEventListener('pointermove', function (e) { if (!dragging) return; yawOff += (e.clientX - lx) * 0.006; pitchOff = Math.max(-0.7, Math.min(0.5, pitchOff + (e.clientY - ly) * 0.004)); lx = e.clientX; ly = e.clientY; dirty = true; });
  function up() { dragging = false; }
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  canvas.addEventListener('keydown', function (e) {
    var hit = true;
    if (e.key === 'ArrowLeft') yawOff -= 0.12; else if (e.key === 'ArrowRight') yawOff += 0.12;
    else if (e.key === 'ArrowUp') pitchOff = Math.max(-0.7, pitchOff - 0.08); else if (e.key === 'ArrowDown') pitchOff = Math.min(0.5, pitchOff + 0.08); else hit = false;
    if (hit) { e.preventDefault(); dirty = true; }
  });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }) : null;
  if (io) io.observe(stage);
  var ro = new ResizeObserver(resize); ro.observe(stage);

  var raf = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    var dt = Math.min(64, now - last); last = now;
    if (!visible || document.hidden) return;
    if (!reduce) { clock += dt; dirty = true; }
    if (!dirty) return;
    dirty = false;
    shape(clock * 0.00024);
    group.rotation.y = yawOff + 0.24 * Math.sin(clock * 0.00017);
    group.rotation.x = pitchOff + 0.05 * Math.sin(clock * 0.00012);
    key.position.set(-1.6 + 1.3 * Math.sin(clock * 0.00021), 2.2, 3);
    group.updateMatrixWorld();
    renderer.render(scene, camera);
    placeLabels();
  }
  apply(palette || { disc: '#FFFFFF', gov: '#2A2A2A', ink: '#1C1C1C', dark: false, glow: false, line: 0.3, shadow: 0.34 });
  resize();
  raf = requestAnimationFrame(frame);
  return { apply: apply, stop: function () {
    cancelAnimationFrame(raf); ro.disconnect(); if (io) io.disconnect();
    scene.traverse(function (o) { if (o.geometry) o.geometry.dispose(); });
    [surfMat, lineMat, ptsMat, shadowMat, starMat].forEach(function (m) { m.dispose(); }); shadowTex.dispose();
    renderer.dispose();
  } };
}
