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

/* Teaser illustration: grants flowing out to five kinds of impact. */
function Teaser() {
  const grant = { x: 120, y: 520 };
  const outcomes = [
    { x: 300, y: 150, label: 'Publications', accent: false },
    { x: 610, y: 205, label: 'Patents', accent: true },
    { x: 720, y: 380, label: 'Clinical trials', accent: false },
    { x: 700, y: 610, label: 'Policy documents', accent: true },
    { x: 420, y: 760, label: 'News', accent: false },
  ];
  const paths = [
    `M ${grant.x} ${grant.y} C 150 380, 200 220, 300 150`,
    `M 300 150 C 400 90, 520 110, 610 205`,
    `M ${grant.x} ${grant.y} C 300 470, 420 300, 610 205`,
    `M 610 205 C 680 250, 720 300, 720 380`,
    `M ${grant.x} ${grant.y} C 380 560, 520 640, 700 610`,
    `M 720 380 C 740 460, 730 540, 700 610`,
    `M ${grant.x} ${grant.y} C 180 640, 300 740, 420 760`,
    `M 420 760 C 540 780, 640 700, 700 610`,
  ];
  const dots = [[205, 330], [470, 120], [380, 380], [660, 280], [440, 590], [610, 690], [250, 700], [560, 470]];
  return (
    <svg className="teaser-art" viewBox="0 0 960 900" preserveAspectRatio="xMidYMid slice" role="img"
      aria-label="Illustration: research grants linked to publications, patents, clinical trials, policy documents and news">
      <defs>
        <radialGradient id="blobA" cx="20%" cy="15%" r="70%">
          <stop offset="0" stopColor="#c6a991" />
          <stop offset="1" stopColor="#c6a991" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="blobB" cx="75%" cy="85%" r="60%">
          <stop offset="0" stopColor="#e1d2c6" />
          <stop offset="1" stopColor="#e1d2c6" stopOpacity="0" />
        </radialGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.45  0 0 0 0 0.3  0 0 0 0 0.18  0 0 0 0.09 0" />
        </filter>
        <marker id="arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="#7f4700" />
        </marker>
      </defs>
      <rect width="960" height="900" fill="#efe5dc" />
      <rect width="960" height="900" fill="url(#blobA)" />
      <rect width="960" height="900" fill="url(#blobB)" />
      <rect width="960" height="900" filter="url(#grain)" />

      <g className="halo">{paths.map((d, i) => <path key={i} d={d} filter="url(#glow)" />)}</g>
      <g className="links">{paths.map((d, i) => <path key={i} d={d} style={{ animationDelay: `${i * 0.4}s` }} />)}</g>
      <path d="M 700 395 C 620 430, 560 420, 520 380" className="accent-link" markerEnd="url(#arrow)" />

      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="5" className="dot" />)}

      <g className="node">
        <circle cx={grant.x} cy={grant.y} r="30" className="node-halo" filter="url(#glow)" />
        <circle cx={grant.x} cy={grant.y} r="24" className="node-fill" />
        <circle cx={grant.x} cy={grant.y} r="10" className="node-core" />
        <text x={grant.x + 40} y={grant.y + 5} className="node-label strong">Grants</text>
      </g>
      {outcomes.map((o) => (
        <g key={o.label} className="node">
          <circle cx={o.x} cy={o.y} r="22" className="node-halo" filter="url(#glow)" />
          <circle cx={o.x} cy={o.y} r="17" className="node-fill" />
          {o.accent && <circle cx={o.x} cy={o.y} r="9" className="node-ring" />}
          <text x={o.x + 28} y={o.y + 5} className={`node-label${o.accent ? ' accent' : ''}`}>{o.label}</text>
        </g>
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
