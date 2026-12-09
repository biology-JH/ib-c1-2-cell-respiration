/**
 * C1.2 Cell Respiration — simulation engine
 *
 * A deliberately transparent teaching model, not a research-grade
 * biochemical simulation. Rates are scaled so that a 5 % glucose
 * substrate at 25 °C with germinating peas gives roughly 37 µL O₂ min⁻¹
 * — a realistic bench-respirometer reading.
 */

export type Level = "SL" | "HL";
export type Organism = "peas" | "yeast";
export type SubstrateId = "glucose" | "lipid" | "protein";
export type Condition = "aerobic" | "anaerobic" | "cyanide" | "dnp";

export interface LabSettings {
  level: Level;
  temperature: number;
  concentration: number;
  organism: Organism;
  substrate: SubstrateId;
  condition: Condition;
}

export interface Flux {
  glycolysis: number;
  link: number;
  krebs: number;
  etc: number;
}

export interface Rates {
  o2: number; // µL min⁻¹
  co2: number; // µL min⁻¹
  atp: number; // µmol min⁻¹
  heat: number; // mW
  substrateUse: number; // mg min⁻¹
  efficiency: number; // %
  rq: number | null;
  atpPerGlucose: number | null;
  flux: Flux;
  warnings: string[];
}

export interface Sample {
  t: number;
  o2: number;
  co2: number;
  atp: number;
  heat: number;
}

export interface Trial {
  id: number;
  at: string;
  level: Level;
  organism: Organism;
  substrate: SubstrateId;
  condition: Condition;
  temperature: number;
  concentration: number;
  o2: number;
  co2: number;
  atp: number;
  heat: number;
}

export const BASE_MASS = 0.05; // mg substrate min⁻¹ at reference conditions

export const ORGANISMS: Record<
  Organism,
  { label: string; short: string; factor: number; blurb: string }
> = {
  peas: {
    label: "Germinating peas",
    short: "Peas",
    factor: 1,
    blurb:
      "Mobilising starch for growth — a classic respirometer subject with a steady, high O₂ demand.",
  },
  yeast: {
    label: "Baker's yeast",
    short: "Yeast",
    factor: 0.82,
    blurb:
      "A facultative anaerobe: it respires aerobically when O₂ is present and ferments sugar to ethanol when it is not.",
  },
};

export const SUBSTRATES: Record<
  SubstrateId,
  {
    label: string;
    formula: string;
    color: string;
    o2PerMg: number; // µL mg⁻¹
    co2PerMg: number; // µL mg⁻¹
    atpPerMg: number; // µmol mg⁻¹
    energyJPerMg: number; // J mg⁻¹
    rq: number;
    blurb: string;
  }
> = {
  glucose: {
    label: "Glucose",
    formula: "C₆H₁₂O₆",
    color: "#0d7c74",
    o2PerMg: 747,
    co2PerMg: 747,
    atpPerMg: 167,
    energyJPerMg: 15.6,
    rq: 1,
    blurb:
      "The default respiratory substrate. Glycolysis, the link reaction and the Krebs cycle all accept carbohydrate.",
  },
  lipid: {
    label: "Lipid",
    formula: "fatty acids",
    color: "#c9853b",
    o2PerMg: 2010,
    co2PerMg: 1410,
    atpPerMg: 414,
    energyJPerMg: 38.9,
    rq: 0.7,
    blurb:
      "More oxidisable hydrogen and carbon and less oxygen per gram, so lipids yield more ATP per gram — but need more O₂ and cannot be fermented.",
  },
  protein: {
    label: "Protein",
    formula: "amino acids",
    color: "#7b6bb0",
    o2PerMg: 1000,
    co2PerMg: 800,
    atpPerMg: 200,
    energyJPerMg: 17,
    rq: 0.8,
    blurb:
      "Amino acids enter the pathway at several points. Intermediate ATP yield and an RQ around 0.8.",
  },
};

export const CONDITIONS: Record<
  Condition,
  {
    label: string;
    short: string;
    color: string;
    hl: boolean;
    blurb: string;
  }
