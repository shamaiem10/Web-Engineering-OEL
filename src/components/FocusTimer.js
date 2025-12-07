import React, { useState, useEffect } from "react";
import { BsPlayFill, BsPauseFill, BsArrowClockwise } from "react-icons/bs";

const FocusTimer = () => {
  const [time, setTime] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timer;
    if (running && time > 0) {
      timer = setInterval(() => setTime((t) => t - 1), 1000);
    }
    if (time <= 0 && running) {
      setRunning(false);
    }
    return () => clearInterval(timer);
  }, [running, time]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  const progress = ((25 * 60 - time) / (25 * 60)) * 100;

  return (
    <div className="focus-timer">
      <h3 className="panel-title timer-title">Focus Timer</h3>

      <div className="timer-circle">
        <svg className="timer-svg" viewBox="0 0 192 192">
          <circle
            cx="96"
            cy="96"
            r="88"
            className="timer-track"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            className="timer-progress"
            style={{
              strokeDasharray: `${2 * Math.PI * 88}`,
              strokeDashoffset: `${2 * Math.PI * 88 * (1 - progress / 100)}`
            }}
          />
        </svg>
        <div className="timer-display">
          {minutes}:{seconds < 10 ? "0" : ""}{seconds}
        </div>
      </div>

      <div className="timer-controls">
        <button
          onClick={() => setRunning(!running)}
          className="timer-btn primary"
        >
          {running ? (
            <BsPauseFill className="btn-icon" />
          ) : (
            <BsPlayFill className="btn-icon" />
          )}
          {running ? "Pause" : "Start"}
        </button>
        <button
          onClick={() => {
            setTime(25 * 60);
            setRunning(false);
          }}
          className="timer-btn secondary"
        >
          <BsArrowClockwise className="btn-icon" />
          Reset
        </button>
      </div>
    </div>
  );
};

export default FocusTimer;