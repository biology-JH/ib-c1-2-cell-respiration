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
      <span className="header-topic">
        <span className="header-topic-dot" /> C1.2 · Cell respiration
      </span>
      <nav className="topnav" aria-label="Sections">
        <a href="#starter">Start</a>
        <a href="#pathways">Pathways</a>
        <a href="#lab">Lab</a>
        <a href="#data">Data</a>
        <a href="#practice">Practice</a>
        <a href="#plenary">Plenary</a>
      </nav>
      <div className="topbar-right">
        <ModeToggle level={level} onChange={onLevelChange} />
      </div>
    </header>
  );
}

export function Hero({ level }: { level: Level }) {
  return (
    <section className="hero hero-dark" id="top" aria-labelledby="page-title">
      <img
        className="hero-bg"
        src="/images/hero-fibroblast.jpg"
        alt="Fluorescence micrograph of Indian Muntjac fibroblast cells: green actin filaments, red mitochondria and blue nuclei."
        width={1920}
        height={1208}
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-pulse" aria-hidden="true" />
            Virtual investigation <span>·</span> IB Biology C1.2
          </p>
          <h1 id="page-title">
            Inside the
            <br />
            <em>powerhouse.</em>
          </h1>
          <p className="lede">
            A bench-side simulation of cell respiration. Start with the big picture, follow the
            carbon through the pathway map, then run the respirometer and use your data to explain
            what living cells do with energy.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#starter">
              Start the lesson <span aria-hidden="true">↘</span>
            </a>
            <a className="btn btn-ghost" href="#pathways">
              Open the pathway map
            </a>
          </div>
          <div className="hero-meta">
            <span className="hero-chip">First assessment 2025</span>
            <span className="hero-chip">
              {level === "HL" ? "HL extensions on" : "SL core · HL ready"}
            </span>
            <span className="hero-chip">C1.2.1 – C1.2.17</span>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Lesson route">
          <div className="hero-panel-head">
            <div>
              <p className="eyebrow">Lesson route</p>
              <h2>Today&apos;s mission</h2>
            </div>
            <span className="hero-panel-badge">7 stops</span>
          </div>
          <ol className="hero-route">
            <li>
              <a href="#starter">
                <span className="hero-route-num">00</span>
                <span className="hero-route-text">
                  <strong>Starter</strong>
                  <small>What, why, how</small>
                </span>
              </a>
            </li>
            <li>
              <a href="#pathways">
                <span className="hero-route-num">01</span>
                <span className="hero-route-text">
                  <strong>Pathway map</strong>
                  <small>Follow the carbon</small>
                </span>
              </a>
            </li>
            <li>
              <a href="#lab">
                <span className="hero-route-num">02</span>
                <span className="hero-route-text">
                  <strong>Lab bench</strong>
                  <small>Run the respirometer</small>
                </span>
              </a>
            </li>
            <li>
              <a href="#data">
                <span className="hero-route-num">03</span>
                <span className="hero-route-text">
                  <strong>Data &amp; IA</strong>
                  <small>Record and analyse</small>
                </span>
              </a>
            </li>
            <li>
              <a href="#practice">
                <span className="hero-route-num">04</span>
                <span className="hero-route-text">
                  <strong>Mystery</strong>
                  <small>Diagnose the condition</small>
                </span>
              </a>
            </li>
            <li>
              <a href="#quiz">
                <span className="hero-route-num">05</span>
                <span className="hero-route-text">
                  <strong>Quiz</strong>
                  <small>Check your understanding</small>
                </span>
              </a>
            </li>
            <li>
              <a href="#plenary">
                <span className="hero-route-num">06</span>
                <span className="hero-route-text">
                  <strong>Plenary</strong>
                  <small>Exit ticket</small>
                </span>
              </a>
            </li>
          </ol>
          <div className="hero-panel-foot">
            <span>Big question</span>
            <strong>How does glucose become usable energy?</strong>
          </div>
        </aside>
      </div>

      <div className="hero-bottom">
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
          <div>
            <dt>Lesson steps</dt>
            <dd>07</dd>
          </div>
        </dl>
        <p className="hero-credit">
          Header micrograph:{" "}
          <a
            href="https://commons.wikimedia.org/wiki/File:Indian_Muntjac_fibroblast_cells_(24271618921).jpg"
            target="_blank"
            rel="noreferrer"
          >
            Indian Muntjac fibroblast cells
          </a>
          , ZEISS Microscopy, CC BY 2.0 — cropped and toned for this banner.
        </p>
      </div>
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
              Header micrograph:{" "}
              <a
                href="https://commons.wikimedia.org/wiki/File:Indian_Muntjac_fibroblast_cells_(24271618921).jpg"
                target="_blank"
                rel="noreferrer"
              >
                Indian Muntjac fibroblast cells
              </a>
              , ZEISS Microscopy, CC BY 2.0 — cropped and toned for the banner.
            </li>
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
