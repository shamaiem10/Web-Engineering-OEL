import React from "react";

const Header = ({ points }) => (
  <div className="header">
    <h1>Chameleon List</h1>
    <div className="points">Points: {points}</div>
  </div>
);

export default Header;
