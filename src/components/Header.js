import React from "react";
import { BsTrophy, BsBullseye } from "react-icons/bs";

const Header = ({ points, title }) => (
  <div className="header">
    <h1 className="header-title">✨ Todoodle  ✨</h1>
    <div className="header-stats">
      <div className="stat-badge">
        <BsTrophy className="stat-icon" style={{ color: '#fbbf24' }} />
        <span className="stat-value">{points} pts</span>
      </div>
      <div className="stat-badge">
        <BsBullseye className="stat-icon" style={{ color: '#ec4899' }} />
        <span className="stat-value">{title}</span>
      </div>
    </div>
  </div>
);

export default Header;