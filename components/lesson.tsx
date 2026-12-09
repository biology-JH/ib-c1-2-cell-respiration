"use client";

import { useState } from "react";
import { SectionHeading } from "./site";

const OBJECTIVES = [
  {
    key: "what",
    label: "What",
    title: "Follow the carbon and the electrons.",
    text: "Trace glucose through glycolysis, the link reaction, the Krebs cycle and the electron transport chain. Explain how the proton gradient drives ATP synthesis.",
  },
  {
    key: "why",
    label: "Why",
    title: "Respiration powers everything cells do.",
    text: "Active transport, protein synthesis, muscle contraction and DNA replication all need ATP. The same model explains why oxygen, temperature and inhibitors change the rate.",
  },
  {
    key: "how",
    label: "How",
    title: "Predict, measure, then explain.",
    text: "Use a KOH respirometer, change one variable at a time, record repeats and use the data to diagnose cyanide, DNP and oxygen limitation.",
  },
] as const;

const WARMUPS = [
  {
    q: "Where does glycolysis happen?",
    a: "In the cytosol. It needs no O₂, which is why glycolysis can continue during anaerobic respiration.",
  },
  {
    q: "What does ATP actually transfer?",
    a: "Energy. Hydrolysis of ATP to ADP + Pᵢ releases small, usable packets of energy for cell work.",
  },
  {
    q: "Why is KOH inside the respirometer?",
    a: "It absorbs CO₂. The gas volume then falls only as O₂ is used, so the moving drop tracks O₂ uptake.",
  },
];

const ROUTE = [
  { href: "#starter", n: "00", label: "Starter", sub: "What, why, how" },
  { href: "#pathways", n: "01", label: "Pathway map", sub: "Follow the carbon" },
  { href: "#lab", n: "02", label: "Lab bench", sub: "Run the respirometer" },
  { href: "#data", n: "03", label: "Data", sub: "Record and analyse" },
  { href: "#practice", n: "04", label: "Mystery", sub: "Diagnose the condition" },
  { href: "#quiz", n: "05", label: "Quiz", sub: "Check your understanding" },
  { href: "#plenary", n: "06", label: "Plenary", sub: "Exit ticket" },
];

const EXIT_QUESTIONS = [
  {
    q: "Name the final electron acceptor and the product it forms.",
    a: "Oxygen accepts electrons and protons at Complex IV, forming metabolic water.",
  },
  {
    q: "Why does cyanide lower ATP but not always CO₂?",
    a: "Cyanide blocks Complex IV, so the ETC and chemiosmosis stop. Glycolysis can still run and fermentation can release CO₂, but only 2 ATP per glucose are made.",
  },
  {
    q: "Why does DNP raise O₂ uptake and heat while ATP falls?",
    a: "DNP carries H⁺ across the inner membrane, bypassing ATP synthase. The proton gradient leaks, the ETC speeds up, and energy is released as heat instead of ATP.",
  },
  {
    q: "What does the respirometer measure, and why does KOH matter?",
    a: "It measures O₂ uptake. KOH removes CO₂, so the pressure change is due to O₂ consumption, not the CO₂ produced.",
  },
];

export function StarterSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section starter-section" id="starter">
      <SectionHeading
        index="00"
        kicker="Start here"
        title="What, why, how."
        blurb="Before touching the sliders, get the big picture. These three ideas frame the whole lesson — then a 60-second warm-up switches on the prior knowledge."
        aside={<span className="level-chip">SL core · HL ready</span>}
      />

      <div className="objective-grid">
        {OBJECTIVES.map((objective) => (
          <article key={objective.key} className={`objective-card objective-${objective.key}`}>
            <div className="objective-mark" aria-hidden="true">
              {objective.label.charAt(0)}
            </div>
            <p className="objective-label">{objective.label}</p>
            <h3>{objective.title}</h3>
            <p>{objective.text}</p>
          </article>
        ))}
      </div>

      <div className="starter-grid">
        <div className="starter-warmup">
          <div className="starter-head">
            <div>
              <p className="eyebrow">60-second starter</p>
              <h3>Three ideas to wake up</h3>
            </div>
            <span className="starter-count">Tap to reveal</span>
          </div>
          <div className="warmup-list">
            {WARMUPS.map((item, index) => {
              const isOpen = open === index;
              return (
                <button
                  key={item.q}
                  type="button"
                  className={`warmup-item ${isOpen ? "open" : ""}`}
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span className="warmup-number">0{index + 1}</span>
                  <span className="warmup-text">
                    <strong>{item.q}</strong>
                    {isOpen ? <span className="warmup-answer">{item.a}</span> : null}
                  </span>
                  <span className="warmup-toggle" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="lesson-route" aria-label="Lesson route">
          <p className="eyebrow">Your route</p>
          <h3>Seven stops, one question.</h3>
          <ol>
            {ROUTE.map((step) => (
              <li key={step.n}>
                <a href={step.href}>
                  <span className="route-number">{step.n}</span>
                  <span>
                    <strong>{step.label}</strong>
                    <small>{step.sub}</small>
                  </span>
                  <span className="route-arrow" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}

export function PlenarySection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="section plenary-section" id="plenary">
      <SectionHeading
        index="06"
        kicker="Plenary · exit ticket"
        title="Can you explain it without the screen?"
        blurb="Close the lesson by retrieving the big ideas. Answer each question aloud first, then tap to check the model answer."
        aside={<span className="level-chip">Retrieval practice</span>}
      />

      <div className="plenary-card">
        <div className="plenary-intro">
          <p className="eyebrow">One minute · four questions</p>
          <h3>Make it stick.</h3>
          <p>
            If you can explain these four ideas without looking back, you are ready for the
            exam-style questions.
          </p>
        </div>

        <div className="exit-grid">
          {EXIT_QUESTIONS.map((item, index) => {
            const isOpen = open === index;
            return (
              <button
                key={item.q}
                type="button"
                className={`exit-card ${isOpen ? "open" : ""}`}
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className="exit-number">0{index + 1}</span>
                <strong>{item.q}</strong>
                <span className="exit-answer">{isOpen ? item.a : "Tap for the model answer"}</span>
                <span className="exit-mark" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            );
          })}
        </div>

        <div className="plenary-takeaway">
          <span>Big takeaway</span>
          <strong>
            Respiration is a controlled release of energy: electrons flow, protons are pumped,
            and ATP synthase turns the gradient into usable energy.
          </strong>
        </div>
      </div>
    </section>
  );
}
