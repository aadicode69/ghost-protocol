import { useEffect } from "react";

export default function FragmentFlash({ text, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="flash-overlay">
      <div className="flash-box">
        <span className="flash-label">FRAGMENT ACQUIRED</span>
        <span className="flash-text">{text}</span>
      </div>
    </div>
  );
}
