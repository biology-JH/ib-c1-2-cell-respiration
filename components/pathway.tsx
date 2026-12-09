"use client";

import { useState } from "react";
import { ANAEROBIC_ROUTES, STAGES, type Stage } from "@/lib/content";
import type { Level } from "@/lib/model";
import { SectionHeading } from "./site";

function MitoMap({
  active,
  onSelect,
  level,
}: {
  active: Stage["id"];
  onSelect: (id: Stage["id"]) => void;
  level: Level;
}) {
  const hotspots: {
    id: Stage["id"];
    x: number;
    y: number;
    label: string;
    sub: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: "glycolysis",
      x: 95,
      y: 260,
      label: "Glycolysis",
      sub: "cytosol",
      icon: (
        <g>
          <path d="M0 -18 16 -9 16 9 0 18 -16 9 -16 -9Z" fill="none" stroke="currentColor" strokeWidth="2.4" />
          <text y="7" textAnchor="middle" className="hotspot-icon-text">
            6C
          </text>
        </g>
      ),
    },
    {
      id: "link",
      x: 390,
      y: 255,
      label: "Link reaction",
      sub: "matrix",
      icon: <text y="8" textAnchor="middle" className="hotspot-icon-text">2C</text>,
    },
    {
      id: "krebs",
      x: 580,
      y: 255,
      label: "Krebs cycle",
      sub: "matrix",
      icon: (
        <g fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
          <path d="M-15 2a15 15 0 1 1 6 12" />
          <path d="m-13 8 4 7 7-5" />
        </g>
      ),
    },
    {
      id: "etc",
      x: 760,
      y: 386,
      label: "ETC & chemiosmosis",
      sub: "inner membrane",
      icon: (
        <g fill="none" stroke="currentColor" strokeWidth="2.4">
          <circle cx="-12" cy="0" r="5" />
          <circle cx="0" cy="-8" r="5" />
          <circle cx="12" cy="0" r="5" />
          <path d="M-7 0h2M5-6h2" />
        </g>
      ),
    },
  ];

  return (
    <svg viewBox="0 0 980 500" className="mito-svg" role="group" aria-label="Interactive mitochondrion pathway map">
      <defs>
        <marker id="arrowHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 10 5 0 10Z" fill="#8fb0a8" />
        </marker>
        <radialGradient id="mitoGlow" cx="50%" cy="45%" r="65%">
          <stop offset="0%" stopColor="#1d4a4f" />
          <stop offset="100%" stopColor="#0f262a" />
        </radialGradient>
      </defs>

      <text x="34" y="40" className="svg-map-label">
        CYTOSOL
      </text>
      <text x="930" y="40" textAnchor="end" className="svg-map-label">
        MITOCHONDRION
      </text>

      {/* outer + inner membrane */}
      <rect x="180" y="104" width="730" height="306" rx="153" fill="#1b4146" stroke="#7fa8a0" strokeWidth="3" />
      <rect x="204" y="128" width="682" height="258" rx="129" fill="url(#mitoGlow)" stroke="#6ea8d8" strokeWidth="4.5" />

      {/* cristae */}
      <g fill="#4f86b8" opacity=".55">
        <path d="M268 130h20v62q0 15-10 15t-10-15Z" />
        <path d="M330 130h20v46q0 14-10 14t-10-14Z" />
        <path d="M790 130h20v58q0 15-10 15t-10-15Z" />
        <path d="M850 130h18v40q0 13-9 13t-9-13Z" />
        <path d="M300 384h20v-58q0-15-10-15t-10 15Z" />
        <path d="M820 384h20v-44q0-14-10-14t-10 14Z" />
      </g>

      <text x="700" y="62" textAnchor="middle" className="svg-map-soft">
        intermembrane space
      </text>
      <line x1="700" y1="70" x2="700" y2="101" stroke="#8fa8a2" strokeWidth="1.5" strokeDasharray="3 4" />
      <text x="470" y="438" textAnchor="middle" className="svg-map-soft">
        matrix
      </text>

      {/* flow arrows */}
      <g fill="none" stroke="#8fb0a8" strokeWidth="2.2" strokeDasharray="6 7" markerEnd="url(#arrowHead)">
        <path d="M145 260h196" />
        <path d="M438 255h94" />
        <path d="M626 262c60 8 82 54 96 88" />
      </g>

      {/* HL electron transport detail */}
      {level === "HL" ? (
        <g className="etc-anim">
          <rect x="676" y="374" width="150" height="24" rx="12" fill="#1b4146" stroke="#6ea8d8" strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={690 + i * 38} cy="386" r="7" fill="#6ea8d8" opacity=".9" />
          ))}
          <g className="protons">
            {[0, 1, 2, 3].map((i) => (
              <g key={i} style={{ animationDelay: `${i * 0.8}s` }}>
                <circle cx={690 + i * 34} cy="350" r="5.5" fill="#e6b95c" />
              </g>
            ))}
          </g>
          <g className="electrons">
            {[0, 1, 2].map((i) => (
              <circle key={i} cx="690" cy="386" r="4" fill="#f4e9a6" style={{ animationDelay: `${i * 0.7}s` }} />
            ))}
          </g>
          <g className="atp-synthase">
            <rect x="842" y="368" width="12" height="34" rx="4" fill="#6ea8d8" />
            <circle cx="848" cy="412" r="13" fill="#4d87c7" />
            <path d="M848 412l8-8" stroke="#eaf4ff" strokeWidth="3" strokeLinecap="round" />
          </g>
          <text x="876" y="418" textAnchor="end" className="svg-map-soft">
            ATP synthase
          </text>
        </g>
      ) : null}

      {/* stage hotspots */}
      {hotspots.map((h) => {
        const stage = STAGES.find((s) => s.id === h.id)!;
        const isActive = active === h.id;
        return (
          <g
            key={h.id}
            className={`stage-hotspot ${isActive ? "active" : ""}`}
            style={{ "--stage": stage.color } as React.CSSProperties}
            role="button"
            tabIndex={0}
            aria-label={`${h.label} — show details`}
            aria-pressed={isActive}
            onClick={() => onSelect(h.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(h.id);
              }
            }}
          >
            <circle className="hotspot-ring" cx={h.x} cy={h.y} r="56" />
            <circle className="hotspot-core" cx={h.x} cy={h.y} r="42" />
            <g transform={`translate(${h.x} ${h.y})`} color={stage.color}>
              {h.icon}
            </g>
            <text x={h.x} y={h.y + 76} textAnchor="middle" className="hotspot-label">
              {h.label}
            </text>
            <text x={h.x} y={h.y + 102} textAnchor="middle" className="hotspot-sub">
              {h.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function StageDetail({ stage, level }: { stage: Stage; level: Level }) {
  return (
    <div className="stage-detail" style={{ "--stage": stage.color, "--stage-soft": stage.soft } as React.CSSProperties}>
      <div className="stage-detail-head">
        <span className="stage-pill">{stage.kicker}</span>
        <span className="stage-chip">{stage.location}</span>
        <span className="stage-chip mono">{stage.code}</span>
      </div>
      <h3>{stage.name}</h3>
      <p className="stage-summary">{stage.summary}</p>
      <div className="stage-yield">{stage.yieldLine}</div>

      <h4 className="stage-subhead">{level === "HL" ? "How it works" : "SL overview"}</h4>
      <ul className="stage-points">
        {(level === "HL" ? stage.hlPoints : stage.slPoints).map((point, i) => (
          <li key={i}>{point}</li>
        ))}
      </ul>

      <div className="io-grid">
        <div>
          <h4 className="stage-subhead">Inputs</h4>
          <div className="chip-row">
            {stage.inputs.map((item) => (
              <span key={item} className="molecule-chip">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="stage-subhead">Outputs</h4>
          <div className="chip-row">
            {stage.outputs.map((item) => (
              <span key={item} className="molecule-chip output">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <p className="exam-tip">
        <strong>IB tip</strong>
        {stage.tip}
      </p>

      {level === "SL" ? (
        <p className="hl-lock">Switch to HL to unlock the step-by-step biochemistry for this stage.</p>
      ) : null}
    </div>
  );
}

export function PathwaySection({ level }: { level: Level }) {
  const [active, setActive] = useState<Stage["id"]>("glycolysis");
  const stage = STAGES.find((s) => s.id === active)!;

  return (
    <section className="section pathway-section" id="pathways">
      <SectionHeading
        index="02"
        kicker="Pathway map"
        title="Follow the carbon and the electrons."
        blurb="Click a stage in the mitochondrion to see its location, inputs and outputs. HL mode reveals the full biochemistry, including proton pumping and chemiosmosis."
        aside={<span className="level-chip">{level === "HL" ? "HL biochemistry unlocked" : "SL overview"}</span>}
      />

      <div className="pathway-card">
        <div className="pathway-visual">
          <div className="pathway-legend">
            {STAGES.map((s) => (
              <button
                key={s.id}
                type="button"
                className={active === s.id ? "active" : ""}
                style={{ "--stage": s.color } as React.CSSProperties}
                onClick={() => setActive(s.id)}
              >
                <i /> {s.name}
              </button>
            ))}
          </div>
          <div className="map-scroll">
            <MitoMap active={active} onSelect={setActive} level={level} />
          </div>
          <p className="map-swipe">Swipe the map sideways to explore every stage →</p>
          <p className="pathway-caption">
            Stylised cross-section. Cristae increase the surface area of the inner membrane for
            the electron transport chain.
          </p>
          <div className="compartment-key">
            <div style={{ "--stage": "#d9a441" } as React.CSSProperties}>
              <span>Cytosol</span>
              <strong>Glycolysis</strong>
              <em>C1.2.8</em>
            </div>
            <div style={{ "--stage": "#4c9a7a" } as React.CSSProperties}>
              <span>Matrix</span>
              <strong>Link reaction + Krebs</strong>
              <em>C1.2.11–12</em>
            </div>
            <div style={{ "--stage": "#6ea8d8" } as React.CSSProperties}>
              <span>Inner membrane</span>
              <strong>ETC + chemiosmosis</strong>
              <em>C1.2.13–16</em>
            </div>
          </div>
          <p className="map-exam">
            <strong>C1.2.4 · Cell respiration as a system.</strong> Glucose is broken down in
            steps; electrons carried by NADH and FADH₂ drive the ETC, and the proton gradient
            powers ATP synthase.
          </p>
          <div className="map-footer">
            <p className="map-footer-title">Stage at a glance</p>
            <div className="map-stage-list">
              {STAGES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={active === s.id ? "active" : ""}
                  style={{ "--stage": s.color } as React.CSSProperties}
                  onClick={() => setActive(s.id)}
                >
                  <i />
                  <span>
                    <strong>{s.name}</strong>
                    <small>{s.location}</small>
                  </span>
                  <em>
                    {
                      {
                        glycolysis: "2 ATP · 2 NADH",
                        link: "2 NADH · 2 CO₂",
                        krebs: "2 ATP · 6 NADH · 2 FADH₂",
                        etc: "≈ 26 ATP · H₂O",
                      }[s.id]
                    }
                  </em>
                </button>
              ))}
            </div>
            <div className="atp-ledger">
              <div className="ledger-head">
                <span>ATP ledger · aerobic</span>
                <span>per glucose</span>
              </div>
              <div className="ledger-bar" aria-hidden="true">
                <span style={{ width: "6.7%", background: "#d9a441" }} />
                <span style={{ width: "6.7%", background: "#4c9a7a" }} />
                <span style={{ width: "86.6%", background: "#6ea8d8" }} />
              </div>
              <div className="ledger-keys">
                <span>
                  <i style={{ background: "#d9a441" }} /> Glycolysis 2
                </span>
                <span>
                  <i style={{ background: "#4c9a7a" }} /> Krebs 2
                </span>
                <span>
                  <i style={{ background: "#6ea8d8" }} /> ETC 26
                </span>
                <b>Total 30 ATP</b>
              </div>
            </div>
          </div>
        </div>

        <div className="pathway-panel">
          <StageDetail stage={stage} level={level} />
        </div>
      </div>

      <div className="anaerobic-block">
        <div className="anaerobic-head">
          <div>
            <p className="eyebrow">When oxygen runs out</p>
            <h3>Two ways to regenerate NAD⁺</h3>
          </div>
          <p>
            Glycolysis is the same in both organisms. Only the final step — how pyruvate is
            converted back to NAD⁺ — differs.
          </p>
        </div>
        <div className="anaerobic-grid">
          {ANAEROBIC_ROUTES.map((route) => (
            <article key={route.id} className="anaerobic-card" style={{ "--route": route.color } as React.CSSProperties}>
              <div className="anaerobic-card-head">
                <span className="route-tag">{route.tag}</span>
                <h4>{route.organism}</h4>
              </div>
              <p className="route-equation">{route.equation}</p>
              <ul>
                {route.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>

      <div className="atlas">
        <figure className="atlas-figure atlas-diagram">
          <img
            src="/images/mitochondrion-diagram.svg"
            alt="Labelled diagram of an animal mitochondrion showing the outer membrane, inner membrane, cristae, matrix and intermembrane space."
          />
          <figcaption>
            <strong>Structure reference.</strong> Outer membrane, inner membrane, cristae, matrix
            and intermembrane space.{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Animal_mitochondrion_diagram_en.svg"
              target="_blank"
              rel="noreferrer"
            >
              LadyofHats, public domain
            </a>
            .
          </figcaption>
        </figure>
        <figure className="atlas-figure atlas-tem">
          <img
            src="/images/mitochondria-tem.jpg"
            alt="Transmission electron micrograph of two mitochondria from mammalian lung tissue, showing dark cristae inside a grey matrix."
          />
          <figcaption>
            <strong>Real cristae.</strong> Transmission EM of mitochondria in mammalian lung
            tissue, 50 nm scale.{" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Mitochondria,_mammalian_lung_-_TEM.jpg"
              target="_blank"
              rel="noreferrer"
            >
              Louisa Howard, Dartmouth College, public domain
            </a>
            .
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
