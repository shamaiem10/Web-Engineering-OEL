import React from "react";
import { BsFire } from "react-icons/bs";

const DailyStreak = ({ streak }) => (
  <div className="daily-streak">
    <h3 className="panel-title">
      <BsFire className="title-icon" />
      Daily Streak
    </h3>
    <div className="streak-display">
      <div className="streak-number">{streak}</div>
      <div className="streak-label">days in a row</div>
    </div>
  </div>
);

export default DailyStreak;