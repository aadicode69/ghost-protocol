import { useState, useCallback } from "react";

const NODES = ["N1", "N2", "N3", "N4"];

const SEQUENCE_BANK = [
  [0, 1, 2, 3],
  [2, 0, 3, 1],
  [1, 3, 0, 2],
  [3, 2, 1, 0],
  [0, 3, 1, 2],
];

let lastSeqIdx = -1;
function pickSequence() {
  let idx;
  do {
    idx = Math.floor(Math.random() * SEQUENCE_BANK.length);
  } while (idx === lastSeqIdx && SEQUENCE_BANK.length > 1);
  lastSeqIdx = idx;
  return SEQUENCE_BANK[idx];
}

export default function SequenceLock({ onSolve }) {
  const [sequence, setSequence] = useState(pickSequence);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [activeIdx, setActiveIdx] = useState(null);
  const [userInput, setUserInput] = useState([]);
  const [status, setStatus] = useState("");

  const playSequence = useCallback((seq) => {
    setStarted(true);
    setPlaying(true);
    setUserInput([]);
    setStatus("");
    seq.forEach((node, i) => {
      setTimeout(() => setActiveIdx(node), i * 700);
      setTimeout(() => setActiveIdx(null), i * 700 + 450);
    });
    setTimeout(() => setPlaying(false), seq.length * 700);
  }, []);

  function handleWatch() {
    playSequence(sequence);
  }

  function handleClick(nodeIdx) {
    if (playing || !started) return;
    const next = [...userInput, nodeIdx];
    const isCorrectSoFar = next.every((v, i) => v === sequence[i]);

    if (!isCorrectSoFar) {
      setStatus("error");
      setTimeout(() => {
        const fresh = pickSequence();
        setSequence(fresh);
        playSequence(fresh);
      }, 700);
      return;
    }

    setUserInput(next);
    if (next.length === sequence.length) {
      setStatus("solved");
      setTimeout(onSolve, 500);
    }
  }

  return (
    <div className="puzzle sequence-lock">
      {!started ? (
        <div className="watch-prompt">
          <p className="puzzle-hint">Ready to watch the pulse?</p>
          <button onClick={handleWatch}>Watch Sequence</button>
        </div>
      ) : (
        <p className="puzzle-hint">
          {playing ? "Watch the pulse..." : "Repeat it back."}
        </p>
      )}
      <div className="node-grid">
        {NODES.map((label, i) => (
          <button
            key={label}
            className={`node ${activeIdx === i ? "active" : ""} ${
              status === "error" ? "error" : ""
            }`}
            disabled={playing || !started}
            onClick={() => handleClick(i)}
          >
            {label}
          </button>
        ))}
      </div>
      {started && !playing && status !== "solved" && (
        <button className="rewatch-btn" onClick={handleWatch}>
          Rewatch Sequence
        </button>
      )}
      {status === "error" && <p className="puzzle-feedback bad">Sequence broken — resetting.</p>}
      {status === "solved" && <p className="puzzle-feedback good">Access granted.</p>}
    </div>
  );
}