"use client";

import {
  CONDITIONS,
  ORGANISMS,
  SUBSTRATES,
  mean,
  settingsKey,
  stddev,
  trialKey,
  type LabSettings,
  type Rates,
  type Trial,
} from "@/lib/model";
import { SectionHeading } from "./site";

export function DataSection({
  settings,
  rates,
  trials,
  onRecord,
  onExport,
  onClear,
}: {
  settings: LabSettings;
  rates: Rates;
  trials: Trial[];
  onRecord: () => void;
  onExport: () => void;
  onClear: () => void;
}) {
  const matching = trials.filter((t) => trialKey(t) === settingsKey(settings));
  const atpValues = matching.map((t) => t.atp);
  const n = atpValues.length;
  const meanAtp = n ? mean(atpValues) : null;
  const sdAtp = n > 1 ? stddev(atpValues) : null;
  const rows = trials.slice(0, 8);

  const stats = [
    {
      label: "ATP per glucose",
      value: rates.atpPerGlucose === null ? "—" : `${rates.atpPerGlucose}`,
      unit: rates.atpPerGlucose === null ? "substrate-dependent" : "theoretical yield",
    },
    {
      label: "Respiratory quotient",
      value: rates.rq === null ? "—" : rates.rq.toFixed(2),
      unit: rates.rq === null ? "no O₂ uptake" : "CO₂ ÷ O₂",
    },
    {
      label: "Energy captured",
      value: `${rates.efficiency.toFixed(0)}%`,
      unit: "ATP ÷ total energy",
    },
    {
      label: "Mean ATP (current)",
      value: meanAtp === null ? "—" : meanAtp.toFixed(2),
      unit: n ? `n = ${n} · SD ${sdAtp === null ? "—" : sdAtp.toFixed(2)} µmol min⁻¹` : "no matching trials",
    },
  ];

  return (
    <section className="section data-section" id="data">
      <SectionHeading
        index="03"
        kicker="Data & internal assessment"
        title="Repeat. Average. Export."
        blurb="Every run you record at the lab bench lands here. Repeat under identical conditions, calculate a mean and standard deviation, and export the CSV for your IA graphs."
        aside={
          <button type="button" className="btn btn-primary" onClick={onRecord}>
            + Record trial
          </button>
        }
      />

      <div className="data-stats">
        {stats.map((s) => (
          <article key={s.label} className="data-stat">
            <span className="metric-label">{s.label}</span>
            <strong>{s.value}</strong>
            <span className="data-stat-unit">{s.unit}</span>
          </article>
        ))}
      </div>

      <div className="data-grid">
        <article className="trials-card">
          <div className="card-head">
            <div>
              <p className="eyebrow">Your dataset</p>
              <h3>Recorded trials</h3>
            </div>
            <span className="trial-count">{trials.length}</span>
          </div>

          {rows.length === 0 ? (
            <div className="table-empty">
              <span className="empty-mark" aria-hidden="true">
                ↗
              </span>
              <div>
                <strong>Your dataset is empty.</strong>
                <p>Set your conditions above, then record a trial to begin the table.</p>
              </div>
              <button type="button" className="btn btn-primary" onClick={onRecord}>
                Record your first trial
              </button>
            </div>
          ) : (
            <>
              <div className="table-scroll">
                <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Condition</th>
                    <th>Organism</th>
                    <th>Substrate</th>
                    <th>Temp</th>
                    <th>[S]</th>
                    <th>O₂</th>
                    <th>ATP</th>
                    <th>Heat</th>
                  </tr>
                  <tr className="units-row" aria-hidden="true">
                    <th />
                    <th />
                    <th />
                    <th />
                    <th>°C</th>
                    <th>%</th>
                    <th>µL min⁻¹</th>
                    <th>µmol min⁻¹</th>
                    <th>mW</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((t) => (
                    <tr key={t.id}>
                      <td className="trial-id">{t.id}</td>
                      <td>
                        <span
                          className="condition-badge"
                          style={{ "--badge": CONDITIONS[t.condition].color } as React.CSSProperties}
                        >
                          {CONDITIONS[t.condition].short}
                        </span>
                      </td>
                      <td>{ORGANISMS[t.organism].short}</td>
                      <td>{SUBSTRATES[t.substrate].label}</td>
                      <td>{t.temperature}</td>
                      <td>{t.concentration.toFixed(1)}</td>
                      <td>{t.o2.toFixed(1)}</td>
                      <td className="trial-atp">{t.atp.toFixed(2)}</td>
                      <td>{t.heat.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
                </table>
              </div>
              <p className="table-swipe">Swipe sideways to see every column →</p>
            </>
          )}

          <div className="table-actions">
            <button type="button" className="btn btn-ghost" onClick={onExport} disabled={!trials.length}>
              Export CSV
            </button>
            <button type="button" className="text-btn" onClick={onClear} disabled={!trials.length}>
              Clear table
            </button>
            <p className="table-note">Showing the latest {Math.min(8, trials.length)} of {trials.length} trials.</p>
          </div>
        </article>

        <aside className="ia-card">
          <div className="ia-intro">
            <p className="eyebrow">IA field notes</p>
            <h3>Make your data defensible</h3>
          </div>
          <ul className="ia-list">
            <li>
              <strong>Repeat.</strong> Run at least five trials per condition; report the mean
              and standard deviation.
            </li>
            <li>
              <strong>Control one variable.</strong> Change temperature, substrate or inhibitor —
              never several at once.
            </li>
            <li>
              <strong>Record the units.</strong> O₂ in µL min⁻¹, ATP in µmol min⁻¹, heat in mW.
            </li>
            <li>
              <strong>Explain the variation.</strong> The model adds ~3.5 % trial-to-trial noise
              to mimic measurement error.
            </li>
            <li>
              <strong>Look for the signature.</strong> An inhibitor changes the pattern; a
              temperature change scales everything together.
            </li>
          </ul>
          <div className="ia-current">
            <span>Current condition</span>
            <strong>
              {CONDITIONS[settings.condition].label} · {settings.temperature} °C ·{" "}
              {settings.concentration.toFixed(1)} % {SUBSTRATES[settings.substrate].label.toLowerCase()}
            </strong>
            <span>
              {n
                ? `${n} matching trial${n === 1 ? "" : "s"} · mean ATP ${meanAtp!.toFixed(2)} ± ${
                    sdAtp === null ? "—" : sdAtp.toFixed(2)
                  } µmol min⁻¹`
                : "No matching trials yet."}
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
