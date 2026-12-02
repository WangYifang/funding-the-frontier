/* GPU fluid solver used to paint the ink on the cover (WebGL2).
   Incompressible Navier-Stokes on a grid ("stable fluids", Stam 1999):
     advect velocity and dye  ->  add forces (splats, buoyancy, vorticity confinement)
     ->  project to divergence-free (pressure Poisson solve, Jacobi iterations).
   Buoyancy pulls water containing ink downward (ink is denser than water), which
   is what makes falling ink roll up into mushroom-shaped vortex rings.
   Moving "splats" from the vortex-ring cascade in App.tsx inject ink and momentum. */

const VS = `#version 300 es
precision highp float;
in vec2 aPos;
out vec2 vUv; out vec2 vL; out vec2 vR; out vec2 vT; out vec2 vB;
uniform vec2 texel;
void main() {
  vUv = aPos * 0.5 + 0.5;
  vL = vUv - vec2(texel.x, 0.0); vR = vUv + vec2(texel.x, 0.0);
  vT = vUv + vec2(0.0, texel.y); vB = vUv - vec2(0.0, texel.y);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FS = {
  advect: `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uVel; uniform sampler2D uSrc; uniform vec2 velTexel; uniform float dt; uniform float diss;
void main() { vec2 c = vUv - dt * texture(uVel, vUv).xy * velTexel; o = diss * texture(uSrc, c); }`,
  splat: `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTarget; uniform float aspect; uniform vec3 color; uniform vec2 point; uniform float radius;
void main() { vec2 p = vUv - point; p.x *= aspect; vec3 s = exp(-dot(p, p) / radius) * color; o = vec4(texture(uTarget, vUv).xyz + s, 1.0); }`,
  buoy: `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uVel; uniform sampler2D uDye; uniform float k;
void main() { vec2 v = texture(uVel, vUv).xy; float d = texture(uDye, vUv).x; o = vec4(v + vec2(0.0, -k * d), 0.0, 1.0); }`,
  curl: `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVel;
void main() { float c = texture(uVel, vR).y - texture(uVel, vL).y - texture(uVel, vT).x + texture(uVel, vB).x; o = vec4(0.5 * c, 0.0, 0.0, 1.0); }`,
  vort: `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVel; uniform sampler2D uCurl; uniform float eps; uniform float dt;
void main() {
  float L = texture(uCurl, vL).x, R = texture(uCurl, vR).x, T = texture(uCurl, vT).x, B = texture(uCurl, vB).x, C = texture(uCurl, vUv).x;
  vec2 f = 0.5 * vec2(abs(T) - abs(B), abs(R) - abs(L));
  f /= length(f) + 1e-4; f *= eps * C; f.y *= -1.0;
  o = vec4(texture(uVel, vUv).xy + f * dt, 0.0, 1.0);
}`,
  div: `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uVel;
void main() {
  float L = texture(uVel, vL).x, R = texture(uVel, vR).x, T = texture(uVel, vT).y, B = texture(uVel, vB).y;
  vec2 C = texture(uVel, vUv).xy;
  if (vL.x < 0.0) L = -C.x; if (vR.x > 1.0) R = -C.x; if (vT.y > 1.0) T = -C.y; if (vB.y < 0.0) B = -C.y;
  o = vec4(0.5 * (R - L + T - B), 0.0, 0.0, 1.0);
}`,
  scale: `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uTex; uniform float k;
void main() { o = k * texture(uTex, vUv); }`,
  pressure: `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uP; uniform sampler2D uDiv;
void main() {
  float L = texture(uP, vL).x, R = texture(uP, vR).x, T = texture(uP, vT).x, B = texture(uP, vB).x;
  o = vec4((L + R + B + T - texture(uDiv, vUv).x) * 0.25, 0.0, 0.0, 1.0);
}`,
  grad: `#version 300 es
precision highp float;
in vec2 vUv; in vec2 vL; in vec2 vR; in vec2 vT; in vec2 vB; out vec4 o;
uniform sampler2D uP; uniform sampler2D uVel;
void main() {
  float L = texture(uP, vL).x, R = texture(uP, vR).x, T = texture(uP, vT).x, B = texture(uP, vB).x;
  o = vec4(texture(uVel, vUv).xy - vec2(R - L, T - B), 0.0, 1.0);
}`,
  // Ink over water: thin ink is a warm translucent tan, dense ink goes to deep brown.
  display: `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o;