> = {
  aerobic: {
    label: "Aerobic",
    short: "Aerobic",
    color: "#0d7c74",
    hl: false,
    blurb: "O₂ available — the electron transport chain and chemiosmosis run at full capacity.",
  },
  anaerobic: {
    label: "Anaerobic",
    short: "Anaerobic",
    color: "#b7792f",
    hl: false,
    blurb: "No O₂ — oxidative phosphorylation stops; only glycolysis and fermentation continue.",
  },
  cyanide: {
    label: "Cyanide",
    short: "Cyanide",
    color: "#b4514b",
    hl: true,
    blurb: "Blocks cytochrome c oxidase (Complex IV), so electrons cannot reach O₂.",
  },
  dnp: {
    label: "DNP",
    short: "DNP",
    color: "#8a5aa8",
    hl: true,
    blurb: "An uncoupler: it carries H⁺ across the inner membrane, short-circuiting chemiosmosis.",
  },
};

/** Q₁₀ ≈ 2 up to about 38 °C, then enzyme denaturation. */
export function temperatureFactor(t: number): number {
  if (t <= 38) return Math.pow(2, (t - 25) / 10);
  const peak = Math.pow(2, 1.3);
  return peak * Math.exp(-Math.pow((t - 38) / 5.2, 2));
}

/** Michaelis–Menten uptake, normalised to 5 % substrate = 1.0. */
export function concentrationFactor(c: number): number {
  const km = 1.6;
  const ref = 5;
  if (c <= 0) return 0;
  return c / (km + c) / (ref / (km + ref));
}

export function calculateRates(settings: LabSettings): Rates {
  const substrate = SUBSTRATES[settings.substrate];
  const temp = temperatureFactor(settings.temperature);
  const conc = concentrationFactor(settings.concentration);
  const organism = ORGANISMS[settings.organism].factor;

  let mass = BASE_MASS * temp * conc * organism;
  let o2Factor = 1;
  let atpFactor = 1;
  let co2Factor = 1;
  let flux: Flux = {
    glycolysis: settings.substrate === "glucose" ? 1 : 0,
    link: 1,
    krebs: 1,
    etc: 1,
  };
  const warnings: string[] = [];
  const fermenting = settings.condition === "anaerobic" || settings.condition === "cyanide";

  if (settings.condition === "anaerobic") {
    mass *= settings.organism === "yeast" ? 0.9 : 0.55;
    o2Factor = 0;
    atpFactor = 2 / 30;
    co2Factor = 2 / 6;
    flux = { glycolysis: 1, link: 0, krebs: 0, etc: 0 };
    warnings.push(
      "No O₂: the ETC cannot run, so ATP comes only from glycolysis (net 2 ATP per glucose) plus fermentation to regenerate NAD⁺.",
    );
  } else if (settings.condition === "cyanide") {
    mass *= settings.organism === "yeast" ? 0.75 : 0.5;
    o2Factor = 0.02;
    atpFactor = 2 / 30;
    co2Factor = 2 / 6;
    flux = { glycolysis: 1, link: 0, krebs: 0, etc: 0.02 };
    warnings.push(
      "Cyanide blocks cytochrome c oxidase, so electrons pile up at Complex IV. O₂ uptake collapses, the proton gradient fails and the cell falls back on fermentation.",
    );
  } else if (settings.condition === "dnp") {
    mass *= 1.2;
    o2Factor = 1.45;
    atpFactor = 4 / 30;
    co2Factor = 1.05;
    flux = { glycolysis: 1, link: 0.9, krebs: 0.95, etc: 1.3 };
    warnings.push(
      "DNP uncouples the proton gradient from ATP synthase. The ETC runs faster (more O₂ used), but most energy is released as heat instead of being captured as ATP.",
    );
  }

  if (fermenting && settings.substrate !== "glucose") {
    mass *= 0.02;
    warnings.push(
      "Anaerobic pathways need carbohydrate. Fatty acids are broken down to 2C acetyl groups and enter the Krebs cycle, so this condition yields almost no ATP (C1.2.17).",
    );
  }

  if (settings.concentration <= 0.1) {
    warnings.push("No respiratory substrate is available, so the rate falls to zero.");
  }
  if (settings.temperature > 45) {
    warnings.push(
      "Above about 40 °C the enzymes of respiration denature. The rate falls sharply even though molecules are moving faster.",
    );
  } else if (settings.temperature < 8) {
    warnings.push("At low temperature, molecules have less kinetic energy, so enzyme-controlled reactions slow down.");
  }

  const o2 = mass * substrate.o2PerMg * o2Factor;
  const co2 = mass * substrate.co2PerMg * co2Factor;
  const atp = mass * substrate.atpPerMg * atpFactor;
  const totalPower = mass * substrate.energyJPerMg * (1000 / 60); // mW
  const atpPower = (atp * 30.5) / 60; // mW (30.5 kJ mol⁻¹ ATP)
  const heat = Math.max(0, totalPower - atpPower);
  const efficiency = totalPower > 0 ? (atpPower / totalPower) * 100 : 0;
  const rq = o2 > 0.05 ? co2 / o2 : null;
  const atpPerGlucose =
    settings.substrate === "glucose"
      ? settings.condition === "aerobic"
        ? 30
        : settings.condition === "dnp"
          ? 4
          : 2
      : null;

  return {
    o2,
    co2,
    atp,
    heat,
    substrateUse: mass,
    efficiency,
    rq,
    atpPerGlucose,
    flux,
    warnings,
  };
}

