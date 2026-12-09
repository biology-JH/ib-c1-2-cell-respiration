import type { LabSettings, Level } from "./model";

export interface Stage {
  id: "glycolysis" | "link" | "krebs" | "etc";
  name: string;
  kicker: string;
  location: string;
  code: string;
  color: string;
  soft: string;
  summary: string;
  slPoints: string[];
  hlPoints: string[];
  inputs: string[];
  outputs: string[];
  yieldLine: string;
  tip: string;
}

export const STAGES: Stage[] = [
  {
    id: "glycolysis",
    name: "Glycolysis",
    kicker: "Stage 01",
    location: "Cytosol",
    code: "C1.2.8 · HL",
    color: "#d99a2b",
    soft: "#fbf2df",
    summary:
      "Glucose is split into two pyruvate molecules, releasing a small amount of ATP and reduced NAD. No oxygen is needed.",
    slPoints: [
      "Glucose (6C) is broken into two pyruvate (3C) molecules in the cytosol.",
      "It happens with or without oxygen — glycolysis is the shared first stage of both pathways.",
      "Net gain: 2 ATP and 2 NADH per glucose.",
    ],
    hlPoints: [
      "Phosphorylation: glucose is phosphorylated using 2 ATP, forming fructose-1,6-bisphosphate.",
      "Lysis: the 6C sugar is split into two 3C triose phosphate molecules.",
      "Oxidation: 2 NAD⁺ accept hydrogen and become 2 NADH; the triose is oxidized.",
      "ATP formation: 4 ATP are produced by substrate-level phosphorylation, so the net yield is 2 ATP.",
      "Each step is catalysed by a different enzyme.",
    ],
    inputs: ["Glucose", "2 ATP (investment)", "2 NAD⁺", "4 ADP + 4 Pᵢ"],
    outputs: ["2 pyruvate", "2 ATP (net)", "2 NADH"],
    yieldLine: "2 ATP + 2 NADH per glucose",
    tip:
      "A favourite SL question: where does glycolysis happen, and why can it continue without oxygen? Answer: in the cytosol, because it needs no O₂ and regenerates NAD⁺ by fermentation.",
  },
  {
    id: "link",
    name: "Link reaction",
    kicker: "Stage 02",
    location: "Mitochondrial matrix",
    code: "C1.2.11 · HL",
    color: "#cf6b5e",
    soft: "#fbebe8",
    summary:
      "Pyruvate enters the mitochondrion, loses CO₂ and is oxidized. The remaining 2C acetyl group is carried by coenzyme A into the Krebs cycle.",
    slPoints: [
      "Pyruvate moves from the cytosol into the mitochondrial matrix.",
      "It is oxidized and decarboxylated — CO₂ is released.",
      "The remaining 2C acetyl group is picked up by coenzyme A.",
    ],
    hlPoints: [
      "Pyruvate (3C) is decarboxylated: one CO₂ is removed.",
      "It is oxidized at the same time: NAD⁺ → NADH.",
      "The remaining acetyl group (2C) is transferred to coenzyme A, forming acetyl-CoA.",
      "Per glucose, two pyruvate molecules give 2 acetyl-CoA, 2 CO₂ and 2 NADH.",
      "Lipids and carbohydrates are both metabolized to 2C acetyl groups, which enter the Krebs cycle via acetyl-CoA.",
    ],
    inputs: ["2 pyruvate", "2 coenzyme A", "2 NAD⁺"],
    outputs: ["2 acetyl-CoA", "2 CO₂", "2 NADH"],
    yieldLine: "2 NADH + 2 CO₂ per glucose",
    tip:
      "The link reaction happens twice per glucose. Its job is to convert the 3C product of glycolysis into the 2C fuel of the Krebs cycle.",
  },
  {
    id: "krebs",
    name: "Krebs cycle",
    kicker: "Stage 03",
    location: "Mitochondrial matrix",
    code: "C1.2.12 · HL",
    color: "#4f9a6c",
    soft: "#e9f5ed",
    summary:
      "Acetyl groups are oxidized in a cycle, releasing CO₂ and transferring hydrogen to NAD⁺ and FAD. A little ATP is made directly.",
    slPoints: [
      "Acetyl-CoA enters a cycle in the mitochondrial matrix.",
      "Carbon leaves as CO₂; hydrogen is removed by NAD⁺ and FAD.",
      "A small amount of ATP is made directly.",
    ],
    hlPoints: [
      "The 2C acetyl group joins oxaloacetate (4C) to form citrate (6C).",
      "The cycle regenerates oxaloacetate through four oxidations and two decarboxylations per turn.",
      "Per turn: 3 NADH, 1 FADH₂, 1 ATP and 2 CO₂.",
      "Per glucose (two turns): 6 NADH, 2 FADH₂, 2 ATP and 4 CO₂.",
      "The oxidations are dehydrogenations: hydrogen, with its electron, is removed from the substrate.",
    ],
    inputs: ["2 acetyl-CoA", "6 NAD⁺", "2 FAD", "2 ADP + 2 Pᵢ"],
    outputs: ["4 CO₂", "6 NADH", "2 FADH₂", "2 ATP"],
    yieldLine: "6 NADH + 2 FADH₂ + 2 ATP per glucose",
    tip:
      "You only need to name citrate (6C) and oxaloacetate (4C). Remember the per-turn tally: 2 CO₂, 3 NADH, 1 FADH₂, 1 ATP.",
  },
  {
    id: "etc",
    name: "ETC & chemiosmosis",
    kicker: "Stage 04",
    location: "Inner mitochondrial membrane",
    code: "C1.2.13–16 · HL",
    color: "#4d87c7",
    soft: "#e9f1fa",
    summary:
      "Electrons from NADH and FADH₂ flow along carriers in the inner membrane. Their energy pumps H⁺, and the returning protons drive ATP synthase. Oxygen is the final electron acceptor.",
    slPoints: [
      "NADH and FADH₂ deliver electrons to the inner membrane.",
      "Electrons pass along a chain of carriers; energy is used to pump H⁺.",
      "H⁺ flows back through ATP synthase, making most of the ATP.",
      "O₂ is the final electron acceptor and forms water.",
    ],
    hlPoints: [
      "Reduced NAD transfers a pair of electrons to the first carrier; NAD⁺ is regenerated.",
      "Energy from electron flow pumps H⁺ from the matrix into the intermembrane space.",
      "This creates a proton gradient: more H⁺ outside the matrix than inside.",
      "H⁺ flows back through ATP synthase; the energy released phosphorylates ADP → ATP (chemiosmosis).",
      "O₂ accepts electrons and H⁺ at the end of the chain, producing metabolic water.",
      "The ETC makes about 26–28 ATP; total aerobic yield is about 30 ATP per glucose.",
    ],
    inputs: ["NADH + FADH₂", "O₂", "ADP + Pᵢ"],
    outputs: ["NAD⁺ + FAD", "H₂O", "ATP"],
    yieldLine: "≈ 26–28 ATP, plus metabolic water",
    tip:
      "If O₂ is missing, electrons have nowhere to go, the chain backs up and chemiosmosis stops. That is why aerobic respiration needs oxygen — not as a fuel, but as the terminal electron acceptor.",
  },
];

