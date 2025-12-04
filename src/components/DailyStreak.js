import React from "react";

const DailyStreak = ({ streak }) => (
  <div className="daily-streak">
    <h3>Daily Streak</h3>
    <div>{streak} days</div>
  </div>
);

export default DailyStreak;
