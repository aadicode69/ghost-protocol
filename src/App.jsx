import { useState } from "react";
import SequenceLock from "./components/SequenceLock";
import RiddleGate from "./components/RiddleGate";
import AnagramIntel from "./components/AnagramIntel";
import CipherTransmission from "./components/CipherTransmission";
import FragmentFlash from "./components/FragmentFlash";
import MasterVault from "./components/MasterVault";
import { stages } from "./data/puzzleData.obf";
import { revealRandomFragment } from "./utils/crypto.obf";
import "./App.css";

const STAGE_COMPONENTS = [
  SequenceLock,
  RiddleGate,
  AnagramIntel,
  CipherTransmission,
];

export default function App() {
  const [started, setStarted] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [fragments, setFragments] = useState([null, null, null, null]);
  const [flash, setFlash] = useState(null);
  const [stageKey, setStageKey] = useState(0);

  const stage = stages[stageIndex];
  const StageComponent = STAGE_COMPONENTS[stageIndex];

  function handleSolve() {
    const { text } = revealRandomFragment(stage.options);
    setFlash(text);
  }

  function handleFlashDone() {
    setFragments((prev) => {
      const copy = [...prev];
      copy[stageIndex] = flash;
      return copy;
    });
    setFlash(null);
  }

  function replayStage() {
    setStageKey((k) => k + 1);
  }

  function nextStage() {
    if (stageIndex < stages.length - 1) {
      setStageIndex((i) => i + 1);
      setStageKey((k) => k + 1);
    }
  }

  function restartGame() {
    setStageIndex(0);
    setFragments([null, null, null, null]);
    setFlash(null);
    setStageKey((k) => k + 1);
  }

  if (!started) {
    return (
      <div className="app-shell intro-screen">
        <h1>GHOST PROTOCOL</h1>
        <p>
          Contact went dark four hops ago. Each relay you crack will flash you a
          fragment — but the line is noisy, and not every fragment you see is
          the real one. Replay a stage as many times as you need to reroll, then
          assemble what you believe is the true sequence.
        </p>
        <button className="start-btn" onClick={() => setStarted(true)}>
          Begin Operation
        </button>
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="top-bar">
        <span className="brand">GHOST PROTOCOL</span>
        <button className="replay-game-btn" onClick={restartGame}>
          ⟲ Replay Game
        </button>
      </div>

      <div className="stage-header glass">
        <span className="stage-count">
          STAGE {stageIndex + 1} / {stages.length}
        </span>
        <h2>{stage.title}</h2>
        <p className="stage-story">{stage.story}</p>
      </div>

      <StageComponent key={stageKey} onSolve={handleSolve} />

      {fragments[stageIndex] && (
        <div className="stage-controls">
          <button onClick={replayStage}>Replay (reroll fragment)</button>
          {stageIndex < stages.length - 1 && (
            <button onClick={nextStage}>Next Stage →</button>
          )}
        </div>
      )}

      <MasterVault fragments={fragments} />

      {flash && <FragmentFlash text={flash} onDone={handleFlashDone} />}
    </div>
  );
}