export const ANAEROBIC_ROUTES = [
  {
    id: "yeast",
    organism: "Baker's yeast",
    tag: "C1.2.10",
    color: "#c9853b",
    equation: "Pyruvate → ethanal → ethanol + CO₂",
    points: [
      "Pyruvate is decarboxylated to ethanal, releasing CO₂.",
      "Ethanal is reduced to ethanol, and NAD⁺ is regenerated.",
      "Net yield: 2 ATP per glucose.",
      "Humans exploit this in brewing and baking — CO₂ makes dough rise.",
    ],
  },
  {
    id: "muscle",
    organism: "Human skeletal muscle",
    tag: "C1.2.9",
    color: "#b4514b",
    equation: "Pyruvate + NADH → lactate + NAD⁺",
    points: [
      "Pyruvate is reduced directly to lactate.",
      "No CO₂ is released in this step.",
      "NAD⁺ is regenerated so glycolysis can continue.",
      "Net yield: 2 ATP per glucose; lactate builds up during vigorous exercise.",
    ],
  },
];

export interface QuizQuestion {
  id: number;
  level: Level;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
}

export const QUIZ: QuizQuestion[] = [
  {
    id: 1,
    level: "SL",
    prompt:
      "A respirometer contains germinating peas and a small volume of KOH. Why does the coloured fluid move along the capillary?",
    options: [
      "O₂ is produced by the peas and pushes the fluid along.",
      "CO₂ is absorbed by KOH, so the fall in gas volume measures O₂ uptake.",
      "KOH reacts with O₂, removing it from the chamber.",
      "The fluid moves because the peas release heat into the tube.",
    ],
    answer: 1,
    explanation:
      "KOH absorbs the CO₂ produced. The remaining change in gas volume is therefore due to O₂ being used, and the fluid moves toward the chamber as pressure falls. Heat is controlled by the water bath and does not drive the manometer.",
  },
  {
    id: 2,
    level: "SL",
    prompt:
      "Which comparison of aerobic and anaerobic respiration in human muscle is correct?",
    options: [
      "Aerobic: about 30 ATP per glucose, in mitochondria; anaerobic: 2 ATP, lactate produced.",
      "Aerobic: 2 ATP per glucose; anaerobic: about 30 ATP, CO₂ and water produced.",
      "Both produce the same ATP yield; only the location differs.",
      "Anaerobic respiration produces ethanol and CO₂ in human muscle.",
    ],
    answer: 0,
    explanation:
      "Aerobic respiration uses O₂ and mitochondria and yields about 30 ATP per glucose, ending with CO₂ and water. Anaerobic respiration in humans yields 2 ATP per glucose and converts pyruvate to lactate to regenerate NAD⁺.",
  },
  {
    id: 3,
    level: "HL",
    prompt: "What is the net yield of glycolysis per molecule of glucose?",
    options: [
      "2 pyruvate, 4 ATP and 2 NADH",
      "2 pyruvate, 2 ATP and 2 NADH",
      "1 pyruvate, 2 ATP and 1 NADH",
      "2 acetyl-CoA, 2 ATP and 2 CO₂",
    ],
    answer: 1,
    explanation:
      "Two ATP are used in phosphorylation and four are formed, so the net gain is 2 ATP. Two NAD⁺ are reduced to NADH, and the 6C glucose is split into two 3C pyruvate molecules.",
  },
  {
    id: 4,
    level: "HL",
    prompt:
      "Cyanide binds to cytochrome c oxidase (Complex IV) in the electron transport chain. What is the immediate consequence?",
    options: [
      "Electrons cannot be passed to O₂, so the ETC stops and ATP synthesis falls sharply.",
      "The Krebs cycle speeds up because more NADH is needed.",
      "ATP synthase is blocked directly, but the ETC continues normally.",
      "O₂ consumption increases because the cell tries to compensate.",
    ],
    answer: 0,
    explanation:
      "Cytochrome c oxidase normally passes electrons to O₂. If it is blocked, electrons cannot leave the chain, the proton gradient collapses and chemiosmosis stops. O₂ uptake falls rather than rises.",
  },
  {
    id: 5,
    level: "HL",
    prompt:
      "DNP carries H⁺ across the inner mitochondrial membrane. Which pattern would you expect?",
    options: [
      "O₂ uptake falls, ATP rises and heat falls.",
      "O₂ uptake rises, ATP falls and heat rises.",
      "O₂ uptake stops completely and CO₂ production stops.",
      "ATP stays the same because substrate-level phosphorylation compensates fully.",
    ],
    answer: 1,
    explanation:
      "DNP short-circuits the proton gradient, so ATP synthase makes less ATP. The ETC continues — and speeds up — but the energy is released as heat. O₂ consumption therefore rises while ATP yield falls.",
  },
];

