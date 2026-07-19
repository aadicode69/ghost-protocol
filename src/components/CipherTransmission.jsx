import { useState, useMemo } from "react";

const CIPHER_BANK = [
  { answer: "VAULT", encoded: "YDXOW" },
  { answer: "SIGNAL", encoded: "VLJQDO" },
  { answer: "GHOST", encoded: "JKRVW" },
  { answer: "ACCESS", encoded: "DFFHVV" },
  { answer: "BREACH", encoded: "EUHDFK" },
];
const SHIFT = 3;

let lastCipherIdx = -1;
function pickCipher() {
  let idx;
  do {
    idx = Math.floor(Math.random() * CIPHER_BANK.length);
  } while (idx === lastCipherIdx && CIPHER_BANK.length > 1);
  lastCipherIdx = idx;
  return CIPHER_BANK[idx];
}

export default function CipherTransmission({ onSolve }) {
  const item = useMemo(() => pickCipher(), []);
  const [value, setValue] = useState("");
  const [solved, setSolved] = useState(false);
  const [shake, setShake] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (solved) return;
    if (value.trim().toUpperCase() === item.answer) {
      setSolved(true);
      setTimeout(onSolve, 500);
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 400);
    }
  }

  return (
    <div className="puzzle cipher-transmission">
      <p className="puzzle-hint">Caesar shift of {SHIFT}. Decode the final transmission:</p>
      <div className="scrambled-word">{item.encoded}</div>
      <form onSubmit={handleSubmit} className={`answer-form ${shake ? "shake" : ""}`}>
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Decoded word"
          disabled={solved}
          autoFocus
        />
        <button type="submit" disabled={solved}>
          Submit
        </button>
      </form>
      {solved && <p className="puzzle-feedback good">Transmission decoded.</p>}
    </div>
  );
}