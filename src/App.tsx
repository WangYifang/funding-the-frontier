import React from 'react';
import { FluidInk, InkSplat } from './fluidInk';

/* ------------------------------------------------------------------ */
/* Content. Edit these constants to update the page.                   */
/* An empty URL hides or swaps the matching button.                    */
/* ------------------------------------------------------------------ */

const PAPER_TITLE = 'Visualising the impacts of science and science funding';
const TAGLINE = 'Visualising the impacts of science and science funding.';
const VENUE = 'Nature Human Behaviour';
const VENUE_STATUS = '(Forthcoming)';

const PAPER_URL = 'https://arxiv.org/abs/2509.16323'; // link to the published paper or preprint
const SYSTEM_URL = 'https://fundingthefrontier.com';
const DEMO_VIDEO_ID = 'yx8qSWBh6aU'; // YouTube id of the demo video
const DEMO_URL = '#video'; // hero "Watch the video" button
const REPO_URL = ''; // code & data repository, once released

const AUTHORS = [
  'Yifang Wang',
  'Yifan Qian',
  'Xiaoyu Qi',
  'Yian Yin',
  'Shengqi Dang',
  'Ziqing Qian',
  'Benjamin F. Jones',
  'Nan Cao',
  'Dashun Wang',
];

// Affiliation logos. Put an image in public/logos/ and set `logo` to show it;
// without one, the name is shown as a placeholder wordmark.
// Full-colour versions for the closing logo strip, with heights tuned the same way.
const AFFILIATION_COLOR: Record<string, { logo: string; h: number }> = {
  'Florida State University': { logo: 'logos/color/fsu.png', h: 40 },
  'Northwestern University': { logo: 'logos/color/northwestern.png', h: 54 },
  'Cornell University': { logo: 'logos/color/cornell.png', h: 70 },
  'Tongji University': { logo: 'logos/color/tongji.png', h: 60 },
};

// h: display height in px, tuned so the four marks look the same size.
const AFFILIATIONS: { name: string; logo?: string; url?: string; h?: number }[] = [
  { name: 'Northwestern University', logo: 'logos/northwestern.png', h: 36, url: 'https://www.northwestern.edu' },
  { name: 'Florida State University', logo: 'logos/fsu.png', h: 26, url: 'https://www.fsu.edu' },
  { name: 'Cornell University', logo: 'logos/cornell.png', h: 40, url: 'https://www.cornell.edu' },
  { name: 'Tongji University', logo: 'logos/tongji.png', h: 36, url: 'https://www.tongji.edu.cn' },
]

// Who the system is for. Icons live in public/stakeholders/.
const STAKEHOLDERS = [
  { label: 'Funding agencies', icon: 'stakeholders/funding-agencies.png' },
  { label: 'National policymakers', icon: 'stakeholders/policymakers.png' },
  { label: 'University leaders', icon: 'stakeholders/university-leaders.png' },
  { label: 'Scientists', icon: 'stakeholders/scientists.png' },
];

type MediaItem = {
  kind: string; // e.g. NEWS, MEDIA
  date: string;
  outlet: string; // used for the image alt text
  title: string;
  blurb?: string;
  url: string;
  image?: string;
  fit?: 'cover' | 'contain'; // contain for logos on white
};
const MEDIA: MediaItem[] = [
  {
    kind: 'News',
    date: 'Oct 1, 2025',
    outlet: 'Nature',
    title: 'Will your study change the world? This AI tool predicts the impact of your research',
    blurb: 'A tool called Funding the Frontier visualizes all the downstream impacts of funding — and predicts which studies will have the biggest societal impact.',
    url: 'https://www.nature.com/articles/d41586-025-03120-6',
    image: 'media/nature.jpg',
    fit: 'contain',
  },
  {
    kind: 'News',
    date: 'Oct 28, 2025',
    outlet: 'Chemistry World',
    title: 'AI tool paints bigger picture of global impact of millions of research grants, papers and patents',
    url: 'https://www.chemistryworld.com/news/ai-tool-paints-bigger-picture-of-global-impact-of-millions-of-research-grants-papers-and-patents/4022383.article',
    image: 'media/chemistryworld.jpg',
  },
  {
    kind: 'News',
    date: 'Feb 19, 2026',
    outlet: 'C&EN',
    title: 'Can we predict which chemistry research projects will pay off?',
    url: 'https://cen.acs.org/physical-chemistry/predict-chemistry-research-projects-succeed/104/web/2026/02',
    image: 'media/cen.jpg',
  },
  {
    kind: 'Media',
    date: 'Mar 5, 2026',
    outlet: 'Northwestern Innovation Institute',
    title: 'From Grants To Real-World Impact',
    blurb: 'Funding the Frontier maps how research funding moves through the scientific ecosystem and into society.',
    url: 'https://niinstitute.kellogg.northwestern.edu/press/new-platform-tracks-the-real-world-impact-of-research-funding',
    image: 'media/nii.jpg',
  },
];

// Invited presentations. Logos live in public/venues/ and are shown in grey.
type Talk = { date: string; venue: string; logo?: string; logoH?: number; url?: string };
const TALKS: Talk[] = [
  {
    date: 'Jul 2026',
    venue: 'IC2S2 2026, Burlington, VT',
    logo: 'venues/ic2s2.png',
    logoH: 38,
  },
  {
    date: 'Jun 2026',
    venue: 'NetSci 2026, Cambridge, MA',
    logo: 'venues/netsci.png',
    logoH: 40,
  },
  {
    date: 'Jul 2024',
    venue: 'ICSSI 2024, National Academy of Sciences, Washington, DC',
    logo: 'venues/icssi.svg',
    logoH: 20,
  },
];

