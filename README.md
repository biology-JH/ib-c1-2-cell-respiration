# C1.2 Cell Respiration — an interactive IB Biology lab

A bench-side simulation of **IB Diploma Programme Biology Topic C1.2 Cell Respiration**, written for the guide's first assessment in **2025**. The lesson follows a deliberate arc: a starter with learning objectives, a pathway map, a live respirometer experiment, data and IA work, practice, a quiz and a plenary exit ticket.

Students set the temperature, substrate and organism, watch a KOH respirometer measure oxygen uptake, follow carbon through the mitochondrial pathway map, record repeats, export a CSV and diagnose hidden respiratory conditions. The header is a fluorescence micrograph of Indian Muntjac fibroblast cells, chosen for its striking actin, mitochondrial and nuclear signal.

Built for **SL and HL**. SL students get the core ideas (ATP, aerobic versus anaerobic respiration, lactate versus ethanol, substrate comparisons and respirometry). HL students unlock glycolysis, the link reaction, the Krebs cycle, the electron transport chain, proton pumping, chemiosmosis and the terminal role of oxygen.

![C1.2 Cell Respiration preview](docs/preview.png)

## Run it locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. A production build is `npm run build`, then `npm start`.

The project has no environment variables, database or external API. It is a static Next.js page; all simulation logic runs in the browser.

## What is in the simulation

| Area | What students do |
| --- | --- |
| **Starter and objectives** | Three What / Why / How cards frame the lesson, a 60-second warm-up reveals prior knowledge, and a seven-stop route previews the whole sequence. |
| **Header** | A full-width microscopy banner with the lesson route, the big question, ATP/stage/variable stats and the image credit. |
| **Respirometer** | Germinating peas or yeast sit above KOH in a water bath. The coloured manometer drop moves left as O₂ is consumed; a 0–100 mm scale and live readout show the distance travelled. |
| **Controls** | Temperature 5–60 °C, substrate concentration 0–10 %, organism (peas or yeast), substrate (glucose, lipid or protein), and condition (aerobic, anaerobic, cyanide or DNP). |
| **Live data** | Four metric cards and a rolling gas-exchange chart update continuously: O₂ uptake (µL min⁻¹), CO₂ production (µL min⁻¹), ATP synthesis (µmol min⁻¹) and heat released (mW). |
| **Mechanism spotlight** | Two visible cards explain exactly what cyanide and DNP do. In HL, each card can switch the live model to that condition. |
| **Pathway map** | A clickable, stylised mitochondrion. Glycolysis, the link reaction, the Krebs cycle and the ETC each open an IB-aligned panel with location, inputs, outputs, yield, SL overview and HL biochemistry. In HL, protons and electrons animate across the inner membrane and ATP synthase rotates. |
| **Anaerobic routes** | Side-by-side cards for baker's yeast (pyruvate → ethanal → ethanol + CO₂) and human skeletal muscle (pyruvate → lactate), both regenerating NAD⁺. |
| **Image atlas** | A labelled mitochondrion diagram, a fluorescence micrograph of living cells and a transmission electron micrograph of cristae, all with attribution. |
| **Data and IA** | A “Record this run” button sits beside the live metrics, so data collection is next to the experiment. Record trials, get a sample mean and sample standard deviation for matching conditions, inspect the last eight rows (including heat) and export a CSV with every raw measurement. |
| **Mystery challenge** | Six hidden conditions (normal, anaerobic, cyanide, DNP, cold shock and substrate depletion). Students read the four bars against the aerobic baseline and choose a diagnosis. |
| **Quiz** | Five exam-style multiple-choice questions with explanations; SL and HL questions are mixed. |
| **Plenary** | Four retrieval-practice exit questions with revealable model answers and a one-sentence big takeaway. |

The type scale is built on a **22 px root font size**, with Fraunces for display, DM Sans for reading and DM Mono for data. The layout is responsive down to 320 px, with a swipeable pathway map on phones, and the giraffe credit at the bottom right is Ms. Joyce Ho's logo.

## Lesson flow

| Step | Section | Purpose |
| --- | --- | --- |
| 00 | Starter | What / Why / How objectives and a 60-second warm-up. |
| 01 | Pathway map | Follow the carbon and electrons before running the experiment. |
| 02 | Lab bench | Set conditions and watch the respirometer, metrics and chart respond. |
| 03 | Data and IA | Record repeats, inspect the mean and SD, and export the CSV. |
| 04 | Mystery challenge | Diagnose hidden conditions from the gas-exchange signature. |
| 05 | Quiz | Check understanding with exam-style questions. |
| 06 | Plenary | Retrieve the big ideas and leave with a one-sentence takeaway. |

