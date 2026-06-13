import React from "react";
import "./Square.css";

const Square = ({
  value,
  index,
  board,
  setBoard,
  currentPlayer,
  setCurrentPlayer,
  gameOver,
}) => {
  const handleClick = () => {
    if (value || gameOver) return;

    const newBoard = [...board];
    newBoard[index] = currentPlayer;

    setBoard(newBoard);

    setCurrentPlayer(
      currentPlayer === "O" ? "X" : "O"
    );
  };

  return (
    <div
      className="square"
      onClick={handleClick}
    >
      {value}
    </div>
  );
};

export default Square;