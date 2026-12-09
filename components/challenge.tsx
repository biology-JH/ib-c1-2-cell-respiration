"use client";

import { useMemo, useState } from "react";
import { MYSTERIES, MYSTERY_OPTIONS, QUIZ, type MysteryId } from "@/lib/content";
import { calculateRates } from "@/lib/model";
import { SectionHeading } from "./site";

const METRICS = [
  { key: "o2" as const, label: "O₂ uptake", color: "#0d7c74" },
  { key: "atp" as const, label: "ATP", color: "#4d87c7" },
  { key: "co2" as const, label: "CO₂", color: "#c9853b" },
  { key: "heat" as const, label: "Heat", color: "#b4514b" },
];

export function MysteryChallenge() {
  const [index, setIndex] = useState(2);
  const [selected, setSelected] = useState<MysteryId | null>(null);
  const [checked, setChecked] = useState(false);

  const scenario = MYSTERIES[index];
  const { rates, baseline } = useMemo(() => {
    const baselineSettings = {
      ...scenario.settings,
      condition: "aerobic" as const,
      temperature: 25,
      concentration: 5,
    };
    return {
      rates: calculateRates(scenario.settings),
      baseline: calculateRates(baselineSettings),
    };
  }, [scenario]);

  const correct = selected === scenario.id;
  const bars = METRICS.map((m) => {
    const base = baseline[m.key];
    const value = rates[m.key];
    const pct = base > 0.001 ? (value / base) * 100 : 0;
    return { ...m, pct, width: Math.min(100, (pct / 220) * 100) };
  });

  function nextMystery() {
    let next = index;
    while (next === index) next = Math.floor(Math.random() * MYSTERIES.length);
    setIndex(next);
    setSelected(null);
    setChecked(false);
  }

  return (
    <section className="section practice-section" id="practice">
      <SectionHeading
        index="04"
        kicker="Mystery challenge"
        title="Something is wrong with these mitochondria."
        blurb="The condition is hidden. Read the four bars, compare them with the 100 % aerobic baseline, and decide what is happening before you check the answer."
        aside={<span className="level-chip">Data interpretation</span>}
      />

      <div className="mystery-card">
        <div className="mystery-data">
          <div className="mystery-head">
            <span className="mystery-run">Mystery run · {String(index + 1).padStart(2, "0")}</span>
            <span className="mystery-status">{checked ? "Revealed" : "Condition hidden"}</span>
          </div>
          <div className="bar-chart" aria-label="Bar chart of oxygen, ATP, carbon dioxide and heat relative to the aerobic baseline">
            {bars.map((b) => (
              <div key={b.key} className="bar-row">
                <span className="bar-label">{b.label}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${b.width}%`, background: b.color }} />
                  <span className="bar-baseline" />
                </div>
                <span className="bar-value">{b.pct.toFixed(0)}%</span>
              </div>
            ))}
          </div>
          <p className="mystery-note">
            Bars show each rate as a percentage of the same organism respiring aerobically at
            25 °C with 5 % glucose. The dashed line is 100 %.
          </p>
          <div className="mystery-clues">
            <p className="eyebrow">Ask yourself</p>
            <ul>
              <li>Is O₂ uptake high, low or zero?</li>
              <li>Is CO₂ still being produced?</li>
              <li>Is heat higher or lower than ATP?</li>
            </ul>
          </div>
        </div>

        <div className="mystery-question">
          <p className="eyebrow">Your diagnosis</p>
          <h3>What is limiting respiration?</h3>
          <div className="option-grid">
            {MYSTERY_OPTIONS.map((option) => {
              const isSelected = selected === option.id;
              const isAnswer = option.id === scenario.id;
              const state = checked ? (isAnswer ? "correct" : isSelected ? "wrong" : "") : isSelected ? "selected" : "";
              return (
                <button
                  key={option.id}
                  type="button"
                  className={`option-btn ${state}`}
                  onClick={() => {
                    if (!checked) setSelected(option.id);
                  }}
                  disabled={checked}
                  aria-pressed={isSelected}
                >
                  <span className="option-radio" />
                  <span>
                    <strong>{option.label}</strong>
                    <small>{option.hint}</small>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mystery-actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={!selected || checked}
              onClick={() => setChecked(true)}
            >
              Check diagnosis
            </button>
            <button type="button" className="btn btn-ghost" onClick={nextMystery}>
              New mystery ↻
            </button>
          </div>

          {checked ? (
            <div className={`feedback ${correct ? "correct" : "wrong"}`} role="status">
              <strong>{correct ? "Correct diagnosis." : "Not quite."}</strong>
              <p>{scenario.reveal}</p>
              <p className="feedback-clue">
                <span>Signature</span> {scenario.clue}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function Quiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = QUIZ[index];
  const correct = selected === question.answer;

  function check() {
    if (selected === null) return;
    setChecked(true);
    if (correct) setScore((s) => s + 1);
  }

  function next() {
    if (index === QUIZ.length - 1) {
      setFinished(true);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setChecked(false);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  }

  return (
    <section className="section quiz-section" id="quiz">
      <SectionHeading
        index="05"
        kicker="Check yourself"
        title="Five IB-style questions."
        blurb="One at a time. Read the explanation after each answer — it is the part that sticks."
        aside={<span className="level-chip">{score} / {QUIZ.length} correct</span>}
      />

      <div className="quiz-card">
        {finished ? (
          <div className="quiz-result">
            <div className="score-ring" style={{ "--score": `${(score / QUIZ.length) * 100}%` } as React.CSSProperties}>
              <strong>{score}</strong>
              <span>/ {QUIZ.length}</span>
            </div>
            <div>
              <p className="eyebrow">Quiz complete</p>
              <h3>
                {score === QUIZ.length
                  ? "Flawless — you know your chemiosmosis."
                  : score >= 3
                    ? "Solid work. Revisit the explanations you missed."
                    : "Good start — head back to the pathway map."}
              </h3>
              <p>
                {score === QUIZ.length
                  ? "You can explain glycolysis, the link reaction, the Krebs cycle and the ETC."
                  : "Every explanation links back to a specific stage, so use the pathway map to fill the gaps."}
              </p>
              <div className="quiz-actions">
                <button type="button" className="btn btn-primary" onClick={restart}>
                  Try again
                </button>
                <a className="btn btn-ghost" href="#pathways">
                  Review the pathways
                </a>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="quiz-progress">
              <div className="quiz-dots">
                {QUIZ.map((q, i) => (
                  <span
                    key={q.id}
                    className={i < index ? "done" : i === index ? "current" : ""}
                  />
                ))}
              </div>
              <span className="quiz-count">
                Question {index + 1} / {QUIZ.length}
              </span>
              <span className={`level-tag ${question.level.toLowerCase()}`}>{question.level}</span>
            </div>

            <h3 className="quiz-question">{question.prompt}</h3>

            <div className="quiz-options">
              {question.options.map((option, i) => {
                const isSelected = selected === i;
                const isAnswer = i === question.answer;
                const state = checked
                  ? isAnswer
                    ? "correct"
                    : isSelected
                      ? "wrong"
                      : ""
                  : isSelected
                    ? "selected"
                    : "";
                return (
                  <button
                    key={i}
                    type="button"
                    className={`quiz-option ${state}`}
                    onClick={() => {
                      if (!checked) setSelected(i);
                    }}
                    disabled={checked}
                    aria-pressed={isSelected}
                  >
                    <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                    <span>{option}</span>
                  </button>
                );
              })}
            </div>

            {checked ? (
              <div className={`feedback ${correct ? "correct" : "wrong"}`} role="status">
                <strong>{correct ? "Correct." : `The answer is ${String.fromCharCode(65 + question.answer)}.`}</strong>
                <p>{question.explanation}</p>
              </div>
            ) : null}

            <div className="quiz-actions">
              {!checked ? (
                <button type="button" className="btn btn-primary" disabled={selected === null} onClick={check}>
                  Check answer
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={next}>
                  {index === QUIZ.length - 1 ? "See my score" : "Next question"} →
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