uniform sampler2D uDye;
void main() {
  float d = texture(uDye, vUv).x;
  float a = 1.0 - exp(-3.0 * d);
  vec3 thin = vec3(0.69, 0.54, 0.41), mid = vec3(0.50, 0.28, 0.0), dense = vec3(0.20, 0.10, 0.0);
  vec3 c = mix(thin, mid, smoothstep(0.08, 0.6, d));
  c = mix(c, dense, smoothstep(0.6, 1.8, d));
  o = vec4(c * a, a);
}`,
};

type FBO = { tex: WebGLTexture; fb: WebGLFramebuffer; w: number; h: number };
type Double = { read: FBO; write: FBO; swap(): void };

export type InkSplat = { x: number; y: number; dx: number; dy: number; dye: number; r: number };

export class FluidInk {
  private gl: WebGL2RenderingContext;
  private progs: Record<string, { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> }> = {};
  private vel!: Double; private dye!: Double; private prs!: Double; private divg!: FBO; private curl!: FBO;
  private simW = 0; private simH = 0; private dyeW = 0; private dyeH = 0;
  config = { velDiss: 0.997, dyeDiss: 0.9997, pressureIters: 24, curl: 3, buoyancy: 10 };

  static create(canvas: HTMLCanvasElement): FluidInk | null {
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true });
    if (!gl || !gl.getExtension('EXT_color_buffer_float')) return null;
    gl.getExtension('OES_texture_float_linear');
    try { return new FluidInk(gl); } catch { return null; }
  }

  private constructor(gl: WebGL2RenderingContext) {
    this.gl = gl;
    const vs = this.shader(gl.VERTEX_SHADER, VS);
    for (const [name, src] of Object.entries(FS)) {
      const p = gl.createProgram()!;
      gl.attachShader(p, vs); gl.attachShader(p, this.shader(gl.FRAGMENT_SHADER, src));
      gl.bindAttribLocation(p, 0, 'aPos');
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link');
      const u: Record<string, WebGLUniformLocation | null> = {};
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i)!; u[info.name] = gl.getUniformLocation(p, info.name); }
      this.progs[name] = { p, u };
    }
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  private shader(type: number, src: string) {
    const gl = this.gl, s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'compile');
    return s;
  }

  private fbo(w: number, h: number): FBO {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    const fb = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fb, w, h };
  }
  private double(w: number, h: number): Double {
    const d: Double = { read: this.fbo(w, h), write: this.fbo(w, h), swap() { const t = this.read; this.read = this.write; this.write = t; } };
    return d;
  }

  resize(aspect: number, simRes = 180, dyeRes = 900) {
    this.simH = simRes; this.simW = Math.round(simRes * aspect);
    this.dyeH = dyeRes; this.dyeW = Math.round(dyeRes * aspect);
    this.vel = this.double(this.simW, this.simH);
    this.prs = this.double(this.simW, this.simH);
    this.divg = this.fbo(this.simW, this.simH);
    this.curl = this.fbo(this.simW, this.simH);
    this.dye = this.double(this.dyeW, this.dyeH);
  }

  private run(name: string, target: FBO | null, uniforms: Record<string, number | number[] | FBO>) {
    const gl = this.gl, prog = this.progs[name];
    gl.useProgram(prog.p);
    let unit = 0;
    for (const [k, v] of Object.entries(uniforms)) {
      const loc = prog.u[k];
      if (loc === undefined || loc === null) continue;
      if (typeof v === 'number') gl.uniform1f(loc, v);
      else if (Array.isArray(v)) (v.length === 2 ? gl.uniform2f(loc, v[0], v[1]) : gl.uniform3f(loc, v[0], v[1], v[2]));
      else { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v.tex); gl.uniform1i(loc, unit); unit++; }
    }
    if (target) { gl.bindFramebuffer(gl.FRAMEBUFFER, target.fb); gl.viewport(0, 0, target.w, target.h); }
    else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  /** Advance the fluid by dt seconds. Splat positions are in 0..1 uv (y up), velocities in uv/s. */
  step(dt: number, splats: InkSplat[]) {
    const c = this.config, sT = [1 / this.simW, 1 / this.simH], dT = [1 / this.dyeW, 1 / this.dyeH];
    const aspect = this.simW / this.simH;
    for (const s of splats) {
      const r = s.r * s.r;
      this.run('splat', this.vel.write, { texel: sT, uTarget: this.vel.read, aspect, point: [s.x, s.y], radius: r, color: [s.dx * this.simW, s.dy * this.simH, 0] });
      this.vel.swap();
      this.run('splat', this.dye.write, { texel: dT, uTarget: this.dye.read, aspect, point: [s.x, s.y], radius: r, color: [s.dye, 0, 0] });
      this.dye.swap();
    }
    this.run('buoy', this.vel.write, { texel: sT, uVel: this.vel.read, uDye: this.dye.read, k: c.buoyancy * dt });
    this.vel.swap();
    this.run('curl', this.curl, { texel: sT, uVel: this.vel.read });
    this.run('vort', this.vel.write, { texel: sT, uVel: this.vel.read, uCurl: this.curl, eps: c.curl, dt });
    this.vel.swap();
    this.run('div', this.divg, { texel: sT, uVel: this.vel.read });
    this.run('scale', this.prs.write, { texel: sT, uTex: this.prs.read, k: 0.8 });
    this.prs.swap();
    for (let i = 0; i < c.pressureIters; i++) {
      this.run('pressure', this.prs.write, { texel: sT, uP: this.prs.read, uDiv: this.divg });
      this.prs.swap();
    }
    this.run('grad', this.vel.write, { texel: sT, uP: this.prs.read, uVel: this.vel.read });
    this.vel.swap();
    this.run('advect', this.vel.write, { texel: sT, uVel: this.vel.read, uSrc: this.vel.read, velTexel: sT, dt, diss: c.velDiss });
    this.vel.swap();
    this.run('advect', this.dye.write, { texel: dT, uVel: this.vel.read, uSrc: this.dye.read, velTexel: sT, dt, diss: c.dyeDiss });
    this.dye.swap();
  }

  render() {
    const gl = this.gl;
    gl.clearColor(0, 0, 0, 0);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
    gl.clear(gl.COLOR_BUFFER_BIT);
    this.run('display', null, { texel: [1 / this.dyeW, 1 / this.dyeH], uDye: this.dye.read });
  }
}
