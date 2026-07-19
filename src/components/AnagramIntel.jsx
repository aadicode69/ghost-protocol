import { useState, useMemo } from "react";

const WORD_BANK = [
  { answer: "CIPHER", scrambled: "RIPHCE" },
  { answer: "SIGNAL", scrambled: "GALSIN" },
  { answer: "ROUTER", scrambled: "ETORUR" },
  { answer: "ENCODE", scrambled: "ODENCE" },
  { answer: "BREACH", scrambled: "HCAERB" },
];

let lastWordIdx = -1;
function pickWord() {
  let idx;
  do {
    idx = Math.floor(Math.random() * WORD_BANK.length);
  } while (idx === lastWordIdx && WORD_BANK.length > 1);
  lastWordIdx = idx;
  return WORD_BANK[idx];
}

export default function AnagramIntel({ onSolve }) {
  const word = useMemo(() => pickWord(), []);
  const [value, setValue] = useState("");
  const [solved, setSolved] = useState(false);
  const [shake, setShake] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (solved) return;
    if (value.trim().toUpperCase() === word.answer) {
      setSolved(true);
      setTimeout(onSolve, 500);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  return (
    <div className="puzzle anagram-intel">
      <p className="puzzle-hint">Unscramble the intercepted word:</p>
      <div className="scrambled-word">{word.scrambled}</div>
      <form onSubmit={handleSubmit} className={`answer-form ${shake ? "shake" : ""}`}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Type your answer"
          disabled={solved}
          autoFocus
        />
        <button type="submit" disabled={solved}>
          Submit
        </button>
      </form>
      {solved && <p className="puzzle-feedback good">Intel decoded.</p>}
    </div>
  );
}