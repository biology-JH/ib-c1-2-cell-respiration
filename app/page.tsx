"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DataSection } from "@/components/data";
import { MysteryChallenge, Quiz } from "@/components/challenge";
import { LabSection } from "@/components/lab";
import { PlenarySection, StarterSection } from "@/components/lesson";
import { PathwaySection } from "@/components/pathway";
import { Hero, SiteFooter, SiteHeader } from "@/components/site";
import {
  calculateRates,
  initialSamples,
  makeTrial,
  type LabSettings,
  type Level,
  type Sample,
  type Trial,
} from "@/lib/model";

const INITIAL: LabSettings = {
  level: "SL",
  temperature: 25,
  concentration: 5,
  organism: "peas",
  substrate: "glucose",
  condition: "aerobic",
};

const MAX_O2 = 800;
const TICK_MS = 700;

export default function Page() {
  const [level, setLevel] = useState<Level>("SL");
  const [settings, setSettings] = useState<LabSettings>(INITIAL);
  const [running, setRunning] = useState(true);
  const [speed, setSpeed] = useState(10);
  const [cumulative, setCumulative] = useState(0);
  const [samples, setSamples] = useState<Sample[]>(() =>
    initialSamples(calculateRates(INITIAL)),
  );
  const [trials, setTrials] = useState<Trial[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const trialId = useRef(1);

  const rates = useMemo(() => calculateRates(settings), [settings]);

  function changeLevel(next: Level) {
    setLevel(next);
    setSettings((s) => ({
      ...s,
      level: next,
      condition:
        next === "SL" && (s.condition === "cyanide" || s.condition === "dnp")
          ? "aerobic"
          : s.condition,
    }));
  }

  function updateSettings(patch: Partial<LabSettings>) {
    setSettings((s) => ({ ...s, ...patch }));
  }

  // Every condition change starts a fresh manometer run.
  useEffect(() => {
    setCumulative(0);
    setSamples(initialSamples(calculateRates(settings)));
  }, [settings]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setCumulative((c) => Math.min(MAX_O2, c + (rates.o2 / 60) * (TICK_MS / 1000) * speed));
      setSamples((prev) => {
        const last = prev[prev.length - 1];
        const jitter = (base: number, amount = 0.02) =>
          Math.max(0, base * (1 + (Math.random() - 0.5) * amount));
        return [
          ...prev.slice(-43),
          {
            t: last.t + 1,
            o2: jitter(rates.o2),
            co2: jitter(rates.co2),
            atp: jitter(rates.atp),
            heat: jitter(rates.heat),
          },
        ];
      });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [running, speed, rates]);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  function recordTrial() {
    const trial = makeTrial(settings, rates, trialId.current);
    trialId.current += 1;
    setTrials((prev) => [trial, ...prev]);
    setToast(
      `Trial ${trial.id} recorded · O₂ ${trial.o2.toFixed(1)} µL min⁻¹ · ATP ${trial.atp.toFixed(2)} µmol min⁻¹`,
    );
  }

  function exportCsv() {
    const header = [
      "trial",
      "recorded_at",
      "level",
      "organism",
      "substrate",
      "condition",
      "temperature_C",
      "substrate_pct",
      "O2_uL_min",
      "CO2_uL_min",
      "ATP_umol_min",
      "heat_mW",
    ];
    const lines = trials.map((t) =>
      [
        t.id,
        t.at,
        t.level,
        t.organism,
        t.substrate,
        t.condition,
        t.temperature,
        t.concentration.toFixed(1),
        t.o2.toFixed(3),
        t.co2.toFixed(3),
        t.atp.toFixed(3),
        t.heat.toFixed(3),
      ].join(","),
    );
    const blob = new Blob([[header.join(","), ...lines].join("\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "c1-2-cell-respiration-trials.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setToast("CSV downloaded — ready for your IA graphs.");
  }

  function clearTrials() {
    if (window.confirm("Clear all recorded trials? This cannot be undone.")) {
      setTrials([]);
      setToast("Trial table cleared.");
    }
  }

  return (
    <div className="page-shell">
      <SiteHeader level={level} onLevelChange={changeLevel} />
      <main>
        <Hero level={level} />
        <StarterSection />
        <PathwaySection level={level} />
        <LabSection
          settings={settings}
          rates={rates}
          samples={samples}
          cumulative={cumulative}
          running={running}
          speed={speed}
          onChange={updateSettings}
          onToggle={() => setRunning((r) => !r)}
          onReset={() => {
            setCumulative(0);
            setSamples(initialSamples(rates));
          }}
          onSpeed={setSpeed}
          onRecord={recordTrial}
        />
        <DataSection
          settings={settings}
          rates={rates}
          trials={trials}
          onRecord={recordTrial}
          onExport={exportCsv}
          onClear={clearTrials}
        />
        <MysteryChallenge />
        <Quiz />
        <PlenarySection />
      </main>
      <SiteFooter />
      {toast ? (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      ) : null}
    </div>
  );
}
