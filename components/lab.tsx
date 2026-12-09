"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import {
  CONDITIONS,
  ORGANISMS,
  SUBSTRATES,
  type Condition,
  type LabSettings,
  type Rates,
  type Sample,
  concentrationFactor,
  temperatureFactor,
} from "@/lib/model";
import { SectionHeading } from "./site";

/* ------------------------------------------------------------------ */
/* Controls                                                            */
/* ------------------------------------------------------------------ */

function PeaIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="org-icon">
      <path d="M20 4v8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20 12c-5 0-8 4-8 8s3 8 8 8 8-4 8-8-3-8-8-8Z" fill="currentColor" opacity=".16" />
      <circle cx="15" cy="20" r="4.2" fill="currentColor" />
      <circle cx="24" cy="17" r="4.2" fill="currentColor" />
      <circle cx="22" cy="25" r="4.2" fill="currentColor" />
    </svg>
  );
}

function YeastIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="org-icon">
      <ellipse cx="16" cy="23" rx="10" ry="8" fill="currentColor" opacity=".18" />
      <ellipse cx="16" cy="23" rx="10" ry="8" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="28" cy="13" r="5.4" fill="currentColor" opacity=".18" />
      <circle cx="28" cy="13" r="5.4" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="21" r="1.6" fill="currentColor" />
      <circle cx="19" cy="25" r="1.6" fill="currentColor" />
    </svg>
  );
}