// BibTeX shown in the Citation section. Update year/volume/pages once published.
const BIBTEX = `@article{wang2026fundingthefrontier,
  title   = {Visualising the impacts of science and science funding
             with {Funding the Frontier}},
  author  = {Wang, Yifang and Qian, Yifan and Qi, Xiaoyu and Yin, Yian and
             Dang, Shengqi and Qian, Ziqing and Jones, Benjamin F. and
             Cao, Nan and Wang, Dashun},
  journal = {Nature Human Behaviour},
  year    = {2026},
  note    = {Forthcoming}
}`;

/* ------------------------------------------------------------------ */

const NAV = [
  { id: 'top', label: 'Home' },
  { id: 'summary', label: 'Summary' },
  { id: 'video', label: 'Video' },
  { id: 'data', label: 'Data & Code' },
  { id: 'citation', label: 'Citation' },
  { id: 'media', label: 'Media' },
  { id: 'talks', label: 'Talks' },
];

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

function Wordmark() {
  return (
    <a href="#top" className="wordmark" aria-label="Funding the Frontier">
      <span className="wm-funding">Funding</span>
      <span className="wm-the">the</span>
      <span className="wm-frontier">Frontier</span>
    </a>
  );
}

/* ===================================================================
   PREVIOUS COVER (network metaphor), kept for reference and disabled.
   To restore it, remove this comment wrapper and render <Teaser /> again.
   ===================================================================

/* Teaser illustration: grants -> papers -> broader impact, with grants also
   leading directly to some patents and clinical trials. Positions are loose
   on purpose, to read like a complex system rather than a pipeline.
type Pt = { x: number; y: number };
const curve = (a: Pt, b: Pt, bend: number) => {
  // Quadratic-ish cubic bending `bend` px to the left of the a->b direction.
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
  const cx = mx - (dy / d) * bend, cy = my + (dx / d) * bend;
  return `M ${a.x} ${a.y} Q ${Math.round(cx)} ${Math.round(cy)} ${b.x} ${b.y}`;
};

function Teaser({ bg = false }: { bg?: boolean }) {
  // bg: reused as a decorative background (cropped to fill, no labels, unique SVG ids).
  const p = bg ? 'bg-' : '';
  const N = {
    grants: { x: 120, y: 520 },
    papers: { x: 360, y: 345 },
    patents: { x: 655, y: 150 },
    policy: { x: 800, y: 420 },
    news: { x: 630, y: 700 },
    trials: { x: 330, y: 745 },
  };
  const labels: { at: Pt; text: string; kind?: 'strong' | 'accent'; r: number }[] = [
    { at: N.grants, text: 'Grants', kind: 'strong', r: 24 },
    { at: N.papers, text: 'Papers', kind: 'strong', r: 20 },
    { at: N.patents, text: 'Patents', kind: 'accent', r: 17 },
    { at: N.policy, text: 'Policy', r: 17 },
    { at: N.news, text: 'News', r: 17 },
    { at: N.trials, text: 'Clinical trials', kind: 'accent', r: 17 },
  ];
  // Unlabelled nodes that make the web feel like part of a larger system.
  const minor: Pt[] = [
    { x: 520, y: 260 }, { x: 560, y: 470 }, { x: 860, y: 640 }, { x: 470, y: 600 },
    { x: 830, y: 220 }, { x: 230, y: 250 }, { x: 760, y: 820 }, { x: 160, y: 760 },
    { x: 598, y: 52 },
  ];
  // Optional small grey labels for minor nodes, by index.
  const minorLabels: Record<number, string> = { 7: 'Drugs', 8: 'Products' };
  // Main flow: grants -> papers -> four kinds of downstream impact.
  const main = [
    curve(N.grants, N.papers, -40),
    curve(N.papers, N.patents, -70),
    curve(N.papers, N.policy, -30),
    curve(N.papers, N.news, 60),
    curve(N.papers, N.trials, 50),
  ];
  // Faint background web.
  const web = [
    curve(N.patents, N.policy, -60), curve(N.policy, N.news, -70), curve(N.news, N.trials, -40),
    curve(minor[0], minor[1], 30), curve(minor[1], N.news, -20), curve(minor[4], N.policy, 20),
    curve(N.policy, minor[2], -30), curve(minor[3], N.trials, 20), curve(N.grants, minor[5], 30),
    curve(minor[5], N.papers, 25), curve(N.news, minor[6], 20), curve(N.trials, minor[7], -20),
    curve(minor[0], minor[4], -25), curve(N.patents, minor[8], 25),
  ];
  // Direct routes from grants to patents and clinical trials.
  const direct = [
    curve(N.grants, N.patents, -190),
    curve(N.grants, N.trials, 90),
  ];
  const dots = [[290, 470], [470, 140], [700, 320], [440, 470], [720, 560], [560, 830], [250, 640], [900, 320]];

  return (
    <svg className="teaser-art" viewBox="0 0 960 900" preserveAspectRatio={bg ? 'xMidYMid slice' : 'xMidYMid meet'} role={bg ? undefined : 'img'} aria-hidden={bg || undefined}
      aria-label="Illustration: grants lead to papers, which lead to patents, policy, news and clinical trials; grants also lead directly to some patents and clinical trials">
      <defs>
        <radialGradient id={`${p}blobA`} cx="20%" cy="15%" r="70%">
          <stop offset="0" stopColor="#c6a991" />
          <stop offset="1" stopColor="#c6a991" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}blobB`} cx="75%" cy="85%" r="60%">
          <stop offset="0" stopColor="#e1d2c6" />
          <stop offset="1" stopColor="#e1d2c6" stopOpacity="0" />
        </radialGradient>
        <filter id={`${p}glow`} filterUnits="userSpaceOnUse" x="-400" y="-400" width="1760" height="1700">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id={`${p}grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0.09 0" />
        </filter>
      </defs>
      <rect x="-400" y="-400" width="1760" height="1700" fill="#efe5dc" />
      <rect x="-400" y="-400" width="1760" height="1700" fill={`url(#${p}blobA)`} />
      <rect x="-400" y="-400" width="1760" height="1700" fill={`url(#${p}blobB)`} />
      <rect x="-400" y="-400" width="1760" height="1700" filter={`url(#${p}grain)`} />

      <g className="web">{web.map((d, i) => <path key={i} d={d} />)}</g>
      <g className="halo">{[...main, ...direct].map((d, i) => <path key={i} d={d} filter={`url(#${p}glow)`} />)}</g>
      <g className="links">{[...main, ...direct].map((d, i) => <path key={i} d={d} style={{ animationDelay: `${i * 0.4}s` }} />)}</g>

      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" className="dot" />)}
      {minor.map((m, i) => (
        <g key={i}>
          <circle cx={m.x} cy={m.y} r="12" className="node-halo" filter={`url(#${p}glow)`} opacity="0.6" />
          <circle cx={m.x} cy={m.y} r="8" className="node-fill minor" />
          {!bg && minorLabels[i] && <text x={m.x} y={m.y + 30} textAnchor="middle" className="minor-label">{minorLabels[i]}</text>}
        </g>
      ))}

      {labels.map((l) => (
        <g key={l.text} className="node">
          <circle cx={l.at.x} cy={l.at.y} r={l.r + 6} className="node-halo" filter={`url(#${p}glow)`} />
          <circle cx={l.at.x} cy={l.at.y} r={l.r} className="node-fill" />
          {l.kind === 'strong' && <circle cx={l.at.x} cy={l.at.y} r={l.r * 0.42} className="node-core" />}
          {l.kind === 'accent' && <circle cx={l.at.x} cy={l.at.y} r="9" className="node-ring" />}
          {!bg && <text x={l.at.x + l.r + 12} y={l.at.y + 5} className={`node-label${l.kind ? ` ${l.kind}` : ''}`}>{l.text}</text>}
        </g>
      ))}
    </svg>
  );
}

   =================================================================== */

