import type { Level } from "@/lib/model";

export function Giraffe({ size = 48, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src="/credit/joyce-ho.gif"
      alt="Ms. Joyce Ho's giraffe logo"
      width={size}
      height={size}
      className={`giraffe ${className}`}
    />
  );
}

export function ModeToggle({
  level,
  onChange,
  compact = false,
}: {
  level: Level;
  onChange: (level: Level) => void;
  compact?: boolean;
}) {
  return (
    <div className={`mode-toggle ${compact ? "compact" : ""}`} role="group" aria-label="Course level">
      {(["SL", "HL"] as Level[]).map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={level === option}
          className={level === option ? "active" : ""}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export function SiteHeader({
  level,
  onLevelChange,
}: {
  level: Level;
  onLevelChange: (level: Level) => void;
}) {
  return (
    <header className="topbar">
      <a className="brand" href="#top" aria-label="C1.2 Cell Respiration home">
        <img className="giraffe" src="/credit/joyce-ho.gif" alt="Ms. Joyce Ho's giraffe logo" width={52} height={52} />
        <span className="brand-name">
          Fieldnotes<span> / BIOLOGY</span>
        </span>
      </a>
      <nav className="topnav" aria-label="Sections">
        <a href="#lab">Lab</a>
        <a href="#pathways">Pathways</a>
        <a href="#data">Data</a>
        <a href="#practice">Practice</a>
      </nav>
      <div className="topbar-right">
        <span className="course-tag">
          <span className="course-dot" /> IB BIOLOGY <span className="tag-divider">/</span> C1.2
        </span>
        <ModeToggle level={level} onChange={onLevelChange} />
      </div>
    </header>
  );
}

export function Hero({ level }: { level: Level }) {
  return (
    <section className="hero" id="top" aria-labelledby="page-title">
      <div className="hero-copy">
        <p className="eyebrow">
          Virtual investigation <span>·</span> Cell respiration
        </p>
        <h1 id="page-title">
          Inside the
          <br />
          <em>powerhouse.</em>
        </h1>
        <p className="lede">
          A bench-side simulation of IB Biology <strong>C1.2</strong>. Set the temperature,
          choose a substrate and watch a respirometer measure oxygen uptake — then follow the
          carbon through glycolysis, the Krebs cycle and the electron transport chain.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#lab">
            Enter the lab <span aria-hidden="true">↘</span>
          </a>
          <a className="btn btn-ghost" href="#pathways">
            Explore the pathways
          </a>
        </div>
        <div className="hero-meta">
          <span className="hero-chip">First assessment 2025</span>
          <span className="hero-chip">{level === "HL" ? "HL extensions on" : "SL core · HL ready"}</span>
          <span className="hero-chip">C1.2.1 – C1.2.17</span>
        </div>
        <dl className="hero-stats">
          <div>
            <dt>ATP per glucose</dt>
            <dd>≈ 30</dd>
          </div>
          <div>
            <dt>Stages mapped</dt>
            <dd>04</dd>
          </div>
          <div>
            <dt>Variables</dt>
            <dd>06</dd>
          </div>
        </dl>
      </div>

      <figure className="hero-visual">
        <div className="hero-photo-wrap">
          <div className="hero-photo">
            <img
              src="/images/mitochondria-mef.jpg"
              alt="Fluorescence micrograph of two cells: mitochondria are shown in red and nuclei in blue."
              width={1024}
              height={1024}
            />
            <span className="photo-tag">Live cell · fluorescence</span>
            <div className="hero-atp">
              <span className="atp-label">Aerobic yield</span>
              <strong>30 ATP</strong>
              <span className="atp-sub">per glucose</span>
            </div>
          </div>
          <div className="hero-inset">
            <img
              src="/images/mitochondria-tem.jpg"
              alt="Transmission electron micrograph of two mitochondria with visible cristae."
              width={640}
              height={450}
            />
            <span>TEM · 50nm</span>
          </div>
        </div>
        <figcaption>
          Mitochondria in living cells ·{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:MEF_cell_mitochondria_2.jpg"
            target="_blank"
            rel="noreferrer"
          >
            Institute of Molecular Medicine I, CC BY 4.0
          </a>
        </figcaption>
      </figure>
    </section>
  );
}

export function SectionHeading({
  index,
  kicker,
  title,
  blurb,
  aside,
}: {
  index: string;
  kicker: string;
  title: string;
  blurb?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <div className="section-title">
        <p className="eyebrow">{kicker}</p>
        <h2>{title}</h2>
        {blurb ? <p className="section-blurb">{blurb}</p> : null}
      </div>
      {aside ? <div className="section-aside">{aside}</div> : null}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="footer-brand">FIELDNOTES / IB BIOLOGY</p>
          <p className="footer-note">
            A teaching model of Topic C1.2 for the IB Diploma Programme Biology guide (first
            assessment 2025). Simulated rates are designed for classroom exploration, not for
            clinical or research use.
          </p>
          <p className="footer-syllabus">
            C1.2.1 – C1.2.6 · SL and HL &nbsp;·&nbsp; C1.2.7 – C1.2.17 · HL
          </p>
        </div>
        <div>
          <p className="footer-heading">Visual credits</p>
          <ul className="footer-credits">
            <li>
              Fluorescence micrograph:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:MEF_cell_mitochondria_2.jpg"
                target="_blank"
                rel="noreferrer"
              >
                MEF cell mitochondria 2
              </a>
              , Institute of Molecular Medicine I, University Hospital Düsseldorf, CC BY 4.0.
            </li>
            <li>
              TEM:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Mitochondria,_mammalian_lung_-_TEM.jpg"
                target="_blank"
                rel="noreferrer"
              >
                Mitochondria, mammalian lung
              </a>
              , Louisa Howard, Dartmouth College, public domain.
            </li>
            <li>
              Diagram:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Animal_mitochondrion_diagram_en.svg"
                target="_blank"
                rel="noreferrer"
              >
                Animal mitochondrion
              </a>
              , LadyofHats, public domain.
            </li>
          </ul>
        </div>
        <div>
          <p className="footer-heading">How to use it</p>
          <ul className="footer-credits">
            <li>Change one variable at a time.</li>
            <li>Record at least five repeats per condition.</li>
            <li>Export the CSV for your IA graphs and error bars.</li>
            <li>Use the mystery challenge to practise data interpretation.</li>
          </ul>
          <p className="footer-built">Built with Next.js · Deployed on Vercel</p>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© 2026 Fieldnotes Biology · Simulated data for learning</span>
        <a className="joyce-credit" href="#top" aria-label="Created by Ms. Joyce Ho">
          <img className="giraffe" src="/credit/joyce-ho.gif" alt="Ms. Joyce Ho's giraffe logo" width={66} height={66} />
          <span>
            Created by
            <strong>Ms. Joyce Ho</strong>
          </span>
        </a>
      </div>
    </footer>
  );
}
