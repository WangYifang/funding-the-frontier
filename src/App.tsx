import React from 'react';

/* ------------------------------------------------------------------ */
/* Content. Edit these constants to update the page.                   */
/* An empty URL hides or swaps the matching button.                    */
/* ------------------------------------------------------------------ */

const PAPER_TITLE = 'Visualising the impacts of science and science funding';
const TAGLINE = 'Visualising the impacts of science and science funding.';
const VENUE = 'Nature Human Behaviour';
const VENUE_STATUS = '(Forthcoming)';

const PAPER_URL = ''; // link to the published paper or preprint
const SYSTEM_URL = 'https://fundingthefrontier.com';
const DEMO_URL = ''; // demo video, if any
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
const AFFILIATIONS: { name: string; logo?: string; url?: string }[] = [
  { name: 'Northwestern University', url: 'https://www.northwestern.edu' },
  { name: 'Florida State University', url: 'https://www.fsu.edu' },
  { name: 'Tongji University', url: 'https://www.tongji.edu.cn' },
  { name: 'Cornell University', url: 'https://www.cornell.edu' },
];

const STATS: { value: string; label: string }[] = [
  { value: '4.6M', label: 'Grants' },
  { value: '51M', label: 'Papers' },
  { value: '94M', label: 'Patents' },
  { value: '685K', label: 'Clinical trials' },
  { value: '10M', label: 'Policy documents' },
  { value: '6M', label: 'News articles' },
];

type MediaItem = { outlet: string; title: string; url: string; date?: string };
const MEDIA: MediaItem[] = [
  // { outlet: 'Outlet name', title: 'Article title', url: 'https://…', date: '2027' },
];

/* ------------------------------------------------------------------ */

