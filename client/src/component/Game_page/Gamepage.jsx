import React, { useState } from "react";
import "./Gamepage.css";
import Square from "../square/Square";
import Username from "../Ussername/Username";

const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const Gametpage = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("O");

  const getWinner = () => {
    for (let combo of WINNING_COMBINATIONS) {
      const [a, b, c] = combo;

      if (
        board[a] &&
        board[a] === board[b] &&
        board[a] === board[c]
      ) {
        return board[a];
      }
    }
    return null;
  };

  const winner = getWinner();
  const draw = !winner && board.every((cell) => cell !== null);

  const restartGame = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("O");
  };

  return (
    <div className="main_div">
      <Username />

      <div className="game-card">
        <div className="heading">
          <h1>TIC TAC TOE</h1>
        </div>

        <div className="game-header">
          <div className="status">
            {winner
              ? `🏆 ${winner} Wins`
              : draw
              ? "🤝 Draw"
              : `Turn : ${currentPlayer}`}
          </div>

          <button
            className="restart-btn"
            onClick={restartGame}
          >
            ↻ Restart
          </button>
        </div>

        {(winner || draw) && (
          <div className="result-banner">
            {winner
              ? `${winner} WON THE GAME`
              : "MATCH DRAW"}
          </div>
        )}

        <div className="board">
          {board.map((value, index) => (
            <Square
              key={index}
              value={value}
              index={index}
              board={board}
              setBoard={setBoard}
              currentPlayer={currentPlayer}
              setCurrentPlayer={setCurrentPlayer}
              gameOver={winner || draw}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gametpage;