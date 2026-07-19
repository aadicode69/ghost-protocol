import { useState, useMemo } from "react";

const RIDDLE_BANK = [
  {
    text: "I have keys but open no locks. I have space but no room. You can enter but not go inside. What am I?",
    options: ["A dream", "A keyboard", "A map"],
    correct: 1,
  },
  {
    text: "The more you take, the more you leave behind. What am I?",
    options: ["Time", "Footsteps", "Money"],
    correct: 1,
  },
  {
    text: "I speak without a mouth and hear without ears. What am I?",
    options: ["An echo", "A ghost", "A phone"],
    correct: 0,
  },
  {
    text: "What has to be broken before you can use it?",
    options: ["A promise", "An egg", "A rule"],
    correct: 1,
  },
  {
    text: "I am not alive, but I grow. I don't have lungs, but I need air. What am I?",
    options: ["A plant", "Fire", "A shadow"],
    correct: 1,
  },
];

// module-level (survives remounts, resets only on full page reload)
let lastRiddleIdx = -1;
function pickRiddle() {
  let idx;
  do {
    idx = Math.floor(Math.random() * RIDDLE_BANK.length);
  } while (idx === lastRiddleIdx && RIDDLE_BANK.length > 1);
  lastRiddleIdx = idx;
  return RIDDLE_BANK[idx];
}

export default function RiddleGate({ onSolve }) {
  const riddle = useMemo(() => pickRiddle(), []);
  const [wrongIdx, setWrongIdx] = useState(null);
  const [solved, setSolved] = useState(false);

  function handlePick(i) {
    if (solved) return;
    if (i === riddle.correct) {
      setSolved(true);
      setTimeout(onSolve, 500);
    } else {
      setWrongIdx(i);
      setTimeout(() => setWrongIdx(null), 500);
    }
  }

  return (
    <div className="puzzle riddle-gate">
      <p className="riddle-text">{riddle.text}</p>
      <div className="option-list">
        {riddle.options.map((opt, i) => (
          <button
            key={opt}
            className={`option-btn ${wrongIdx === i ? "error" : ""} ${
              solved && i === riddle.correct ? "good" : ""
            }`}
            onClick={() => handlePick(i)}
            disabled={solved}
          >
            {opt}
          </button>
        ))}
      </div>
      {solved && <p className="puzzle-feedback good">Gate unlocked.</p>}
    </div>
  );
}