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
// Total width of the four logos at their nominal heights (px); used to shrink the row to fit.
const LOGO_ROW_WIDTH = 454;
const AFFILIATIONS: { name: string; logo?: string; url?: string; h?: number }[] = [
  { name: 'Northwestern University', logo: 'logos/northwestern.png', h: 25, url: 'https://www.northwestern.edu' },
  { name: 'Florida State University', logo: 'logos/fsu.png', h: 20, url: 'https://www.fsu.edu' },
  { name: 'Cornell University', logo: 'logos/cornell.png', h: 34, url: 'https://www.cornell.edu' },
  { name: 'Tongji University', logo: 'logos/tongji.png', h: 30, url: 'https://www.tongji.edu.cn' },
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

/* Cover: a drop of ink sinking in still water, computed by scripts/ink_sim.py (3D incompressible
   flow + dense ink particles; the drop breaks up into ever smaller vortex rings).
   - static version: cover/ink-cover-static.jpg (the final state)
   - animated version: cover/ink-cover.mp4, the same run with an iPhone-style slow-motion ramp
     (normal speed at first, easing to 1/6 speed; scripts/make_cover_video.py); it plays once and
     ends on exactly the static picture. */
// Three colour schemes of the same simulation run. Files: cover/ink-cover-<scheme>.{jpg,mp4}
// plus cover/ink-cover-<scheme>-poster.jpg (first frame of the video).
const COVER_SCHEMES = [
  { id: 'multi', label: 'Four inks', swatch: 'conic-gradient(#c58a1f 0 25%, #b2402f 0 50%, #2c4a7e 0 75%, #2f8a7d 0)' },
  { id: 'tan', label: 'Tan', swatch: '#b08968' },
  { id: 'navy', label: 'Navy', swatch: '#2c4a7e' },
] as const;
type CoverScheme = (typeof COVER_SCHEMES)[number]['id'];
const coverFile = (scheme: CoverScheme, ext: 'jpg' | 'mp4' | 'poster') =>
  `${process.env.PUBLIC_URL}/cover/ink-cover-${scheme}${ext === 'poster' ? '-poster.jpg' : '.' + ext}`;
const COVER_ALT = 'a drop of ink sinking in water and branching into patents, clinical trials, policy and news';

function CoverImage({ position = '50% 0%', scheme = 'multi' }: { position?: string; scheme?: CoverScheme }) {
  return (
    <img className="teaser-art cover-image" src={coverFile(scheme, 'jpg')}
      alt={`Illustration: ${COVER_ALT}`} style={{ objectPosition: position }} />
  );
}

/* The animated cover with a small colour switch in its lower-left corner. Picking a colour
   plays the drop again from the start in that colour. */
function CoverVideo({ position = '50% 0%' }: { position?: string }) {
  const reduce = typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [scheme, setScheme] = React.useState<CoverScheme>('multi');
  const [run, setRun] = React.useState(0); // bumps on every click, so the same colour also replays
  const [open, setOpen] = React.useState(false);
  const choose = (next: CoverScheme) => { setScheme(next); setRun((n) => n + 1); setOpen(false); };
  const current = COVER_SCHEMES.find((c) => c.id === scheme)!;

  return (
    <>
      {reduce ? (
        <CoverImage position={position} scheme={scheme} />
      ) : (
        <video key={`${scheme}-${run}`} className="teaser-art cover-image" src={coverFile(scheme, 'mp4')}
          poster={coverFile(scheme, 'poster')} autoPlay muted playsInline preload="auto"
          aria-label={`Animation: ${COVER_ALT}`} style={{ objectPosition: position }} />
      )}
      <div className={`cover-switch${open ? ' open' : ''}`}>
        <button type="button" className="cover-switch-toggle" aria-expanded={open} aria-label={`Ink colour: ${current.label}`}
          title="Ink colour" onClick={() => setOpen((o) => !o)}>
          <span className="swatch" style={{ background: current.swatch }} />
        </button>
        {/* colour choices and the artwork credit slide out to the right when the dot is clicked */}
        <div className="cover-switch-panel" aria-hidden={!open}>
          <div className="cover-switch-menu" role="radiogroup" aria-label="Ink colour">
            {COVER_SCHEMES.map((c) => (
              <button key={c.id} type="button" role="radio" aria-checked={scheme === c.id} tabIndex={open ? 0 : -1}
                className={scheme === c.id ? 'active' : ''} onClick={() => choose(c.id)}>
                <span className="swatch" style={{ background: c.swatch }} />
                {c.label}
              </button>
            ))}
          </div>
          <span className="cover-credit">
            Artwork by <a href="https://hannarenedo.com/" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>Hanna Renedo</a> and{' '}
            <a href="https://filipinascimento.github.io/" target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>Filipi Nascimento Silva</a>
          </span>
        </div>
      </div>
    </>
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

  // The first screen behaves like a slide: one scroll down (wheel, trackpad, swipe or key) goes
  // straight to the Paper Summary, and scrolling up from just below it comes back to the top,
  // so the page never rests half-way between the two.
  React.useEffect(() => {
    const nav = () => (document.querySelector('.navbar') as HTMLElement | null)?.offsetHeight ?? 0;
    const target = () => {
      const el = document.getElementById('summary');
      return el ? el.getBoundingClientRect().top + window.scrollY - nav() : window.innerHeight;
    };
    let busy = false;
    const go = (y: number) => {
      busy = true;
      window.scrollTo({ top: y, behavior: 'smooth' });
      window.setTimeout(() => { busy = false; }, 900);
    };
    // returns true when it handled the gesture
    const step = (down: boolean) => {
      const y = window.scrollY, t = target();
      if (down && y < t - 2) { go(t); return true; }
      if (!down && y > 2 && y <= t + 2) { go(0); return true; }
      return false;
    };
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 2 || e.ctrlKey) return;
      if (busy) { if (window.scrollY < target() + 2) e.preventDefault(); return; }
      if (step(e.deltaY > 0)) e.preventDefault();
    };
    let touchY: number | null = null;
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0]?.clientY ?? null; };
    const onTouchMove = (e: TouchEvent) => {
      if (touchY === null) return;
      const dy = touchY - (e.touches[0]?.clientY ?? touchY);
      if (Math.abs(dy) < 12) return;
      if (busy) { e.preventDefault(); return; }
      if (step(dy > 0)) { e.preventDefault(); touchY = null; }
    };
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const down = ['ArrowDown', 'PageDown', ' '].includes(e.key) && !e.shiftKey;
      const up = ['ArrowUp', 'PageUp'].includes(e.key) || (e.key === ' ' && e.shiftKey);
      if (!down && !up) return;
      if (busy || step(down)) e.preventDefault();
    };
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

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
        <div className="teaser-left"><CoverVideo /></div>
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
                ? <img src={`${process.env.PUBLIC_URL}/${a.logo}`} alt={a.name} style={a.h ? ({ '--h': `${a.h}px`, '--hn': a.h / LOGO_ROW_WIDTH } as React.CSSProperties) : undefined} />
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
                  src={`https://www.youtube.com/embed/${DEMO_VIDEO_ID}?rel=0&playsinline=1`}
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
        <div className="closing-art"><img className="teaser-art cover-image" src={`${process.env.PUBLIC_URL}/cover/ink-closing.jpg`} alt="" style={{ objectPosition: '50% 45%' }} /></div>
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
          <span className="footer-copy">© 2024–{new Date().getFullYear()} Funding the Frontier.</span>
        </div>
      </div>
    </>
  );
}