export function ControlPanel({
  settings,
  onChange,
}: {
  settings: LabSettings;
  onChange: (patch: Partial<LabSettings>) => void;
}) {
  const tempPct = ((settings.temperature - 5) / 55) * 100;
  const concPct = (settings.concentration / 10) * 100;
  const tFactor = temperatureFactor(settings.temperature);
  const sFactor = concentrationFactor(settings.concentration);
  const selectedCondition = CONDITIONS[settings.condition];

  return (
    <aside className="control-panel" aria-label="Experiment controls">
      <div className="panel-head">
        <p className="eyebrow">Experiment setup</p>
        <h3>Set your conditions</h3>
        <span className="live-badge">
          <span className="live-dot" /> Controls live
        </span>
      </div>

      <div className="control">
        <div className="control-head">
          <label htmlFor="temperature">Temperature</label>
          <output htmlFor="temperature">{settings.temperature} °C</output>
        </div>
        <input
          id="temperature"
          type="range"
          min={5}
          max={60}
          step={1}
          value={settings.temperature}
          style={{ "--fill": `${tempPct}%` } as CSSProperties}
          onChange={(e) => onChange({ temperature: Number(e.target.value) })}
        />
        <div className="range-scale">
          <span>5 °C</span>
          <span>optimum 25–38</span>
          <span>60 °C</span>
        </div>
        <p className="control-hint">
          {settings.temperature <= 38 ? (
            <>
              Q₁₀ ≈ 2 · current rate <strong>×{tFactor.toFixed(2)}</strong> versus 25 °C.
            </>
          ) : (
            <>
              Above 40 °C enzymes denature · current rate{" "}
              <strong>×{tFactor.toFixed(2)}</strong>.
            </>
          )}
        </p>
      </div>

      <div className="control">
        <div className="control-head">
          <label htmlFor="concentration">Substrate concentration</label>
          <output htmlFor="concentration">{settings.concentration.toFixed(1)} %</output>
        </div>
        <input
          id="concentration"
          type="range"
          min={0}
          max={10}
          step={0.1}
          value={settings.concentration}
          style={{ "--fill": `${concPct}%` } as CSSProperties}
          onChange={(e) => onChange({ concentration: Number(e.target.value) })}
        />
        <div className="range-scale">
          <span>0 %</span>
          <span>Michaelis–Menten</span>
          <span>10 %</span>
        </div>
        <p className="control-hint">
          Relative uptake <strong>×{sFactor.toFixed(2)}</strong> versus 5 % — the carrier
          proteins approach saturation.
        </p>
      </div>

      <fieldset className="control control-fieldset">
        <legend>Organism</legend>
        <div className="org-grid">
          {(Object.keys(ORGANISMS) as (keyof typeof ORGANISMS)[]).map((key) => (
            <button
              key={key}
              type="button"
              className={`org-card ${settings.organism === key ? "active" : ""}`}
              aria-pressed={settings.organism === key}
              onClick={() => onChange({ organism: key })}
            >
              {key === "peas" ? <PeaIcon /> : <YeastIcon />}
              <span>{ORGANISMS[key].short}</span>
            </button>
          ))}
        </div>
        <p className="control-hint">{ORGANISMS[settings.organism].blurb}</p>
      </fieldset>

      <fieldset className="control control-fieldset">
        <legend>Respiratory substrate</legend>
        <div className="substrate-grid">
          {(Object.keys(SUBSTRATES) as (keyof typeof SUBSTRATES)[]).map((key) => {
            const s = SUBSTRATES[key];
            return (
              <button
                key={key}
                type="button"
                className={`substrate-pill ${settings.substrate === key ? "active" : ""}`}
                aria-pressed={settings.substrate === key}
                onClick={() => onChange({ substrate: key })}
              >
                <span className="substrate-name">{s.label}</span>
                <span className="substrate-formula">{s.formula}</span>
                <span className="substrate-rq">RQ {s.rq.toFixed(1)}</span>
              </button>
            );
          })}
        </div>
        <p className="control-hint">{SUBSTRATES[settings.substrate].blurb}</p>
      </fieldset>

      <fieldset className="control control-fieldset">
        <legend>Condition</legend>
        <div className="condition-grid">
          {(Object.keys(CONDITIONS) as Condition[]).map((key) => {
            const c = CONDITIONS[key];
            const locked = c.hl && settings.level === "SL";
            return (
              <button
                key={key}
                type="button"
                className={`condition-pill ${settings.condition === key ? "active" : ""} ${
                  locked ? "locked" : ""
                }`}
                style={{ "--condition": c.color } as CSSProperties}
                aria-pressed={settings.condition === key}
                disabled={locked}
                title={locked ? "Switch to HL to unlock this condition" : c.blurb}
                onClick={() => onChange({ condition: key })}
              >
                <span className="condition-dot" />
                <span>{c.label}</span>
                {c.hl ? <span className="hl-tag">{locked ? "🔒 HL" : "HL"}</span> : null}
              </button>
            );
          })}
        </div>
        <p className="control-hint">{selectedCondition.blurb}</p>
        {settings.level === "SL" ? (
          <p className="hl-note">Cyanide and DNP are HL extensions — switch the mode toggle to unlock them.</p>
        ) : null}
      </fieldset>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Respirometer                                                        */
/* ------------------------------------------------------------------ */

const MAX_O2 = 800; // µL for a full 100 mm manometer travel

export function Respirometer({
  rates,
  temperature,
  condition,
  cumulative,
  running,
  speed,
  onToggle,
  onReset,
  onSpeed,
}: {
  rates: Rates;
  temperature: number;
  condition: Condition;
  cumulative: number;
  running: boolean;
  speed: number;
  onToggle: () => void;
  onReset: () => void;
  onSpeed: (speed: number) => void;
}) {
  const progress = Math.min(1, cumulative / MAX_O2);
  const dropX = 790 - progress * 330;
  const distance = progress * 100;
  const noO2 = rates.o2 < 0.5;
  const canvasRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas && canvas.scrollWidth > canvas.clientWidth + 20) {
      canvas.scrollLeft = Math.min(470, canvas.scrollWidth - canvas.clientWidth);
    }
  }, []);

  const peas = [
    [165, 216],
    [194, 208],
    [223, 217],
    [252, 207],
    [281, 215],
    [310, 208],
    [180, 195],
    [212, 190],
    [244, 192],
    [276, 193],
    [306, 196],
  ];

  return (
    <article className="respiro-card" aria-labelledby="respiro-title">
      <div className="card-head">
        <div>
          <p className="eyebrow">Live apparatus</p>
          <h3 id="respiro-title">Respirometer</h3>
        </div>
        <div className="card-head-meta">
          <span className={`live-badge ${running ? "" : "paused"}`}>
            <span className="live-dot" /> {running ? "Recording" : "Paused"}
          </span>
          <span className="temp-chip">{temperature} °C</span>
        </div>
      </div>

      <div className="respiro-canvas" ref={canvasRef}>
        <svg viewBox="0 0 920 390" role="img" aria-label="Animated respirometer: a test tube with germinating peas and KOH solution connected to a capillary manometer. As oxygen is consumed, the coloured fluid drop moves left.">
          <defs>
            <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#dcefeb" />
              <stop offset="100%" stopColor="#c7e3dd" />
            </linearGradient>
            <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity=".72" />
              <stop offset="45%" stopColor="#f4fbf9" stopOpacity=".25" />
              <stop offset="100%" stopColor="#b7d4ce" stopOpacity=".3" />
            </linearGradient>
            <linearGradient id="kohGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#59b8ab" />
              <stop offset="100%" stopColor="#16877c" />
            </linearGradient>
            <linearGradient id="dropGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d9776b" />
              <stop offset="50%" stopColor="#b4514b" />
              <stop offset="100%" stopColor="#8e3733" />
            </linearGradient>
            <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* water bath */}
          <rect x="16" y="54" width="888" height="318" rx="28" fill="url(#waterGrad)" />
          <path
            d="M20 96c40-8 70 8 110 0s70-8 110 0 70 8 110 0 70-8 110 0 70 8 110 0 70-8 110 0 70 8 110 0"
            fill="none"
            stroke="#a9d3ca"
            strokeWidth="3"
            opacity=".7"
          />
          <text x="42" y="82" className="svg-label-soft">
            Water bath
          </text>
          <text x="838" y="348" textAnchor="end" className="svg-label-soft">
            {temperature} °C
          </text>

          {/* test tube */}
          <rect x="118" y="108" width="244" height="228" rx="42" fill="url(#glassGrad)" stroke="#9cc6bf" strokeWidth="3" />
          <rect x="130" y="118" width="20" height="196" rx="10" fill="#ffffff" opacity=".55" />

          {/* KOH */}
          <path d="M126 250h228v42a42 42 0 0 1-42 42H168a42 42 0 0 1-42-42Z" fill="url(#kohGrad)" />
          <text x="240" y="298" textAnchor="middle" className="svg-label-light">
            KOH
          </text>
          <text x="240" y="322" textAnchor="middle" className="svg-label-light small">
            absorbs CO₂
          </text>

          {/* platform + peas */}
          <line x1="132" y1="242" x2="348" y2="242" stroke="#7fa8a0" strokeWidth="4" strokeLinecap="round" />
          {peas.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="12.5" fill={i % 3 === 0 ? "#5b9a5f" : i % 3 === 1 ? "#76ae62" : "#8bbd6b"} stroke="#3f7447" strokeWidth="1.6" />
          ))}
          <text x="240" y="158" textAnchor="middle" className="svg-label">
            Germinating peas
          </text>

          {/* stopper + capillary */}
          <rect x="356" y="146" width="30" height="152" rx="9" fill="#5f7373" />
          <rect x="384" y="211" width="482" height="14" rx="7" fill="#e8f2ef" stroke="#9cc6bf" strokeWidth="2.5" />
          <line x1="392" y1="218" x2="858" y2="218" stroke="#c3ddd7" strokeWidth="2" strokeDasharray="2 8" />

          {/* scale — 0 mm at the resting drop, 100 mm toward the chamber */}
          {Array.from({ length: 11 }, (_, i) => {
            const mm = i * 10;
            const x = 790 - mm * 3.3;
            return (
              <g key={mm}>
                <line x1={x} y1="182" x2={x} y2={mm % 20 === 0 ? 200 : 193} stroke="#7fa8a0" strokeWidth="2" />
                {mm % 20 === 0 ? (
                  <text x={x} y="172" textAnchor="middle" className="svg-label-soft small">
                    {mm}
                  </text>
                ) : null}
              </g>
            );
          })}
          <text x="830" y="156" textAnchor="middle" className="svg-label-soft small">
            mm
          </text>

          {/* fluid drop */}
          <g style={{ transform: `translateX(${dropX}px)`, transition: "transform 0.4s linear" }}>
            <ellipse cx="0" cy="218" rx="19" ry="10" fill="url(#dropGrad)" filter="url(#softGlow)" />
            <ellipse cx="-4" cy="215" rx="7" ry="3" fill="#ffffff" opacity=".4" />
          </g>

          {/* movement arrow */}
          <path d="M812 100h-96" stroke="#2b7f74" strokeWidth="3" strokeLinecap="round" />
          <path d="m724 92-14 8 14 8" fill="none" stroke="#2b7f74" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="814" y="90" textAnchor="end" className="svg-label">
            O₂ uptake pulls the drop left
          </text>

          {noO2 ? (
            <g>
              <rect x="612" y="300" width="250" height="44" rx="22" fill="#f8e9e7" stroke="#d9a39d" />
              <text x="737" y="329" textAnchor="middle" className="svg-label-warn">
                No O₂ uptake — anaerobic
              </text>
            </g>
          ) : null}
        </svg>
      </div>
      <p className="respiro-hint">Swipe the apparatus sideways to read the capillary scale.</p>

      <div className="respiro-controls">
        <button type="button" className="btn btn-dark" onClick={onToggle}>
          <span aria-hidden="true">{running ? "❚❚" : "▶"}</span> {running ? "Pause" : "Resume"}
        </button>
        <button type="button" className="btn btn-ghost" onClick={onReset}>
          Reset run
        </button>
        <div className="speed-toggle" role="group" aria-label="Simulation speed">
          {[1, 10, 30].map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={speed === option}
              className={speed === option ? "active" : ""}
              onClick={() => onSpeed(option)}
            >
              {option}×
            </button>
          ))}
        </div>
        <p className="respiro-readout">
          O₂ consumed <strong>{cumulative < 10 ? cumulative.toFixed(1) : cumulative.toFixed(0)} µL</strong>
          <span> · </span>
          {distance.toFixed(0)} mm
        </p>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Metric cards + chart                                                */
