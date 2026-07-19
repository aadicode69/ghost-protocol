import { useState } from "react";
import { verifyMaster } from "../utils/crypto.obf";
import { masterHash } from "../data/puzzleData.obf";

export default function MasterVault({ fragments }) {
  const [result, setResult] = useState(null);
  const [checking, setChecking] = useState(false);
  const allFilled = fragments.every(Boolean);
  const assembled = fragments.join("");

  async function verify() {
    setChecking(true);
    const isCorrect = await verifyMaster(assembled, masterHash);
    setResult(isCorrect ? "success" : "fail");
    setChecking(false);
  }

  return (
    <div className="master-vault">
      <h3>Master Sequence</h3>
      <div className="slot-row">
        {fragments.map((f, i) => (
          <div key={i} className={`slot ${f ? "filled" : ""}`}>
            {f || "????"}
          </div>
        ))}
      </div>

      {allFilled && result === null && (
        <button className="verify-btn" onClick={verify} disabled={checking}>
          {checking ? "Verifying..." : "Decrypt Vault"}
        </button>
      )}

      {result === "success" && (
        <div className="vault-result success">
          <p>VAULT UNLOCKED</p>
          <p className="assembled">{assembled}</p>
        </div>
      )}

      {result === "fail" && (
        <div className="vault-result fail">
          <p>Sequence rejected — some fragments were decoys.</p>
          <p>Replay stages to reroll until you get the true fragment.</p>
        </div>
      )}
    </div>
  );
}