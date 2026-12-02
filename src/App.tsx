import React from 'react';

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

/* Cover illustration: the "ripple" metaphor. A grant is a drop of ink falling
   into water: it sends ripples across the surface, blooms into papers, and its
   tendrils keep sinking and spreading into patents, policy, news and clinical
   trials. Some ink also falls straight from the grant to patents and trials.
   Drawn as a brown ink-in-water study in the system palette. */
type InkPt = { x: number; y: number };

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

type Strand = { d: string; w: number; o: number; delay: number; c: string };
const INK_COLORS = ['#4f2d00', '#6b3c00', '#7f4700', '#8f5a2a', '#a5713f'];

// A bundle of wavy strands from a to b; `bow` bends the bundle sideways.
function inkBundle(rand: () => number, a: InkPt, b: InkPt, n: number, bow: number, spread: number, wMax: number, delay: number): Strand[] {
  const out: Strand[] = [];
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len, ny = dx / len;
  for (let i = 0; i < n; i++) {
    const j = (rand() - 0.5) * spread;
    const k = (rand() - 0.5) * spread * 1.8;
    const b1 = bow * (0.5 + rand());
    const b2 = bow * (0.2 + rand() * 0.9);
    const c1 = { x: a.x + dx * 0.3 + nx * (b1 + j), y: a.y + dy * 0.3 + ny * (b1 + j) };
    const c2 = { x: a.x + dx * 0.72 + nx * (b2 + k), y: a.y + dy * 0.72 + ny * (b2 + k) };
    const e = { x: b.x + (rand() - 0.5) * spread * 0.5, y: b.y + (rand() - 0.5) * spread * 0.3 };
    out.push({
      d: `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${c1.x.toFixed(1)} ${c1.y.toFixed(1)}, ${c2.x.toFixed(1)} ${c2.y.toFixed(1)}, ${e.x.toFixed(1)} ${e.y.toFixed(1)}`,
      w: 0.3 + Math.pow(rand(), 2.2) * wMax,
      o: 0.18 + rand() * 0.55,
      delay: delay + rand() * 0.6,
      c: INK_COLORS[Math.floor(rand() * INK_COLORS.length)],
    });
  }
  return out;
}

// An ink "vortex ring": a cluster of small hanging arches with heavy ink at their tips.
function inkCap(rand: () => number, c: InkPt, size: number, arches: number) {
  const paths: { d: string; w: number; o: number; fill: boolean }[] = [];
  const tips: { x: number; y: number; rx: number; ry: number }[] = [];
  for (let i = 0; i < arches; i++) {
    const cx = c.x + (rand() - 0.5) * size * 1.6;
    const cy = c.y + (rand() - 0.5) * size * 0.7;
    const s = size * (0.35 + rand() * 0.55);
    const h = s * (0.5 + rand() * 0.5);
    const lx = cx - s, rx2 = cx + s;
    const ly = cy + h * (0.6 + rand() * 0.6), ry2 = cy + h * (0.6 + rand() * 0.6);
    paths.push({
      d: `M ${lx.toFixed(1)} ${ly.toFixed(1)} C ${(lx + s * 0.1).toFixed(1)} ${(cy - h).toFixed(1)}, ${(rx2 - s * 0.1).toFixed(1)} ${(cy - h).toFixed(1)}, ${rx2.toFixed(1)} ${ry2.toFixed(1)}`,
      w: 0.8 + rand() * 2.4,
      o: 0.3 + rand() * 0.5,
      fill: rand() < 0.5,
    });
    const tip = (x: number, y: number) => tips.push({ x, y, rx: 2 + rand() * s * 0.14, ry: 1.4 + rand() * 2.2 });
    tip(lx, ly);
    tip(rx2, ry2);
  }
  return { paths, tips };
}