The header navigation and hero route link directly to these seven stops. Cyanide and DNP are previewed in SL and unlocked as runnable conditions in HL.

## IB C1.2 alignment

SL core is **C1.2.1–C1.2.6**; the HL extensions are **C1.2.7–C1.2.17**. The table shows where each statement is addressed in the app.

| Code | Level | Statement (paraphrased from the 2025 guide) | Where it appears |
| --- | --- | --- | --- |
| C1.2.1 | SL | ATP is the universal energy currency; hydrolysis releases energy for cell processes. | Hero ATP card, ATP primer, ATP synthesis metric |
| C1.2.2 | SL | Processes that require ATP: active transport, synthesis of large molecules, movement, etc. | ATP primer (C1.2.2 card) |
| C1.2.3 | SL | ATP is regenerated from ADP and Pᵢ; the ATP/ADP cycle is continuous. | ATP primer (C1.2.3 card), ATP ledger |
| C1.2.4 | SL | Cell respiration is a system of enzyme-controlled reactions that releases energy from organic molecules. | Lab controls, pathway map, ATP ledger |
| C1.2.5 | SL | Aerobic versus anaerobic respiration in humans; lactate and the lower ATP yield of anaerobic pathways. | Anaerobic route cards, condition selector, quiz Q2 |
| C1.2.6 | SL | Variables that affect the rate of respiration: temperature, substrate, organism and inhibitors. | Temperature/concentration sliders, organism and substrate selectors, condition toggles |
| C1.2.7 | HL | NAD as a carrier of electrons and hydrogen in respiration. | Glycolysis, link and Krebs panels; ETC animation |
| C1.2.8 | HL | Glycolysis: phosphorylation, lysis, oxidation and ATP formation. | Glycolysis stage panel (HL) |
| C1.2.9 | HL | Pyruvate is reduced to lactate in human muscle, regenerating NAD⁺. | Human skeletal muscle route card |
| C1.2.10 | HL | Yeast converts pyruvate to ethanol and CO₂; applications in brewing and baking. | Baker's yeast route card |
| C1.2.11 | HL | Link reaction: oxidation and decarboxylation of pyruvate to acetyl-CoA. | Link reaction stage panel |
| C1.2.12 | HL | Krebs cycle: citrate and oxaloacetate, four oxidations and two decarboxylations per turn. | Krebs cycle stage panel |
| C1.2.13 | HL | Electron transport chain on the inner mitochondrial membrane. | ETC stage panel and animated map |
| C1.2.14 | HL | Electron flow pumps protons, creating a proton gradient. | ETC panel and proton animation |
| C1.2.15 | HL | Chemiosmosis: protons return through ATP synthase, phosphorylating ADP. | ETC panel and rotating ATP synthase |
| C1.2.16 | HL | Oxygen is the final electron acceptor and forms metabolic water. | ETC panel, map labels and quiz Q4 |
| C1.2.17 | HL | Lipids versus carbohydrates: more energy per gram, more O₂ needed, and only carbohydrates can be fermented. | Substrate selector, lipid/protein blurbs, fermentation warning |

## Controls and suggested investigations

| Control | Range / options | What to look for |
| --- | --- | --- |
| Temperature | 5–60 °C | Q₁₀ ≈ 2 up to about 38 °C; a sharp fall above 40 °C as enzymes denature. |
| Substrate concentration | 0–10 % | Michaelis–Menten saturation; compare 1 %, 5 % and 10 %. |
| Organism | Germinating peas / baker's yeast | Peas have the higher aerobic demand; yeast is the facultative anaerobe. |
| Substrate | Glucose / lipid / protein | RQ near 1.0, 0.7 and 0.8; lipid gives more ATP per mg but needs more O₂. |
| Condition | Aerobic / anaerobic / cyanide / DNP | Anaerobic and cyanide collapse O₂ and ATP but leave fermentation CO₂; DNP raises O₂ and heat while ATP falls. |

A useful IA-style sequence is to fix 25 °C, 5 % glucose and peas, record five repeats, then change exactly one variable and record five more. The mean and sample standard deviation update for the current condition, and the CSV keeps every trial.

## Model assumptions and limitations

