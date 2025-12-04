import React, { useState, useEffect } from "react";

const FocusTimer = () => {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running) {
      timer = setInterval(() => setTime(t => t - 1), 1000);
    }
    return () => clearInterval(timer);
  }, [running]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <div className="focus-timer">
      <h3>Focus Timer</h3>
      <p>{minutes}:{seconds < 10 ? "0" : ""}{seconds}</p>
      <div className="timer-controls">
        <button onClick={() => setRunning(!running)}>{running ? "Pause" : "Start"}</button>
        <button onClick={() => setTime(25 * 60)}>Reset</button>
      </div>
    </div>
  );
};

export default FocusTimer;