// Small seeded RNG so the ink looks organic but renders the same every time.
function inkRng(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/* Cover illustration: a drop of ink falling into water.
   A grant lands on the surface, sinks as a vortex ring, and breaks up again and again
   into smaller rings that trail thin filaments and translucent sheets, the way real
   ink does in slow motion. The first breakup is "Papers"; its four rings become patents,
   clinical trials, news and policy, and some of those break up further (products, drugs).
   Thin drips also fall straight from the surface to patents and clinical trials.

   Physics (per ring, a buoyant vortex ring / "thermal"):
     dv/dt = g' m - Cd v|v| / r      gravity on the dense ink minus form drag on the ring
     dr/dt = alpha |v|               the ring entrains water and grows as it moves
   so each ring sinks fast at first, then slows as it grows (z ~ sqrt(t), like a thermal).
   When a ring has grown past a critical radius it goes unstable (Rayleigh-Taylor) and
   splits into smaller rings that fly outward and keep sinking. Old trails fade and widen
   by diffusion (width ~ sqrt(2 D age)). */
const INK_SIM = {
  surface: 140, // water surface (world units, 960 x 900 frame)
  dropX: 470,
  g: 95, // reduced gravity on the ink, g' = g (rho_ink - rho_water) / rho_water
  drag: 0.5, // vertical form drag
  dragX: 0.08, // sideways drag (rings coast outward)
  alpha: 0.075, // entrainment: dr/dt = alpha |v|
  splitAt: [24, 34, 24, 14], // radius at which a ring of generation g breaks up
  children: [4, 3, 2, 0],
  spreadOut: [4.0, 1.0, 0.8], // outward kick of the new rings, relative to the parent speed
  D: 9, // diffusion of old filaments (width grows with sqrt(2 D age))
  duration: 12, // seconds of (slowed-down) physics shown
  timeScale: 1,
};

type Ring = {
  x: number; y: number; vx: number; vy: number; r: number; m: number;
  gen: number; t0: number; alive: boolean; tEnd: number; ph: number;
  born: { x: number; y: number }; trail: { x: number; y: number; t: number }[];
  label?: string; minor?: boolean;
};

function useInkSimulation() {
  return React.useCallback(() => {
    const P = INK_SIM;
    const rand = inkRng(7);
    const rings: Ring[] = [];
    let t = 0;
    let dropY = -40, dropV = 0, impact = -1;
    const spawn = (x: number, y: number, vx: number, vy: number, r: number, gen: number, born?: { x: number; y: number }) => {
      const ring: Ring = { x, y, vx, vy, r, gen, m: gen === 0 ? 1 : 0.65 + rand() * 0.7, t0: t, alive: true, tEnd: Infinity, ph: rand() * 6.28,
        born: born ?? { x, y }, trail: [{ x, y, t }] };
      rings.push(ring);
      return ring;
    };
    const step = (dt: number) => {
      if (impact < 0) {
        dropV += 900 * dt; dropY += dropV * dt; // free fall of the drop
        if (dropY >= P.surface) { impact = t; spawn(P.dropX, P.surface + 6, 0, 300, 8, 0); }
      }
      for (const k of rings.slice()) {
        if (!k.alive) continue;
        const v = Math.hypot(k.vx, k.vy);
        k.vx += -P.dragX * k.vx * v / k.r * dt;
        k.vy += (P.g * k.m - P.drag * k.vy * v / k.r) * dt;
        k.x += k.vx * dt; k.y += k.vy * dt;
        k.r += P.alpha * v * dt;
        const last = k.trail[k.trail.length - 1];
        if (Math.hypot(k.x - last.x, k.y - last.y) > 2.5) k.trail.push({ x: k.x, y: k.y, t });
        if (k.gen < 3 && k.r > P.splitAt[k.gen]) {
          k.alive = false; k.tEnd = t;
          const n = P.children[k.gen];
          for (let i = 0; i < n; i++) {
            const side = -1 + (2 * (i + 0.5)) / n + ((rand() - 0.5) * 0.35) / n;
            const sp = v * (0.7 + rand() * 0.4) * P.spreadOut[k.gen];
            spawn(k.x + side * k.r, k.y, k.vx * 0.15 + side * sp, k.vy * 0.6, k.r * (0.34 + rand() * 0.1), k.gen + 1, { x: k.x, y: k.y });
          }
        }
      }
      t += dt;
    };
    return { rings, step, time: () => t, drop: () => ({ y: dropY, impact }) };
  }, []);
}

function InkTeaser({ bg = false }: { bg?: boolean }) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null); // water (and the 2D fallback ink)
  const fluidRef = React.useRef<HTMLCanvasElement>(null); // GPU fluid ink
  const frontRef = React.useRef<HTMLCanvasElement>(null); // labels, drop, drips
  const makeSim = useInkSimulation();
  const reduce = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const animate = !bg && !reduce;

  React.useEffect(() => {
    const canvas = canvasRef.current, fcanvas = fluidRef.current, front = frontRef.current;
    if (!canvas || !fcanvas || !front) return;
    const ctx = canvas.getContext('2d');
    const fctx = front.getContext('2d');
    if (!ctx || !fctx) return;
    const fluid = FluidInk.create(fcanvas); // null -> no WebGL2: fall back to drawn filaments
    const P = INK_SIM;
    const sim = makeSim();
    const DT = 1 / 120;
    let labelled = false;
    let raf = 0;
    let water: HTMLCanvasElement | null = null;
    let view = { s: 1, ox: 0, oy: 0, w: 0, h: 0, dpr: 1 };
    let fluidReady = false;

    // Name the rings once the cascade has formed: root split = Papers, its four rings left to right.
    const labelRings = () => {
      const [root] = sim.rings;
      const kids = sim.rings.filter((k) => k.gen === 1).sort((a, b) => a.x - b.x);
      if (!root || kids.length < 4) return;
      root.label = 'Papers';
      ['Patents', 'Clinical trials', 'News', 'Policy'].forEach((name, i) => { kids[i].label = name; });
      labelled = true;
    };
    const labelLeaves = () => {
      const kids = sim.rings.filter((k) => k.gen === 1).sort((a, b) => a.x - b.x);
      const pick = (parent: Ring | undefined, name: string, dir: number) => {
        if (!parent) return;
        const sub = sim.rings.filter((k) => k.gen === 2 && k.born.x === parent.x && k.born.y === parent.y);
        const ch = sub.sort((a, b) => dir * (a.x - b.x))[0];
        if (ch && !ch.label) { ch.label = name; ch.minor = true; }
      };
      pick(kids[0], 'Products', 1);
      pick(kids[1], 'Drugs', -1);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [canvas, front]) {
        c.width = Math.max(1, Math.round(rect.width * dpr));
        c.height = Math.max(1, Math.round(rect.height * dpr));
      }
      if (fluid && (fcanvas.width !== Math.round(rect.width * dpr) || fcanvas.height !== Math.round(rect.height * dpr))) {
        fcanvas.width = Math.max(1, Math.round(rect.width * dpr));
        fcanvas.height = Math.max(1, Math.round(rect.height * dpr));
        if (!fluidReady) { fluid.resize(Math.max(0.3, rect.width / Math.max(1, rect.height))); fluidReady = true; }
      }
      const s = bg ? Math.max(rect.width / 960, rect.height / 900) : Math.min(rect.width / 960, rect.height / 900);
      view = { s, ox: (rect.width - 960 * s) / 2, oy: (rect.height - 900 * s) / 2, w: rect.width, h: rect.height, dpr };
      water = paintWater(rect.width, rect.height, dpr);
    };

    // Static water: pale tank with soft horizontal light bands, ink-tinted surface band on top.
    const paintWater = (w: number, h: number, dpr: number) => {
      const c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(w * dpr)); c.height = Math.max(1, Math.round(h * dpr));
      const g = c.getContext('2d')!;
      g.scale(dpr, dpr);
      const grad = g.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#efe4da'); grad.addColorStop(0.5, '#f6f0ea'); grad.addColorStop(1, '#e6d9cc');
      g.fillStyle = grad; g.fillRect(0, 0, w, h);
      const r = inkRng(11);
      for (let i = 0; i < 90; i++) {
        const y = r() * h, amp = 1 + r() * 3, len = 0.004 + r() * 0.01;
        g.strokeStyle = r() < 0.5 ? 'rgba(255,255,255,0.35)' : 'rgba(150,120,95,0.07)';
        g.lineWidth = 0.6 + r() * 1.6;
        g.beginPath();
        for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x * len + i) * amp);
        g.stroke();
      }
      return c;
    };

    const draw = () => {
      const { s, ox, oy, w, h, dpr } = view;
      const t = sim.time();
      const X = (x: number) => ox + x * s, Y = (y: number) => oy + y * s;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      fctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fctx.clearRect(0, 0, w, h);
      if (water) ctx.drawImage(water, 0, 0, w, h);

      // surface band, darkening as the ink pools where the drop landed
      const { y: dropY, impact } = sim.drop();
      const sy = Y(P.surface);
      const band = ctx.createLinearGradient(0, sy - 120 * s, 0, sy);
      band.addColorStop(0, 'rgba(176,137,104,0.55)'); band.addColorStop(1, 'rgba(176,137,104,0.85)');
      ctx.fillStyle = band; ctx.fillRect(0, 0, w, sy);
      ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(0, sy, w, 3 * s);
      if (impact >= 0) {
        const spread = Math.sqrt(2 * P.D * (t - impact)) * 11 * s; // pool spreads by diffusion
        const pool = ctx.createRadialGradient(X(P.dropX), sy - 20 * s, 0, X(P.dropX), sy - 20 * s, Math.max(1, spread));
        pool.addColorStop(0, 'rgba(60,32,0,0.7)'); pool.addColorStop(0.6, 'rgba(90,50,10,0.35)'); pool.addColorStop(1, 'rgba(127,71,0,0)');
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, sy); ctx.clip();
        ctx.fillStyle = pool;
        ctx.beginPath(); ctx.ellipse(X(P.dropX), sy - 20 * s, spread, spread * 0.32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else {
        fctx.fillStyle = '#4f2d00';
        fctx.beginPath(); fctx.ellipse(X(P.dropX), Y(dropY), 6 * s, 8 * s, 0, 0, Math.PI * 2); fctx.fill();
      }

      const rings = sim.rings;
      const head = (k: Ring) => ({ x: k.alive ? k.x : k.trail[k.trail.length - 1].x, y: k.alive ? k.y : k.trail[k.trail.length - 1].y });
      // path from where a ring was born, arching up and out, then down along its trail
      // Filaments wander a little (shear and small eddies) and fan out along their length.
      const legPath = (k: Ring, off: number) => {
        ctx.beginPath();
        const b = k.born, f = k.trail[0];
        ctx.moveTo(X(b.x), Y(b.y));
        ctx.quadraticCurveTo(X((b.x + f.x) / 2 + off * 0.3), Y(Math.min(b.y, f.y) - Math.abs(f.x - b.x) * 0.45), X(f.x + off * 0.4), Y(f.y));
        const n = k.trail.length;
        for (let i = 1; i <= n; i++) {
          const q = i < n ? k.trail[i] : k.alive ? { x: k.x, y: k.y } : k.trail[n - 1];
          const u = i / n;
          const wob = Math.sin(i * 0.33 + k.ph + off * 0.2) * (2 + 6 * u) + Math.sin(i * 0.11 + k.ph * 2) * 4 * u;
          ctx.lineTo(X(q.x + off * (0.4 + 0.9 * u) + wob), Y(q.y));
        }
      };

      if (!fluid) {
      // 1. translucent sheets (dye that has diffused behind each ring)
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if ('filter' in ctx) ctx.filter = `blur(${Math.max(1, 3 * s)}px)`;
      for (const k of rings) {
        const age = t - k.t0;
        ctx.strokeStyle = `rgba(150,100,55,${(0.07 + 0.05 * (3 - k.gen) / 3).toFixed(3)})`;
        ctx.lineWidth = (k.r * 1.5 + Math.sqrt(2 * P.D * age) * 1.2) * s;
        legPath(k, 0); ctx.stroke();
      }
      ctx.restore();

      // 2. thin filaments: a few strands per ring, fading slightly with age
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      for (const k of rings) {
        const age = t - k.t0;
        const strands = k.gen === 0 ? 2 : 3;
        for (let j = 0; j < strands; j++) {
          const off = (j - (strands - 1) / 2) * k.r * 0.35;
          const a = Math.max(0.12, 0.6 - 0.025 * age - k.gen * 0.06);
          ctx.strokeStyle = `rgba(${j === 1 ? '79,45,0' : '127,71,0'},${a.toFixed(3)})`;
          ctx.lineWidth = Math.max(0.5, (k.gen === 0 ? 1.4 : 1.1 - k.gen * 0.15)) * s;
          legPath(k, off); ctx.stroke();
        }
      }
      ctx.restore();

      }

      // direct drips: thin threads from the surface straight down to patents and clinical trials
      const drips = rings.filter((k) => k.label === 'Patents' || k.label === 'Clinical trials');
      fctx.save();
      fctx.lineWidth = 0.8 * s; fctx.strokeStyle = 'rgba(90,50,10,0.35)';
      (fluid ? [] : drips).forEach((k, i) => {
        const hx = head(k).x, hy = head(k).y;
        const sx = P.dropX - 120 - i * 70;
        fctx.beginPath();
        fctx.moveTo(X(sx), sy);
        fctx.bezierCurveTo(X(sx - 20), Y(P.surface + 160), X(hx + 30), Y(hy - 160), X(hx), Y(hy - k.r * 0.3));
        fctx.stroke();
      });
      fctx.restore();

      // 3. ring heads (2D fallback only): a vortex ring seen side-on, curled at both ends
      for (const k of fluid ? [] : rings) {
        if (!k.alive) continue;
        const cx = X(k.x), cy = Y(k.y), rr = k.r * s;
        ctx.save();
        ctx.shadowColor = 'rgba(60,30,0,0.45)'; ctx.shadowBlur = 6 * s;
        // translucent cap of the ring
        ctx.fillStyle = 'rgba(150,100,55,0.12)';
        ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.6, 0, Math.PI, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(70,38,0,0.7)'; ctx.lineWidth = Math.max(0.8, (1.8 - k.gen * 0.3) * s);
        ctx.beginPath(); ctx.ellipse(cx, cy, rr, rr * 0.6, 0, Math.PI, Math.PI * 2); ctx.stroke();
        // both ends of the ring roll up into curls with heavy ink at the core
        for (const sgn of [-1, 1]) {
          const ccx = cx + sgn * rr * 0.86, ccy = cy + rr * 0.12;
          const R0 = rr * 0.42;
          ctx.beginPath();
          for (let i = 0; i <= 36; i++) {
            const th = (i / 36) * Math.PI * 2.1;
            const rho = R0 * (1 - th / (Math.PI * 2.4));
            const phi = -Math.PI / 2 + sgn * th;
            const px = ccx + rho * Math.cos(phi), py = ccy + rho * Math.sin(phi);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = 'rgba(55,28,0,0.9)'; ctx.lineWidth = Math.max(1, (2.6 - k.gen * 0.45) * s);
          ctx.stroke();
          ctx.fillStyle = 'rgba(45,22,0,0.95)';
          ctx.beginPath(); ctx.ellipse(ccx + sgn * R0 * 0.1, ccy + R0 * 0.15, Math.max(1.2, R0 * 0.45), Math.max(1, R0 * 0.32), 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // labels follow their rings and fade in once the ring exists
      if (!bg) {
        fctx.save();
        fctx.textBaseline = 'middle';
        const lab = (text: string, x: number, y: number, a: number, cls: 'strong' | 'accent' | 'normal' | 'minor') => {
          const size = cls === 'minor' ? 11 : 13;
          fctx.font = `${cls === 'strong' ? 600 : 500} ${size}px Inter, system-ui, sans-serif`;
          if ('letterSpacing' in fctx) (fctx as unknown as { letterSpacing: string }).letterSpacing = '2px';
          fctx.globalAlpha = a;
          fctx.lineWidth = 4; fctx.strokeStyle = 'rgba(248,244,242,0.9)'; fctx.lineJoin = 'round';
          fctx.strokeText(text.toUpperCase(), x, y);
          fctx.fillStyle = cls === 'accent' ? '#7f4700' : cls === 'minor' ? '#9b8a7c' : cls === 'strong' ? '#2b1d12' : '#5a4636';
          fctx.fillText(text.toUpperCase(), x, y);
        };
        if (impact >= 0) lab('Grants', X(P.dropX) + 16, sy - 14 * s, Math.min(1, (t - impact) / 0.8), 'strong');
        for (const k of rings) {
          if (!k.label) continue;
          const hx = k.label === 'Papers' ? k.trail[k.trail.length - 1].x : head(k).x;
          const hy = k.label === 'Papers' ? k.trail[k.trail.length - 1].y : head(k).y;
          const since = k.label === 'Papers' ? t - k.tEnd : t - k.t0;
          const a = Math.max(0, Math.min(1, since / 1.2));
          const cls = k.minor ? 'minor' : k.label === 'Papers' ? 'strong' : k.label === 'Patents' || k.label === 'Clinical trials' ? 'accent' : 'normal';
          const rr = (k.alive ? k.r : 10) * s;
          if (k.minor) { fctx.textAlign = 'center'; lab(k.label, Math.max(46, Math.min(w - 46, X(hx))), Y(hy) + rr + 16, a, cls); }
          else { fctx.textAlign = 'left'; lab(k.label, X(hx) + rr + 12, Y(hy) + 2, a, cls); }
        }
        fctx.restore();
      }
    };

    // Each moving ring pushes ink and momentum into the fluid; a thin feed from the surface
    // keeps the thread that hangs below the drop.
    const prevPos = new Map<Ring, { x: number; y: number }>();
    const dripStart: Record<string, number> = {};
    const splatsNow = (dt: number) => {
      const { s, ox, oy, w, h } = view;
      const U = (x: number) => (ox + x * s) / w, V = (y: number) => 1 - (oy + y * s) / h;
      const out: InkSplat[] = [];
      const { impact } = sim.drop();
      const t = sim.time();
      if (impact >= 0 && t - impact < 9) {
        const feed = Math.exp(-(t - impact) / 3);
        out.push({ x: U(P.dropX), y: V(P.surface + 4), dx: 0, dy: -0.02 * feed, dye: 1.8 * feed * dt * 60 * 0.05, r: 0.0022 });
      }
      for (const k of sim.rings) {
        if (!k.alive) { prevPos.delete(k); continue; }
        // lay ink continuously along the path travelled since the last fluid step
        const prev = prevPos.get(k) ?? k.born;
        prevPos.set(k, { x: k.x, y: k.y });
        const rr = Math.max(0.002, (k.r * s / h) * 0.18);
        const dist = Math.hypot((k.x - prev.x) * s / h, (k.y - prev.y) * s / h);
        const n = Math.min(12, Math.max(1, Math.ceil(dist / (rr * 0.9))));
        const dye = (k.gen === 0 ? 1.6 : 1.5 - 0.2 * k.gen) * dt * 60 * 0.26;
        for (let i = 1; i <= n; i++) {
          const u = i / n;
          out.push({
            x: U(prev.x + (k.x - prev.x) * u), y: V(prev.y + (k.y - prev.y) * u),
            dx: (k.vx * s / w) * dt * 60 * 0.09 / n, dy: (-k.vy * s / h) * dt * 60 * 0.09 / n,
            dye: dye / n, r: rr,
          });
        }
      }
      // thin drips from the surface straight down to patents and clinical trials
      for (const k of sim.rings) {
        if (k.label !== 'Patents' && k.label !== 'Clinical trials') continue;
        if (dripStart[k.label] === undefined) dripStart[k.label] = t;
        const u = Math.min(1, (t - dripStart[k.label]) / 4.5);
        const sx = P.dropX - (k.label === 'Patents' ? 120 : 190), sy0 = P.surface + 2;
        const hx = k.alive ? k.x : k.trail[k.trail.length - 1].x, hy = k.alive ? k.y : k.trail[k.trail.length - 1].y;
        const e = 1 - (1 - u) * (1 - u); // drips decelerate as they near the ring
        const bx = (1 - e) * (1 - e) * sx + 2 * e * (1 - e) * (sx - 20) + e * e * hx;
        const by = (1 - e) * (1 - e) * sy0 + 2 * e * (1 - e) * (sy0 + 200) + e * e * hy;
        if (u < 1) out.push({ x: U(bx), y: V(by), dx: 0, dy: -0.004, dye: 0.12, r: 0.0012 });
      }
      return out;
    };
    const FLUID_DT = 1 / 60;
    let fluidT = 0;
    const advanceTo = (target: number) => {
      while (sim.time() < target) {
        sim.step(DT);
        if (!labelled && sim.rings.filter((k) => k.gen === 1).length >= 4) labelRings();
        if (labelled && sim.rings.some((k) => k.gen === 2 && !k.label)) labelLeaves();
        if (fluid && fluidReady && sim.time() - fluidT >= FLUID_DT) {
          fluid.step(FLUID_DT * 1.6, splatsNow(FLUID_DT));
          fluidT = sim.time();
        }
      }
      if (fluid && fluidReady) fluid.render();
    };

    resize();
    const freeze = new URLSearchParams(window.location.search).get('inkt'); // ?inkt=<s> for checking frames
    if (!animate || freeze !== null) {
      advanceTo(freeze !== null ? Number(freeze) : P.duration);
      draw();
    } else {
      const start = performance.now();
      const tick = (now: number) => {
        const target = Math.min(P.duration, ((now - start) / 1000) * P.timeScale);
        advanceTo(target);
        draw();
        if (target < P.duration) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }
    const onResize = () => { resize(); draw(); };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [animate, bg, makeSim]);

  return (
    <div className="teaser-art ink-stack" role={bg ? undefined : 'img'} aria-hidden={bg || undefined}
      aria-label={bg ? undefined : 'Animation: a grant falls like a drop of ink into water and spreads into papers, patents, clinical trials, news and policy'}>
      <canvas ref={canvasRef} />
      <canvas ref={fluidRef} />
      <canvas ref={frontRef} />
    </div>
  );
}

function Button({ href, children, variant, icon }: {
  href: string; children: React.ReactNode; variant: 'solid' | 'outline' | 'pill'; icon?: string;
}) {
  if (!href) return null;
  const isAnchor = href.startsWith('#');
  return (
    <a className={`btn btn-${variant}`} href={href} {...(isAnchor ? {} : ext)}>
      {icon && <span className="btn-icon" aria-hidden="true">{icon}</span>}
      {children}
    </a>
  );
}

function SectionHead({ n, title, lede, note }: { n: string; title: string; lede?: string; note?: string }) {
  return (
    <div className="split-head">
      <p className="eyebrow">{n}</p>
      <h2>{title}</h2>
      {lede && <p className="lede">{lede}</p>}
      {note && <p className="note">{note}</p>}
    </div>
  );
}

function CitationBlock() {
  const [copied, setCopied] = React.useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(BIBTEX).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    });
  };
  return (
    <div className="bibtex">
      <button type="button" className="copy-btn" onClick={copy}>{copied ? 'Copied' : 'Copy BibTeX'}</button>
      <pre><code>{BIBTEX}</code></pre>
    </div>
  );
}

export default function App() {
  const [active, setActive] = React.useState('top');

  React.useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <nav className="navbar">
        <div className="nav-left">
          <Wordmark />
          <div className="nav-links">
            {NAV.map((n) => (
              <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>{n.label}</a>
            ))}
          </div>
        </div>
        <div className="nav-right">
          {/* Until PAPER_URL is set, "Paper" jumps to the Citation section. */}
          <Button href={PAPER_URL || '#citation'} variant="pill">Paper</Button>
          <Button href={SYSTEM_URL} variant="pill"><span className="wide-only">Open the system</span><span className="narrow-only">System</span></Button>
        </div>
      </nav>

      <header id="top" className="teaser">
        <div className="teaser-left"><InkTeaser /></div>
        <div className="teaser-right">
          <div className="teaser-copy">
            <h1>Funding the Frontier</h1>
            <p className="tagline">{TAGLINE}</p>
            <p className="venue"><em>{VENUE}</em> {VENUE_STATUS}</p>
            <div className="actions">
              <Button href={SYSTEM_URL} variant="solid" icon="▶">Explore the system</Button>
              {PAPER_URL
                ? <Button href={PAPER_URL} variant="outline">Read the paper</Button>
                : <Button href="#summary" variant="outline">Read more</Button>}
              <Button href={DEMO_URL} variant="outline">Watch the video</Button>
            </div>
          </div>
          <ul className="affiliations" aria-label="Affiliations">
            {AFFILIATIONS.map((a) => {
              const inner = a.logo
                ? <img src={`${process.env.PUBLIC_URL}/${a.logo}`} alt={a.name} style={a.h ? { height: a.h } : undefined} />
                : <span className="logo-placeholder">{a.name}</span>;
              return <li key={a.name}>{a.url ? <a href={a.url} {...ext}>{inner}</a> : inner}</li>;
            })}
          </ul>
        </div>
      </header>

      <main>
        <section id="summary" className="section">
          <div className="split">
            <SectionHead n="01" title="Paper Summary" />
            <div className="split-body">
              <p>
                Understanding the impact of science and science funding is critical to ensuring that science
                investments and policies align with societal needs. Existing research links science funding to
                scientific publications but largely omits downstream uses of science and the myriad ways
                scientific investments impact society. As funders allocate scarce resources across a complex
                research landscape, transparent tools are needed for comprehensive assessment and visualization of
                funding impact.
              </p>
              <p>
                We present <em>Funding the Frontier</em> (FtF), a visual analysis system for researchers, funders,
                policymakers, university leaders, and the public to analyze multidimensional impacts of funding and
                make informed investment decisions. FtF links research grants to downstream impacts: publications,
                patents, policy documents, clinical trials, and newsfeeds. It incorporates and illustrates diverse
                impact metrics and predictive models characterizing historical patterns and forward-looking
                signals. Feedback suggests FtF meets its target users&rsquo; primary analysis needs and has the
                potential to support future work in the science of science. The system is publicly accessible
                at <a href={SYSTEM_URL} {...ext}>fundingthefrontier.com</a>.
              </p>
              <div className="audience">
                <h3>Who it is for</h3>
                <p>
                  Many stakeholders are interested in understanding the impact of science funding, including
                  funding agencies, national policymakers, university leaders, and scientists, all aiming to shape
                  impactful research.
                </p>
                <ul className="audience-grid">
                  {STAKEHOLDERS.map((a) => (
                    <li key={a.label}>
                      <div className="audience-icon">
                        <img src={`${process.env.PUBLIC_URL}/${a.icon}`} alt="" loading="lazy" />
                      </div>
                      <span>{a.label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="video" className="section band-section">
          <div className="band-inner">
            <p className="eyebrow">02</p>
            <h2>Video Walkthrough</h2>
            <div className="video-frame">
              <div className="video-ratio">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?rel=0`}
                  title="Funding the Frontier video walkthrough"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        <section id="data" className="section">
          <div className="split">
            <SectionHead n="03" title="Data & Code"
              note="Built on Dimensions, Overton, Altmetric and SciSciNet." />
            <div className="split-body">
              <p>
                FtF is built on a global data collection that connects research grants to the many places where
              funded science surfaces. In total, it covers 4.6 million grants, 51 million papers, 94 million
              patents, 685,000 clinical trials, 10 million policy documents, and 6 million news articles.
              </p>
              <p>
                <strong>Dimensions</strong> provides global grants, publications, patents, clinical trials, and the
                citation links between them, along with information about principal investigators.{' '}
                <strong>Overton</strong> provides global policy documents and the papers they cite.{' '}
                <strong>Altmetric</strong> captures public engagement with science through news coverage.{' '}
                <strong>SciSciNet</strong>, an open data lake for the science of science, adds paper- and
                researcher-level metrics.
              </p>
              <p>
                SciSciNet raw data is publicly available at{' '}
                <a href="https://doi.org/10.6084/m9.figshare.c.6076908" {...ext}>doi.org/10.6084/m9.figshare.c.6076908</a>.
                Researchers interested in the raw Dimensions and Altmetric data should contact Digital Science; free
                access to Dimensions for non-commercial scientometric research can be requested at{' '}
                <a href="https://www.dimensions.ai/scientometric-research/" {...ext}>dimensions.ai/scientometric-research</a>.
                Overton data is available from Open Policy Ltd. The de-identified data and code needed to reproduce
                the main plots are freely available for download.
              </p>
              <div className="actions">
                {/* Placeholder until REPO_URL is set: stays on this section. */}
                <Button href={REPO_URL || '#data'} variant="outline" icon="⤓">Download code &amp; data</Button>
              </div>
            </div>
          </div>
        </section>

        <section id="citation" className="section cream">
          <div className="split">
            <SectionHead n="04" title="Citation" />
            <div className="split-body">
              <p>
                {AUTHORS.join(', ')}. {PAPER_TITLE} with <em>Funding the Frontier</em>.{' '}
                <em>{VENUE}</em> {VENUE_STATUS}.
              </p>
              <CitationBlock />
            </div>
          </div>
        </section>

        <section id="media" className="section band-section media-section">
          <div className="band-inner">
            <p className="eyebrow">05</p>
            <h2>Media Coverage</h2>
            {MEDIA.length === 0 ? (
              <p className="muted">Coming soon.</p>
            ) : (
              <ul className="media-grid">
                {MEDIA.map((m) => (
                  <li key={m.url}>
                    <a href={m.url} className="media-card" {...ext}>
                      <div className={`media-thumb${m.fit === 'contain' ? ' contain' : ''}`}>
                        {m.image && <img src={`${process.env.PUBLIC_URL}/${m.image}`} alt={m.outlet} loading="lazy" />}
                      </div>
                      <div className="media-text">
                        <p className="media-meta"><span className="media-kind">{m.kind}</span> / {m.date}</p>
                        <p className="media-title">{m.title}</p>
                        {m.blurb && <p className="media-blurb">{m.blurb}</p>}
                      </div>
                      <span className="media-more">Read more →</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section id="talks" className="section">
          <div className="band-inner">
            <p className="eyebrow">06</p>
            <h2>Invited Presentations</h2>
            <ul className="talks">
              {TALKS.map((t) => (
                <li key={t.venue}>
                  <div className="talk-logo">
                    {t.logo && (
                      <img src={`${process.env.PUBLIC_URL}/${t.logo}`} alt="" style={t.logoH ? { height: t.logoH } : undefined} />
                    )}
                  </div>
                  <span className="talk-date">{t.date}</span>
                  <span className="talk-venue">{t.url ? <a href={t.url} {...ext}>{t.venue}</a> : t.venue}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <section className="closing" aria-label="Access the system">
        <div className="closing-art"><InkTeaser bg /></div>
        <div className="closing-inner">
          <h2>Every grant leaves a trail.<br />Follow it to real-world impact.</h2>
          <Button href={SYSTEM_URL} variant="solid" icon="▶">Access the system</Button>
        </div>
      </section>

      <section className="logo-strip" aria-label="Affiliations">
        <ul>
          {AFFILIATIONS.map((a) => {
            const c = AFFILIATION_COLOR[a.name];
            if (!c) return null;
            return (
              <li key={a.name}>
                <a href={a.url} {...ext}>
                  <img src={`${process.env.PUBLIC_URL}/${c.logo}`} alt={a.name} style={{ height: c.h }} />
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <a href="https://www.nsf.gov/awardsearch/showAward?AWD_ID=2404035" className="nsf-logo" target="_blank" rel="noopener noreferrer">
            <img src={`${process.env.PUBLIC_URL}/logos/nsf.png`} alt="National Science Foundation" />
          </a>
          <p>
            This material is based upon work supported by the National Science Foundation under Grant
            No. 2404035. Any opinions, findings, and conclusions or recommendations expressed in this material are
            those of the author(s) and do not necessarily reflect the views of the National Science Foundation.
          </p>
        </div>
      </footer>
      <div className="footer-bar">
        <div className="footer-bar-inner">
          <Wordmark />
          <a href={SYSTEM_URL} className="footer-link" {...ext}>Open the system ↗</a>
          <span className="footer-copy">© 2024–{new Date().getFullYear()} Funding the Frontier.</span>
        </div>
      </div>
    </>
  );
}