export type MysteryId = "normal" | "anaerobic" | "cyanide" | "dnp" | "cold" | "starved";

export const MYSTERY_OPTIONS: { id: MysteryId; label: string; hint: string }[] = [
  { id: "normal", label: "Normal aerobic", hint: "Nothing is inhibiting the pathway." },
  { id: "anaerobic", label: "Anaerobic (no O₂)", hint: "Fermentation keeps glycolysis going." },
  { id: "cyanide", label: "Cyanide", hint: "Complex IV is blocked." },
  { id: "dnp", label: "DNP uncoupler", hint: "The proton gradient leaks." },
  { id: "cold", label: "Cold shock (10 °C)", hint: "All rates fall together." },
  { id: "starved", label: "Substrate depletion", hint: "Very little fuel is available." },
];

export interface MysteryScenario {
  id: MysteryId;
  settings: LabSettings;
  reveal: string;
  clue: string;
}

const base: LabSettings = {
  level: "HL",
  temperature: 25,
  concentration: 5,
  organism: "peas",
  substrate: "glucose",
  condition: "aerobic",
};

export const MYSTERIES: MysteryScenario[] = [
  {
    id: "normal",
    settings: { ...base },
    reveal:
      "This is the control. All four readouts sit close to the aerobic baseline — a useful reminder of what 'normal' looks like before you diagnose a treatment.",
    clue: "All four bars are near 100%.",
  },
  {
    id: "anaerobic",
    settings: { ...base, organism: "yeast", condition: "anaerobic" },
    reveal:
      "O₂ uptake is zero and ATP collapses, but CO₂ continues: fermentation. Yeast converts pyruvate to ethanol + CO₂, regenerating NAD⁺ so glycolysis can keep going. In human muscle the end product would be lactate instead.",
    clue: "O₂ = 0, ATP very low, but CO₂ is still produced.",
  },
  {
    id: "cyanide",
    settings: { ...base, condition: "cyanide" },
    reveal:
      "Cyanide blocks cytochrome c oxidase (Complex IV), so electrons cannot reach O₂. O₂ uptake collapses and ATP falls to the glycolytic minimum, but CO₂ keeps coming from fermentation as glycolysis regenerates NAD⁺.",
    clue: "O₂ uptake is almost zero and ATP is very low, yet CO₂ is still produced.",
  },
  {
    id: "dnp",
    settings: { ...base, condition: "dnp" },
    reveal:
      "O₂ uptake rises above baseline while ATP falls and heat climbs. DNP uncouples the proton gradient from ATP synthase: the ETC runs faster, but the energy is lost as heat instead of being captured in ATP.",
    clue: "O₂ is above 100%, ATP is far below 100%, and heat is the highest of all.",
  },
  {
    id: "cold",
    settings: { ...base, temperature: 10 },
    reveal:
      "All four readouts fall together, with no change in the RQ. This is a temperature effect: lower kinetic energy means fewer successful enzyme–substrate collisions. It is not an inhibitor.",
    clue: "Every bar drops by roughly the same proportion.",
  },
  {
    id: "starved",
    settings: { ...base, concentration: 0.25 },
    reveal:
      "Everything falls together in proportion. Low substrate limits the whole pathway rather than blocking one specific step — compare this with cyanide, where O₂ falls but CO₂ continues from fermentation.",
    clue: "All four bars are low, but the RQ is still normal.",
  },
];