function gaussian(): number {
  let u = 0;
  let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/** Add ~3.5 % trial-to-trial variation, as a real bench measurement would. */
export function perturbRates(rates: Rates, pct = 0.035): Rates {
  const factor = () => Math.max(0.2, 1 + gaussian() * pct);
  const o2 = rates.o2 * factor();
  const co2 = rates.co2 * factor();
  const atp = rates.atp * factor();
  const heat = rates.heat * factor();
  const totalPower = heat + (atp * 30.5) / 60;
  return {
    ...rates,
    o2,
    co2,
    atp,
    heat,
    efficiency: totalPower > 0 ? ((atp * 30.5) / 60 / totalPower) * 100 : 0,
    rq: o2 > 0.05 ? co2 / o2 : null,
  };
}

export function makeTrial(settings: LabSettings, rates: Rates, id: number): Trial {
  const measured = perturbRates(rates);
  return {
    id,
    at: new Date().toISOString(),
    level: settings.level,
    organism: settings.organism,
    substrate: settings.substrate,
    condition: settings.condition,
    temperature: settings.temperature,
    concentration: settings.concentration,
    o2: measured.o2,
    co2: measured.co2,
    atp: measured.atp,
    heat: measured.heat,
  };
}

export function trialKey(t: Pick<Trial, "organism" | "substrate" | "condition" | "temperature" | "concentration">): string {
  return [t.organism, t.substrate, t.condition, t.temperature, t.concentration.toFixed(1)].join("|");
}

export function settingsKey(s: LabSettings): string {
  return trialKey(s);
}

export function mean(values: number[]): number {
  if (!values.length) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function stddev(values: number[]): number {
  if (values.length < 2) return 0;
  const m = mean(values);
  const variance = values.reduce((a, b) => a + (b - m) ** 2, 0) / (values.length - 1);
  return Math.sqrt(variance);
}

export function initialSamples(rates: Rates, count = 44): Sample[] {
  return Array.from({ length: count }, (_, i) => {
    const phase = (i / count) * Math.PI * 3;
    const wobble = 1 + 0.025 * Math.sin(phase) + 0.012 * Math.cos(phase * 2.3);
    return {
      t: i - count + 1,
      o2: rates.o2 * wobble,
      co2: rates.co2 * (1 + 0.02 * Math.sin(phase + 0.8)),
      atp: rates.atp * (1 + 0.02 * Math.cos(phase + 0.4)),
      heat: rates.heat * (1 + 0.015 * Math.sin(phase + 1.6)),
    };
  });
}

export function formatNumber(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return "—";
  return value.toFixed(digits);
}

export function conditionSummary(settings: LabSettings): string {
  if (settings.condition === "aerobic") return "Aerobic · O₂ available";
  if (settings.condition === "anaerobic") return "Anaerobic · no O₂";
  if (settings.condition === "cyanide") return "Cyanide · Complex IV blocked";
  return "DNP · uncoupled";
}