/* ------------------------------------------------------------------ */

function Sparkline({ values, color }: { values: number[]; color: string }) {
  if (!values.length) return null;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * 100;
    const y = 34 - ((v - min) / span) * 28;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  return (
    <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="sparkline" aria-hidden="true">
      <polygon points={`0,40 ${points.join(" ")} 100,40`} fill={color} opacity=".12" />
      <polyline points={points.join(" ")} fill="none" stroke={color} strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function MetricCards({ rates, samples }: { rates: Rates; samples: Sample[] }) {
  const metrics = [
    { key: "o2" as const, label: "O₂ uptake", value: rates.o2, unit: "µL min⁻¹", color: "#0d7c74" },
    { key: "co2" as const, label: "CO₂ produced", value: rates.co2, unit: "µL min⁻¹", color: "#c9853b" },
    { key: "atp" as const, label: "ATP synthesis", value: rates.atp, unit: "µmol min⁻¹", color: "#4d87c7" },
    { key: "heat" as const, label: "Heat released", value: rates.heat, unit: "mW", color: "#b4514b" },
  ];

  return (
    <div className="metric-grid">
      {metrics.map((m) => (
        <article key={m.key} className="metric-card" style={{ "--metric": m.color } as CSSProperties}>
          <span className="metric-label">{m.label}</span>
          <div className="metric-value">
            {m.value.toFixed(1)}
            <span>{m.unit}</span>
          </div>
          <Sparkline values={samples.map((s) => s[m.key])} color={m.color} />
        </article>
      ))}
    </div>
  );
}

export function LiveChart({ samples }: { samples: Sample[] }) {
  const width = 760;
  const height = 290;
  const pad = { left: 92, right: 22, top: 24, bottom: 46 };
  const data = samples.slice(-44);
  const yMax = Math.max(10, ...data.map((s) => Math.max(s.o2, s.co2) * 1.3));
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;

  const x = (i: number) => pad.left + (i / Math.max(1, data.length - 1)) * innerW;
  const y = (v: number) => pad.top + (1 - v / yMax) * innerH;

  const line = (key: "o2" | "co2") =>
    data.map((s, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(s[key]).toFixed(1)}`).join(" ");

  const area = `${line("o2")} L${x(data.length - 1)},${pad.top + innerH} L${x(0)},${pad.top + innerH} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <article className="chart-card" aria-labelledby="chart-title">
      <div className="card-head">
        <div>
          <p className="eyebrow">Live data</p>
          <h3 id="chart-title">Gas exchange over time</h3>
        </div>
        <div className="chart-legend">
          <span>
            <i style={{ background: "#0d7c74" }} /> O₂
          </span>
          <span>
            <i style={{ background: "#c9853b" }} /> CO₂
          </span>
        </div>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="live-chart" role="img" aria-label="Line chart of oxygen uptake and carbon dioxide production over simulated time.">
        <defs>
          <linearGradient id="o2fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d7c74" stopOpacity=".2" />
            <stop offset="100%" stopColor="#0d7c74" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => {
          const yy = pad.top + innerH * (1 - t);
          return (
            <g key={t}>
              <line x1={pad.left} y1={yy} x2={width - pad.right} y2={yy} stroke="#e4e0d4" strokeWidth="1.5" />
              <text x={pad.left - 12} y={yy + 8} textAnchor="end" className="chart-tick">
                {(yMax * t).toFixed(0)}
              </text>
            </g>
          );
        })}
        <path d={area} fill="url(#o2fill)" />
        <path d={line("o2")} fill="none" stroke="#0d7c74" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <path d={line("co2")} fill="none" stroke="#c9853b" strokeWidth="3" strokeDasharray="7 6" strokeLinejoin="round" strokeLinecap="round" />
        <text x={pad.left} y={height - 14} className="chart-tick">
          −{data.length} s
        </text>
        <text x={width - pad.right} y={height - 14} textAnchor="end" className="chart-tick">
          now
        </text>
        <text x={40} y={pad.top + innerH / 2} transform={`rotate(-90 40 ${pad.top + innerH / 2})`} textAnchor="middle" className="chart-tick">
          µL min⁻¹
        </text>
      </svg>
      <p className="chart-note">
        The water bath holds temperature constant. KOH absorbs CO₂, so the drop tracks O₂
        uptake directly — the principle behind the manometer.
      </p>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/* Mechanism spotlight                                                 */
/* ------------------------------------------------------------------ */

function CyanideIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="mechanism-svg">
      <circle cx="32" cy="32" r="25" fill="none" stroke="currentColor" strokeWidth="2" opacity=".25" />
      <path
        d="M14 38c4-12 11-18 18-18s14 6 18 18c-4 9-11 13-18 13s-14-4-18-13Z"
        fill="currentColor"
        opacity=".12"
        stroke="currentColor"
        strokeWidth="2.2"
      />
      <path d="M22 30c3-4 6-5 10-5s7 1 10 5M22 38c3 4 6 5 10 5s7-1 10-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="m20 20 24 24M44 20 20 44" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="32" cy="34" r="3" fill="currentColor" />
    </svg>
  );
}