The model is deliberately transparent rather than clinically exact. It is a teaching tool, not a research or diagnostic instrument.

| Quantity | Assumption |
| --- | --- |
| Reference rate | 0.05 mg substrate min⁻¹ at 25 °C, 5 % substrate, peas, aerobic. This gives about 37 µL O₂ min⁻¹, 37 µL CO₂ min⁻¹, 8.3 µmol ATP min⁻¹ and 8.8 mW heat. |
| Temperature | Q₁₀ = 2 from 5 to 38 °C. Above 38 °C a Gaussian denaturation term reduces the rate sharply; warnings appear above 45 °C and below 8 °C. |
| Concentration | Michaelis–Menten with Kₘ = 1.6 % and a reference of 5 %, so 5 % is the normalised rate of 1.0. Zero substrate gives zero. |
| Organisms | Peas = 1.00; yeast = 0.82 aerobically. Anaerobic mass factors are 0.55 for peas and 0.90 for yeast; cyanide factors are 0.50 and 0.75. |
| Gas volumes | Glucose 747 µL O₂ and 747 µL CO₂ per mg; lipid 2010 and 1410; protein 1000 and 800. These give RQ values of 1.0, 0.7 and 0.8. |
| ATP | 167, 414 and 200 µmol ATP per mg for glucose, lipid and protein; 30 ATP per glucose aerobically, 4 with DNP, 2 anaerobically or with cyanide. |
| Heat | Total energy release minus the power captured in ATP (30.5 kJ mol⁻¹), so aerobic glucose is about 33 % efficient and the rest appears as heat. |
| Conditions | Anaerobic: O₂ = 0, ATP = 2/30, CO₂ = 2/6. Cyanide: O₂ = 2 %, same ATP and CO₂. DNP: O₂ × 1.45, ATP = 4/30, CO₂ × 1.05. |
| Manometer | 800 µL O₂ corresponds to the full 100 mm capillary travel. KOH removes CO₂, so the drop tracks O₂ uptake. |
| Measurement noise | Each recorded trial is perturbed by about 3.5 % Gaussian noise. The standard deviation is the sample SD (n − 1). |

Known simplifications: the model does not simulate individual enzyme kinetics, pH, CO₂ solubility in water, or the exact heat of each fermentation step. Cyanide and DNP are treated as steady-state blocks rather than time-dependent inhibition. Anaerobic lactate is described in the route cards but the simulated organisms are peas and yeast, because those are the two classic respirometer subjects.

## Tech stack

- Next.js 16.5.1 (App Router, Turbopack)
- React 19.3.1 and TypeScript
- Tailwind CSS 4.3.3 through the Turbopack loader, with a hand-written design system in `app/globals.css`
- Inline SVG for the respirometer, pathway map, charts and icons
- No database, no runtime API calls, no client-side storage

```
app/            layout, page, global styles, icon
components/     site shell, lesson starter/plenary, lab, pathway, data, challenge
lib/            model.ts (simulation), content.ts (IB content)
public/         images and the giraffe credit logo
docs/           README screenshots
```

## Visual credits

- **Header micrograph** — “Indian Muntjac fibroblast cells (24271618921)”, ZEISS Microscopy, Germany. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Indian_Muntjac_fibroblast_cells_(24271618921).jpg), CC BY 2.0. Cropped and toned for the banner.
- **Fluorescence micrograph** — “MEF cell mitochondria 2”, Institute of Molecular Medicine I, University Hospital Düsseldorf. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:MEF_cell_mitochondria_2.jpg), CC BY 4.0.
- **Transmission electron micrograph** — “Mitochondria, mammalian lung”, Louisa Howard, Dartmouth College. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mitochondria,_mammalian_lung_-_TEM.jpg), public domain. The archival annotation band was cropped for display.
- **Mitochondrion diagram** — “Animal mitochondrion diagram en”, LadyofHats. [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Animal_mitochondrion_diagram_en.svg), public domain.
- **Giraffe logo** — Ms. Joyce Ho's logo, reproduced with permission for this site's credit.

The simulation code and written content are provided for educational use. The images above retain the licences stated by their authors.

## Deployment

The production site is built with `npm run build` and deployed on Vercel. The build is a static export of the App Router page, so no server-side environment variables are required. Pushes to the connected GitHub repository trigger a new Vercel deployment.

## Author

**Created by Ms. Joyce Ho** — Fieldnotes / IB Biology. The giraffe logo in the header and footer is her credit mark.
