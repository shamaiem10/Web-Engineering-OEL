import React from "react";
import { BsTrophy } from "react-icons/bs";

const ScoreBoard = ({ points, title }) => (
  <div className="scoreboard">
    <h3 className="panel-title">
      <BsTrophy className="title-icon" />
      Scoreboard
    </h3>
    <div className="score-items">
      <div className="score-item">
        <span className="score-label">Points</span>
        <span className="score-value points">{points}</span>
      </div>
      <div className="score-item">
        <span className="score-label">Level</span>
        <span className="score-value level">{title}</span>
      </div>
    </div>
  </div>
);

export default ScoreBoard;