const NAV = [
  { id: 'top', label: 'Home' },
  { id: 'summary', label: 'Summary' },
  { id: 'data', label: 'Data & Code' },
  { id: 'media', label: 'Media' },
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

/* Teaser illustration: grants -> papers -> broader impact,
   with grants also leading directly to some patents and clinical trials. */
function Teaser() {
  const G = { x: 95, y: 450 };   // grants
  const P = { x: 290, y: 450 };  // papers
  const C = { x: 625, y: 450, r: 255 }; // ring of downstream impacts
  const at = (deg: number) => ({
    x: Math.round(C.x + C.r * Math.cos((deg * Math.PI) / 180)),
    y: Math.round(C.y + C.r * Math.sin((deg * Math.PI) / 180)),
  });
  const impacts = [
    { ...at(-90), label: 'Patents', tag: 'Market' },
    { ...at(-30), label: 'Policy', tag: 'Government' },
    { ...at(30), label: 'News', tag: 'Public awareness' },
    { ...at(90), label: 'Clinical trials', tag: 'Healthcare' },
  ];
  const NR = 34; // node radius
  // End a curve just outside a node, coming in from (fx, fy).
  const stop = (n: { x: number; y: number }, fx: number, fy: number, gap = NR + 10) => {
    const dx = fx - n.x, dy = fy - n.y, d = Math.hypot(dx, dy);
    return { x: Math.round(n.x + (dx / d) * gap), y: Math.round(n.y + (dy / d) * gap) };
  };
  const solid = impacts.map((n) => {
    const c1 = { x: P.x + 150, y: P.y };
    const c2 = { x: n.x - (n.x - P.x) * 0.35, y: n.y + (P.y - n.y) * 0.12 };
    const e = stop(n, c2.x, c2.y);
    return `M ${P.x + NR + 6} ${P.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${e.x} ${e.y}`;
  });
  const direct = [impacts[0], impacts[3]].map((n) => {
    const sy = n.y < G.y ? -1 : 1;
    const s0 = { x: G.x + 30, y: G.y + sy * 52 };
    const c1 = { x: 260, y: G.y + sy * 150 };
    const c2 = { x: n.x - 160, y: n.y };
    const e = stop(n, c2.x, c2.y);
    return `M ${s0.x} ${s0.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${e.x} ${e.y}`;
  });
  const pill = (x: number, y: number, text: string) => {
    const w = text.length * 9.6 + 30;
    return (
      <g className="pill">
        <rect x={x - w / 2} y={y - 17} width={w} height={34} rx={17} />
        <text x={x} y={y + 6} textAnchor="middle">{text}</text>
      </g>
    );
  };
  const node = (n: { x: number; y: number }, key: string, core = false) => (
    <g key={key}>
      <circle cx={n.x} cy={n.y} r={NR + 8} className="node-halo" filter="url(#glow)" />
      <circle cx={n.x} cy={n.y} r={NR} className="node-fill" />
      {core && <circle cx={n.x} cy={n.y} r={12} className="node-core" />}
    </g>
  );
  return (
    <svg className="teaser-art" viewBox="0 0 960 900" preserveAspectRatio="xMidYMid meet" role="img"
      aria-label="Illustration: grants fund papers, which lead to patents, policy, news and clinical trials; grants also lead directly to some patents and clinical trials">
      <defs>
        <radialGradient id="blobA" cx="15%" cy="20%" r="75%">
          <stop offset="0" stopColor="#c6a991" />
          <stop offset="1" stopColor="#c6a991" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="blobB" cx="80%" cy="85%" r="60%">
          <stop offset="0" stopColor="#e1d2c6" />
          <stop offset="1" stopColor="#e1d2c6" stopOpacity="0" />
        </radialGradient>
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0.09 0" />
        </filter>
        <marker id="headSolid" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="4.2" markerHeight="4.2" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#b08968" />
        </marker>
        <marker id="headDash" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0 L10 5 L0 10 z" fill="#7f4700" />
        </marker>
      </defs>
      <rect x="-400" y="-400" width="1760" height="1700" fill="#efe5dc" />
      <rect x="-400" y="-400" width="1760" height="1700" fill="url(#blobA)" />
      <rect x="-400" y="-400" width="1760" height="1700" fill="url(#blobB)" />
      <rect x="-400" y="-400" width="1760" height="1700" filter="url(#grain)" />

      {/* ring connecting the downstream impacts */}
      <circle cx={C.x} cy={C.y} r={C.r} className="ring" />

      {/* grants -> papers */}
      <path d={`M ${G.x + NR + 12} ${G.y} L ${P.x - NR - 18} ${P.y}`} className="edge-halo" filter="url(#glow)" />
      <path d={`M ${G.x + NR + 12} ${G.y} L ${P.x - NR - 18} ${P.y}`} className="edge-main" markerEnd="url(#headSolid)" />

      {/* papers -> broader impact */}
      {solid.map((d, i) => <path key={`h${i}`} d={d} className="edge-halo" filter="url(#glow)" />)}
      {solid.map((d, i) => <path key={`s${i}`} d={d} className="edge-main" markerEnd="url(#headSolid)" />)}

      {/* grants -> patents / clinical trials directly */}
      {direct.map((d, i) => <path key={`d${i}`} d={d} className="edge-direct" markerEnd="url(#headDash)" />)}

      {node(G, 'g', true)}
      {node(P, 'p', true)}
      {impacts.map((n) => node(n, n.label))}

      <text x={G.x} y={G.y + NR + 34} textAnchor="middle" className="node-label strong">Grants</text>
      <text x={P.x} y={P.y + NR + 34} textAnchor="middle" className="node-label strong">Papers</text>
      {impacts.map((n) => (
        <g key={`l${n.label}`}>
          <text x={n.x} y={n.y + NR + 30} textAnchor="middle" className="node-label">{n.label}</text>
          {pill(n.x + (n.x > C.x ? 20 : 0), n.y - NR - 26, n.tag)}
        </g>
      ))}

      <text x={G.x} y={845} textAnchor="middle" className="stage">Funding</text>
      <text x={P.x} y={845} textAnchor="middle" className="stage">Science</text>
      <text x={C.x} y={845} textAnchor="middle" className="stage">Broader impact</text>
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
        {PAPER_URL
          ? <Button href={PAPER_URL} variant="pill">Read the paper</Button>
          : <Button href={SYSTEM_URL} variant="pill">Open the system</Button>}
      </nav>

      <header id="top" className="teaser">
        <div className="teaser-left"><Teaser /></div>
        <div className="teaser-right">
          <div className="teaser-copy">
            <h1>Funding the Frontier</h1>
            <p className="tagline">{TAGLINE}</p>
            <p className="venue"><em>{VENUE}</em> {VENUE_STATUS}</p>
            <p className="authors">{AUTHORS.join(', ')}</p>
            <div className="actions">
              <Button href={SYSTEM_URL} variant="solid" icon="▶">Explore the system</Button>
              {PAPER_URL
                ? <Button href={PAPER_URL} variant="outline">Read the paper</Button>
                : <Button href="#summary" variant="outline">Read more</Button>}
              <Button href={DEMO_URL} variant="outline">Demo video</Button>
            </div>
          </div>
          <ul className="affiliations" aria-label="Affiliations">
            {AFFILIATIONS.map((a) => {
              const inner = a.logo
                ? <img src={`${process.env.PUBLIC_URL}/${a.logo}`} alt={a.name} />
                : <span className="logo-placeholder">{a.name}</span>;
              return <li key={a.name}>{a.url ? <a href={a.url} {...ext}>{inner}</a> : inner}</li>;
            })}
          </ul>
        </div>
      </header>

      <main>
        <section id="summary" className="section">
          <div className="section-inner">
            <p className="eyebrow">01</p>
            <h2>Paper Summary</h2>
            <p className="lede">{PAPER_TITLE}</p>
            <p>
              Science is widely seen as a public good, and public funding is one of its main engines. Yet most
              evaluations of science funding stop at the papers that grants produce. They rarely follow the
              research further, into the inventions, clinical studies, government policies, and news stories
              that it goes on to shape. As funders allocate scarce resources across a complex research
              landscape, they need transparent tools to see these broader impacts.
            </p>
            <p>
              This paper presents <strong>Funding the Frontier (FtF)</strong>, a publicly accessible visual
              analysis system that brings together the science of science and visual analytics. FtF links
              research grants to their downstream outcomes, including scientific publications, patents, policy
              documents, clinical trials, and newsfeeds, and describes them with impact measures that
              decision-makers without technical backgrounds can read at a glance.
            </p>
            <p>
              Beyond describing historical patterns, FtF includes a predictive module that highlights grant
              topics and investigators with strong potential for future impact. Coordinated views let users move
              from a high-level overview of a funding portfolio down to individual topics, investigators, and
              outcome records.
            </p>
            <p>
              We illustrate the system with two case studies, one from the perspective of funders and one
              examining two decades of grants in the visualization field, together with a quantitative
              evaluation of the prediction model and interviews with experts. Their feedback suggests that FtF
              meets the core analysis needs of funders, policymakers, university leaders, researchers, and the
              public, and can support future work in the science of science.
            </p>
          </div>
        </section>

        <section id="data" className="section cream">
          <div className="section-inner">
            <p className="eyebrow">02</p>
            <h2>Data &amp; Code</h2>
            <p>
              FtF is built on a global data collection that connects research grants to the many places where
              funded science surfaces. We focus on grants and outcome records from 2000 to 2021, the period
              covered by all of the data sources.
            </p>
            <ul className="stats">
              {STATS.map((s) => (
                <li key={s.label}><span className="stat-value">{s.value}</span><span className="stat-label">{s.label}</span></li>
              ))}
            </ul>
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
              the main plots {REPO_URL ? 'are freely available below.' : 'will be released with the publication.'}
            </p>
            <div className="actions">
              <Button href={REPO_URL} variant="solid" icon="⤓">Download code &amp; data</Button>
              <Button href={SYSTEM_URL} variant="outline">Open fundingthefrontier.com</Button>
            </div>
          </div>
        </section>

        <section id="media" className="section">
          <div className="section-inner">
            <p className="eyebrow">03</p>
            <h2>Media Coverage</h2>
            {MEDIA.length === 0 ? (
              <p className="muted">Coming soon.</p>
            ) : (
              <ul className="media">
                {MEDIA.map((m) => (
                  <li key={m.url}>
                    <a href={m.url} {...ext}>{m.title}</a>
                    <span className="muted"> · {m.outlet}{m.date ? `, ${m.date}` : ''}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="nsf-badge" aria-label="NSF logo placeholder">NSF</div>
          <p>
            This material is based upon work supported by the National Science Foundation under Grant
            No. 2404035. Any opinions, findings, and conclusions or recommendations expressed in this material are
            those of the author(s) and do not necessarily reflect the views of the National Science Foundation.
          </p>
        </div>
        <p className="copyright">© {new Date().getFullYear()} The Funding the Frontier team</p>
      </footer>
    </>
  );
}
