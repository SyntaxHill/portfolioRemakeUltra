import React, { useEffect, useState } from "react";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let value = 0;
    const id = window.setInterval(() => {
      value = Math.min(100, value + Math.ceil(Math.random() * 13));
      setProgress(value);
      if (value >= 100) window.clearInterval(id);
    }, 105);
    return () => window.clearInterval(id);
  }, []);
  return (
    <div className="loader-screen" aria-label="Loading portfolio">
      <div className="loader-inner">
        <div className="loader-logo"><span>SH</span><i /></div>
        <p>CREATING A DIGITAL EXPERIENCE</p>
        <div className="loader-track"><span style={{ width: `${progress}%` }} /></div>
        <div className="loader-meta"><span>SYNTAX HEAL</span><strong>{String(progress).padStart(2, "0")}%</strong></div>
      </div>
    </div>
  );
}
