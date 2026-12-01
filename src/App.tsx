import React from 'react';

/* ------------------------------------------------------------------ */
/* Content. Edit these constants to update the page.                   */
/* An empty URL hides the matching button.                             */
/* ------------------------------------------------------------------ */

const SHORT_TITLE = 'Funding the Frontier';
const PAPER_TITLE = 'Visualising the impacts of science and science funding';
const VENUE = 'Nature Human Behaviour';
const VENUE_STATUS = '(Forthcoming)';

const PAPER_URL = ''; // link to the published paper or preprint
const SYSTEM_URL = 'https://fundingthefrontier.com';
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

const STATS: { value: string; label: string }[] = [
  { value: '4.6M', label: 'grants' },
  { value: '51M', label: 'papers' },
  { value: '94M', label: 'patents' },
  { value: '685K', label: 'clinical trials' },
  { value: '10M', label: 'policy documents' },
  { value: '6M', label: 'news articles' },
];

type MediaItem = { outlet: string; title: string; url: string; date?: string };
const MEDIA: MediaItem[] = [
  // { outlet: 'Outlet name', title: 'Article title', url: 'https://…', date: '2027' },
];

/* ------------------------------------------------------------------ */

const NAV = [
  { id: 'summary', label: 'Paper Summary' },
  { id: 'data', label: 'Data & Code' },
  { id: 'media', label: 'Media Coverage' },
];

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

function HeroNetwork() {
  // Decorative: one grant fanning out to the five kinds of downstream impact.
  const outcomes = [
    { y: 70, label: 'Publications' },
    { y: 150, label: 'Patents' },
    { y: 230, label: 'Clinical trials' },
    { y: 310, label: 'Policy documents' },
    { y: 390, label: 'News' },
  ];
  return (
    <svg className="hero-network" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {outcomes.map((o, i) => (
        <path
          key={o.label}
          d={`M 150 230 C 520 230, 680 ${o.y}, 1050 ${o.y}`}
          className="flow"
          style={{ animationDelay: `${i * 0.6}s` }}
        />
      ))}
      <circle cx="150" cy="230" r="26" className="node grant" />
      <text x="150" y="282" className="node-label" textAnchor="middle">Grants</text>
      {outcomes.map((o) => (
        <g key={o.label}>
          <circle cx="1050" cy={o.y} r="11" className="node outcome" />
          <text x="1072" y={o.y + 5} className="node-label">{o.label}</text>
        </g>
      ))}
    </svg>
  );
}

function Button({ href, icon, children, variant = 'light' }: {
  href: string; icon: string; children: React.ReactNode; variant?: 'light' | 'outline';
}) {
  if (!href) return null;
  const isAnchor = href.startsWith('#');
  return (
    <a className={`btn btn-${variant}`} href={href} {...(isAnchor ? {} : ext)}>
      <span className="btn-icon" aria-hidden="true">{icon}</span>
      {children}
    </a>
  );
}

export default function App() {
  return (
    <>
      <nav className="topbar">
        <a href="#top" className="brand">{SHORT_TITLE}</a>
        <div className="links">
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`}>{n.label}</a>)}
        </div>
      </nav>

      <header id="top" className="hero">
        <HeroNetwork />
        <div className="hero-inner">
          <h1>{SHORT_TITLE}</h1>
          <p className="subtitle">{PAPER_TITLE}</p>
          <p className="venue"><em>{VENUE}</em> {VENUE_STATUS}</p>
          <p className="authors">{AUTHORS.join(', ')}</p>
          <div className="actions">
            <Button href={PAPER_URL} icon="↗">Paper</Button>
            <Button href={SYSTEM_URL} icon="◎">Explore the System</Button>
            <Button href="#summary" icon="↓">Read More</Button>
          </div>
        </div>
        <a className="scroll-cue" href="#summary" aria-label="Scroll to summary">↓</a>
      </header>

      <main>
        <section id="summary" className="section light">
          <div className="content">
            <h2>Paper Summary</h2>
            <p>
              Science is widely seen as a public good, and public funding is one of its main engines. Yet
              most evaluations of science funding stop at the papers that grants produce. They rarely follow
              the research further, into the inventions, clinical studies, government policies, and news
              stories that it goes on to shape. As funders allocate scarce resources across a complex research
              landscape, they need transparent tools to see these broader impacts.
            </p>
            <p>
              This paper presents <strong>Funding the Frontier (FtF)</strong>, a publicly accessible visual
              analysis system that brings together the science of science and visual analytics. FtF links
              research grants to their downstream outcomes, including scientific publications, patents, policy
              documents, clinical trials, and newsfeeds, and describes them with a set of impact measures that
              decision-makers without technical backgrounds can read at a glance.
            </p>
            <p>
              Beyond describing historical patterns, FtF includes a predictive module that highlights grant
              topics and investigators with strong potential for future impact. Coordinated views let users
              move from a high-level overview of a funding portfolio down to individual topics, investigators,
              and outcome records.
            </p>
            <p>
              We illustrate the system with two case studies, one from the perspective of funders and one
              examining two decades of grants in the visualization field, together with a quantitative
              evaluation of the prediction model and interviews with experts. Their feedback suggests that FtF
              meets the core analysis needs of funders, policymakers, university leaders, researchers, and
              the public, and can support future work in the science of science.
            </p>
          </div>
        </section>

        <section id="data" className="section tinted">
          <div className="content">
            <h2 className="align-right">Data &amp; Code</h2>
            <p>
              FtF is built on a global data collection that connects research grants to the many places
              where funded science surfaces. We focus on grants and outcome records from 2000 to 2021, the
              period covered by all of the data sources.
            </p>
            <ul className="stats">
              {STATS.map((s) => (
                <li key={s.label}><span className="stat-value">{s.value}</span><span className="stat-label">{s.label}</span></li>
              ))}
            </ul>
            <p>
              <strong>Dimensions</strong> provides global grants, publications, patents, clinical trials, and
              the citation links between them, along with information about principal investigators.{' '}
              <strong>Overton</strong> provides global policy documents and the papers they cite.{' '}
              <strong>Altmetric</strong> captures public engagement with science through news coverage.{' '}
              <strong>SciSciNet</strong>, an open data lake for the science of science, adds paper- and
              researcher-level metrics.
            </p>
            <p>
              SciSciNet raw data is publicly available at{' '}
              <a href="https://doi.org/10.6084/m9.figshare.c.6076908" {...ext}>doi.org/10.6084/m9.figshare.c.6076908</a>.
              Researchers interested in the raw Dimensions and Altmetric data should contact Digital Science;
              free access to Dimensions for non-commercial scientometric research can be requested at{' '}
              <a href="https://www.dimensions.ai/scientometric-research/" {...ext}>dimensions.ai/scientometric-research</a>.
              Overton data is available from Open Policy Ltd. The de-identified data and code needed to
              reproduce the main plots {REPO_URL ? 'are freely available below.' : 'will be released with the publication.'}
            </p>
            <div className="actions left">
              <Button href={REPO_URL} icon="⤓" variant="outline">Download Code &amp; Data</Button>
              <Button href={SYSTEM_URL} icon="◎" variant="outline">Open fundingthefrontier.com</Button>
            </div>
          </div>
        </section>

        <section id="media" className="section dark">
          <div className="content center">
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
        <p>This work is supported by the National Science Foundation (award 2404035).</p>
        <p>© {new Date().getFullYear()} The Funding the Frontier team</p>
      </footer>
    </>
  );
}
