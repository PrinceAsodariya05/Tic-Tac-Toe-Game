import React from "react";
import "./Player.css";

const Player = ({ player1, player2 }) => {
  return (
    <div className="players">
      <div className="player-card">
        ⭕ {player1}
      </div>

      <div className="player-card">
        ❌ {player2}
      </div>
    </div>
  );
};

export default Player;