function InkTeaser({ bg = false }: { bg?: boolean }) {
  const p = bg ? 'bgink-' : 'ink-';
  const animate = typeof window === 'undefined' || !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const svgRef = React.useRef<SVGSVGElement>(null);
  // Chrome can keep a blank paint of the displacement filter from the first frames
  // (while the fall-in animation runs); nudging the filter region forces a repaint.
  const repaintInk = React.useCallback(() => {
    const f = svgRef.current?.querySelector<SVGFilterElement>(`#${p}wisp`);
    if (!f) return;
    f.setAttribute('x', '-101');
    requestAnimationFrame(() => f.setAttribute('x', '-100'));
  }, [p]);
  React.useEffect(() => {
    const t = window.setTimeout(repaintInk, 120);
    return () => window.clearTimeout(t);
  }, [repaintInk]);

  const D = { x: 430, y: 120 }; // where the grant drops into the water
  const N = {
    papers: { x: 440, y: 355 },
    patents: { x: 200, y: 520 },
    policy: { x: 745, y: 470 },
    news: { x: 625, y: 705 },
    trials: { x: 340, y: 770 },
    products: { x: 105, y: 660 },
    drugs: { x: 215, y: 860 },
  };

  const art = React.useMemo(() => {
    const rand = inkRng(20261201);
    const strands: Strand[] = [
      // the falling drop: grant -> papers
      ...inkBundle(rand, D, N.papers, 21, 14, 40, 3.2, 0),
      // papers bloom outward into broader impact
      ...inkBundle(rand, N.papers, N.patents, 19, 60, 70, 2.4, 0.9),
      ...inkBundle(rand, N.papers, N.policy, 19, -55, 70, 2.4, 1.0),
      ...inkBundle(rand, N.papers, N.news, 19, -40, 64, 2.2, 1.1),
      ...inkBundle(rand, N.papers, N.trials, 19, 35, 64, 2.2, 1.2),
      // some ink falls straight from the grant to patents and clinical trials
      ...inkBundle(rand, D, N.patents, 6, 130, 22, 1.2, 0.4),
      ...inkBundle(rand, D, N.trials, 6, 210, 22, 1.1, 0.5),
      // the trail keeps sinking: patents -> products, trials -> drugs
      ...inkBundle(rand, N.patents, N.products, 11, 18, 18, 1.2, 2.0),
      ...inkBundle(rand, N.trials, N.drugs, 11, 20, 18, 1.2, 2.1),
      // loose wisps that drift off on their own
      ...inkBundle(rand, N.policy, { x: 870, y: 640 }, 5, -30, 20, 0.9, 2.0),
      ...inkBundle(rand, N.news, { x: 760, y: 860 }, 5, -24, 20, 0.9, 2.1),
      ...inkBundle(rand, N.papers, { x: 600, y: 230 }, 4, 30, 16, 0.8, 1.4),
      ...inkBundle(rand, D, { x: 150, y: 250 }, 4, 40, 14, 0.8, 0.3),
    ];
    const caps = [
      { at: N.papers, size: 64, n: 16, delay: 0.8 },
      { at: N.patents, size: 36, n: 10, delay: 1.7 },
      { at: N.policy, size: 38, n: 10, delay: 1.8 },
      { at: N.news, size: 36, n: 10, delay: 1.9 },
      { at: N.trials, size: 36, n: 10, delay: 2.0 },
      { at: N.products, size: 20, n: 5, delay: 2.6 },
      { at: N.drugs, size: 20, n: 5, delay: 2.7 },
    ].map((c) => ({ ...c, ...inkCap(rand, c.at, c.size, c.n) }));
    return { strands, caps };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const labels: { at: InkPt; text: string; kind?: 'strong' | 'accent'; dx?: number; dy?: number }[] = [
    { at: D, text: 'Grants', kind: 'strong', dx: 26, dy: -18 },
    { at: N.papers, text: 'Papers', kind: 'strong', dx: 92, dy: 6 },
    { at: N.patents, text: 'Patents', kind: 'accent', dx: 62, dy: 6 },
    { at: N.policy, text: 'Policy', dx: 66, dy: 6 },
    { at: N.news, text: 'News', dx: 62, dy: 6 },
    { at: N.trials, text: 'Clinical trials', kind: 'accent', dx: 62, dy: 6 },
  ];
  const minor: { at: InkPt; text: string }[] = [
    { at: N.products, text: 'Products' },
    { at: N.drugs, text: 'Drugs' },
  ];

  return (
    <svg ref={svgRef} className="teaser-art ink-art" viewBox="0 0 960 900" preserveAspectRatio={bg ? 'xMidYMid slice' : 'xMidYMid meet'}
      role={bg ? undefined : 'img'} aria-hidden={bg || undefined}
      aria-label={bg ? undefined : 'Illustration: a grant falls like a drop of ink into water, rippling outward and spreading into papers, patents, policy, news and clinical trials'}>
      <defs>
        <linearGradient id={`${p}water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#efe3d8" />
          <stop offset="0.45" stopColor="#f5eee8" />
          <stop offset="1" stopColor="#e7dacd" />
        </linearGradient>
        <radialGradient id={`${p}pool`} cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#7f4700" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#b08968" stopOpacity="0.35" />
          <stop offset="1" stopColor="#c6a991" stopOpacity="0" />
        </radialGradient>
        {/* horizontal light bands, like light through rippling water */}
        <filter id={`${p}caustics`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.0022 0.05" numOctaves="2" seed="7" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 -0.18" />
        </filter>
        <filter id={`${p}grain`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0.08 0" />
        </filter>
        {/* turns clean curves into wispy, ink-in-water filaments */}
        <filter id={`${p}wisp`} filterUnits="userSpaceOnUse" x="-100" y="-100" width="1160" height="1100">
          {/* note: animating baseFrequency here blanks the filter in Chrome, so it stays static */}
          <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="2" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="30" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feGaussianBlur in="d" stdDeviation="0.55" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="d" /></feMerge>
        </filter>
        <filter id={`${p}soft`} filterUnits="userSpaceOnUse" x="-100" y="-100" width="1160" height="1100">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>

      <rect x="-400" y="-400" width="1760" height="1700" fill={`url(#${p}water)`} />
      <rect x="-400" y="-400" width="1760" height="1700" filter={`url(#${p}caustics)`} opacity="0.55" />

      {/* ink pooled on the surface where the drop landed */}
      <ellipse cx={D.x} cy={D.y - 70} rx="420" ry="105" fill={`url(#${p}pool)`} filter={`url(#${p}soft)`} />
      <rect x="-400" y="-400" width="1760" height={D.y + 400 - 6} fill="#efe3d8" opacity="0.25" />

      {/* ripples spreading across the surface */}
      <g className="ink-ripples">
        {[0, 1, 2, 3].map((i) => (
          <ellipse key={i} cx={D.x} cy={D.y} rx="150" ry="20" style={{ animationDelay: `${i * 1.6}s` }} />
        ))}
      </g>

      {/* translucent dye trailing behind the filaments */}
      <g filter={`url(#${p}soft)`} opacity="0.5">
        {art.strands.filter((_, i) => i % 5 === 0).map((s, i) => (
          <path key={i} d={s.d} stroke="#b08968" strokeOpacity="0.22" strokeWidth={10 + (i % 4) * 5} />
        ))}
      </g>

      {/* soft cloud under the ink, like dye diffusing */}
      <g filter={`url(#${p}soft)`} opacity="0.55">
        {art.caps.map((c, i) => <ellipse key={i} cx={c.at.x} cy={c.at.y + c.size * 0.15} rx={c.size * 1.25} ry={c.size * 0.75} fill="#c6a991" />)}
      </g>

      {/* animations live on this wrapper: Chrome does not repaint a filtered group when its children animate */}
      <g className={animate ? 'ink-fall' : undefined} onAnimationEnd={repaintInk}>
      <g filter={`url(#${p}wisp)`}>
        {art.strands.map((s, i) => (
          <path key={i} d={s.d} pathLength={1} stroke={s.c} strokeWidth={s.w} strokeOpacity={s.o}
            />
        ))}
        {art.caps.map((c, i) => (
          <g key={i}>
            {c.paths.map((a, j) => (
              <path key={j} d={a.d} stroke="#6b3c00" strokeWidth={a.w} strokeOpacity={a.o}
                style={a.fill ? { fill: '#a5713f', fillOpacity: 0.1 } : undefined} />
            ))}
            {c.tips.map((t, j) => <ellipse key={j} cx={t.x} cy={t.y} rx={t.rx} ry={t.ry} fill="#4f2d00" opacity="0.8" />)}
          </g>
        ))}
      </g>
      </g>

      {/* the drop itself */}
      <circle cx={D.x} cy={D.y} r="9" fill="#5a3300" />
      <circle cx={D.x} cy={D.y} r="16" fill="none" stroke="#fff" strokeOpacity="0.8" strokeWidth="2" />

      <rect x="-400" y="-400" width="1760" height="1700" filter={`url(#${p}grain)`} />

      {!bg && labels.map((l) => (
        <text key={l.text} x={l.at.x + (l.dx ?? 40)} y={l.at.y + (l.dy ?? 5)}
          className={`node-label ink-label${l.kind ? ` ${l.kind}` : ''}`}>{l.text}</text>
      ))}
      {!bg && minor.map((m) => (
        <text key={m.text} x={m.at.x} y={m.at.y + 40} textAnchor="middle" className="minor-label ink-label">{m.text}</text>
      ))}
    </svg>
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