function DnpIcon() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="mechanism-svg">
      <path d="M8 24h48M8 40h48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" opacity=".55" />
      <path d="M32 9v12M32 43v12" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M20 18c0 8 8 8 8 14s-8 6-8 14M44 18c0 8-8 8-8 14s8 6 8 14" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M14 49c3-4 6-4 9 0M41 49c3-4 6-4 9 0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="32" cy="32" r="3.4" fill="currentColor" />
    </svg>
  );
}

function MechanismSpotlight({
  settings,
  onChange,
}: {
  settings: LabSettings;
  onChange: (patch: Partial<LabSettings>) => void;
}) {
  const hl = settings.level === "HL";

  return (
    <div className="mechanism-spotlight" aria-labelledby="mechanism-title">
      <div className="mechanism-heading">
        <div>
          <p className="eyebrow">Mechanism spotlight</p>
          <h3 id="mechanism-title">What cyanide and DNP actually do</h3>
          <p>
            Both interfere with the electron transport chain, but at different points. Switch to
            HL and run each condition to see the effect on O₂, ATP and heat.
          </p>
        </div>
        <span className="level-chip">{hl ? "HL extensions unlocked" : "HL extension preview"}</span>
      </div>

      <div className="mechanism-grid">
        <article className={`mechanism-card mechanism-cyanide ${settings.condition === "cyanide" ? "active" : ""}`}>
          <div className="mechanism-icon">
            <CyanideIcon />
          </div>
          <div className="mechanism-copy">
            <span className="mechanism-tag">Complex IV inhibitor</span>
            <h4>Locks Complex IV.</h4>
            <p>
              Cyanide binds to cytochrome c oxidase, so electrons can no longer be passed to O₂.
              The proton gradient collapses, ATP synthesis stops and O₂ uptake falls. Glycolysis
              can still run, and fermentation may continue to release CO₂, but it yields only 2
              ATP per glucose.
            </p>
            <div className="mechanism-effects">
              <span>ETC stops</span>
              <span>ATP ↓</span>
              <span>O₂ uptake ↓</span>
            </div>
            <button
              type="button"
              className="mechanism-action"
              disabled={!hl}
              aria-pressed={settings.condition === "cyanide"}
              onClick={() => onChange({ condition: settings.condition === "cyanide" ? "aerobic" : "cyanide" })}
            >
              {!hl
                ? "Switch to HL to run"
                : settings.condition === "cyanide"
                  ? "Cyanide active · click to remove"
                  : "Run with cyanide →"}
            </button>
          </div>
        </article>

        <article className={`mechanism-card mechanism-dnp ${settings.condition === "dnp" ? "active" : ""}`}>
          <div className="mechanism-icon">
            <DnpIcon />
          </div>
          <div className="mechanism-copy">
            <span className="mechanism-tag">Proton uncoupler</span>
            <h4>Punctures the proton gradient.</h4>
            <p>
              DNP carries H⁺ across the inner mitochondrial membrane, bypassing ATP synthase. The
              gradient leaks, so the electron transport chain runs faster: O₂ uptake and heat
              release rise while ATP synthesis falls. Energy is lost as heat instead of being
              captured in ATP.
            </p>
            <div className="mechanism-effects">
              <span>H⁺ leak</span>
              <span>O₂ uptake ↑</span>
              <span>Heat ↑</span>
              <span>ATP ↓</span>
            </div>
            <button
              type="button"
              className="mechanism-action"
              disabled={!hl}
              aria-pressed={settings.condition === "dnp"}
              onClick={() => onChange({ condition: settings.condition === "dnp" ? "aerobic" : "dnp" })}
            >
              {!hl
                ? "Switch to HL to run"
                : settings.condition === "dnp"
                  ? "DNP active · click to remove"
                  : "Run with DNP →"}
            </button>
          </div>
        </article>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function LabSection({
  settings,
  rates,
  samples,
  cumulative,
  running,
  speed,
  onChange,
  onToggle,
  onReset,
  onSpeed,
  onRecord,
}: {
  settings: LabSettings;
  rates: Rates;
  samples: Sample[];
  cumulative: number;
  running: boolean;
  speed: number;
  onChange: (patch: Partial<LabSettings>) => void;
  onToggle: () => void;
  onReset: () => void;
  onSpeed: (speed: number) => void;
  onRecord: () => void;
}) {
  return (
    <section className="section lab-section" id="lab">
      <SectionHeading
        index="02"
        kicker="The lab bench"
        title="Set the conditions. Watch the data respond."
        blurb="You have mapped the theory — now test it. Every slider changes the model in real time. The respirometer measures O₂ uptake because KOH removes the CO₂ that is produced."
        aside={
          <span className="live-badge">
            <span className="live-dot" /> Live model
          </span>
        }
      />

      <div className="lab-grid">
        <ControlPanel settings={settings} onChange={onChange} />
        <div className="lab-main">
          <Respirometer
            rates={rates}
            temperature={settings.temperature}
            condition={settings.condition}
            cumulative={cumulative}
            running={running}
            speed={speed}
            onToggle={onToggle}
            onReset={onReset}
            onSpeed={onSpeed}
          />
          <MetricCards rates={rates} samples={samples} />
          <div className="record-strip">
            <div className="record-copy">
              <span className="record-icon" aria-hidden="true">＋</span>
              <div>
                <strong>Capture this run</strong>
                <p>Save the current rates to your data table, then repeat for a reliable mean.</p>
              </div>
            </div>
            <button type="button" className="btn btn-primary" onClick={onRecord}>
              Record this run <span aria-hidden="true">→</span>
            </button>
          </div>
          <LiveChart samples={samples} />
        </div>
      </div>

      <MechanismSpotlight settings={settings} onChange={onChange} />

      <div className="method-strip">
        <div className="method-step">
          <span>01</span>
          <p>
            <strong>KOH absorbs CO₂.</strong> Carbon dioxide dissolves into the alkali, so it no
            longer contributes to the gas volume.
          </p>
        </div>
        <div className="method-step">
          <span>02</span>
          <p>
            <strong>O₂ is removed.</strong> Respiring tissue uses oxygen, lowering the pressure
            inside the sealed tube.
          </p>
        </div>
        <div className="method-step">
          <span>03</span>
          <p>
            <strong>The drop moves.</strong> The pressure difference pulls the coloured fluid
            along the capillary; distance ∝ O₂ consumed.
          </p>
        </div>
      </div>

      <div className="atp-primer">
        <div className="atp-primer-item">
          <span>C1.2.1</span>
          <strong>ATP is the energy currency.</strong>
          <p>
            ATP transfers energy in small, usable packets. Hydrolysis to ADP + Pᵢ releases
            energy for cell work.
          </p>
        </div>
        <div className="atp-primer-item">
          <span>C1.2.2</span>
          <strong>ATP powers cell processes.</strong>
          <p>
            Active transport, protein synthesis, muscle contraction and DNA replication all
            depend on a continuous ATP supply.
          </p>
        </div>
        <div className="atp-primer-item">
          <span>C1.2.3</span>
          <strong>ATP is regenerated continuously.</strong>
          <p>
            Respiration reattaches Pᵢ to ADP. The simulation reports the rate of ATP synthesis,
            not a stored pool.
          </p>
        </div>
      </div>
    </section>
  );
}
