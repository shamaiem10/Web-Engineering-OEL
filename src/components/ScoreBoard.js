import React from "react";

const ScoreBoard = ({ points, badges }) => (
  <div className="scoreboard">
    <h3>Scoreboard</h3>
    <div>Points: {points}</div>
    <div className="badges">
      {badges.map((b, i) => <div key={i} className="badge">{b}</div>)}
    </div>
  </div>
);

export default ScoreBoard;
