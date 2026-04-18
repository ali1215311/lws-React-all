import { useState } from "react";
import Board from "./Board";

const Game = () => {
  const [history, setHistory] = useState([
    Array.from({ length: 9 }, () => null),
  ]);

  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);
  const playingX = currentMoveIndex % 2 == 0;
  const currentMove = history[currentMoveIndex];
  const winner = calculateWinner(currentMove);

  const handleSquareClick = (index) => {
    if (currentMove[index] || winner) return;
    const nextMove = [...currentMove];
    nextMove[index] = playingX ? "X" : "O";
    // const newHistory = [...history, nextMove];
    const newHistory = [...history.slice(0, currentMoveIndex + 1), nextMove];
    setHistory(newHistory);
    setCurrentMoveIndex(newHistory.length - 1);
  };

  const gotoMove = (index) => {
    setCurrentMoveIndex(index);
  };
  return (
    <>
      <div className="flex gap-10 justify-center items-center">
        <Board
          currentMove={currentMove}
          onSquareClick={handleSquareClick}
          playingX={playingX}
          winner={winner}
        />
        <div>
          <h2>History:</h2>
          <ol>
            {history.map((move, index) => (
              <li key={index}>
                <button
                  onClick={() => gotoMove(index)}
                  className="cursor-pointer"
                >
                  {index > 0 ? `Go to move: ${index}` : `Start the game`}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </>
  );
};
export default Game;

const calculateWinner = (squares) => {
  const winningBlocks = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let i = 0; i < winningBlocks.length; i++) {
    const [a, b, c] = winningBlocks[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
};
