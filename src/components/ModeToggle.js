// src/components/ModeToggle.js
import React from "react";

const ModeToggle = ({ mode, toggleMode }) => {
  return (
    <div className="mode-toggle" style={{ marginBottom: "20px" }}>
      <button onClick={toggleMode}>
        {mode === "ocean" ? "Nature Mode 🌿" : "Ocean Mode 🌊"}
      </button>
    </div>
  );
};

export default ModeToggle;
