import Square from "./Square";

const Board = ({ currentMove, playingX, onSquareClick, winner }) => {
  return (
    <>
      <div>
        <h2 className="my-2">
          {winner ? `Winner: ${winner}` : playingX ? "Player: X" : "Player: O"}
        </h2>
        <div className="grid grid-cols-3 gap-2 w-52">
          {currentMove.map((square, index) => (
            <Square
              key={index}
              square={square}
              onClick={() => onSquareClick(index)}
            />
          ))}
        </div>
      </div>
    </>
  );
};
export default Board;

// import { useState } from "react";
// import Square from "./Square";

// const Board = () => {
//   const [squares, setSquares] = useState(Array.from({ length: 9 }, () => null));
//   const [playingX, setPlayingX] = useState(true);

//   const winner = calculateWinner(squares);

//   const handleSquareClick = (index) => {
//     if (squares[index] || winner) return;
//     const nextSquares = [...squares];
//     nextSquares[index] = playingX ? "X" : "O";

//     setPlayingX(!playingX);
//     setSquares(nextSquares);
//   };
//   return (
//     <>
//       <div>
//         <h2 className="my-2">
//           {winner ? `Winner: ${winner}` : playingX ? "Player: X" : "Player: O"}
//         </h2>
//         <div className="grid grid-cols-3 gap-2 w-52">
//           {squares.map((square, index) => (
//             <Square
//               key={index}
//               square={square}
//               onClick={() => handleSquareClick(index)}
//             />
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };
// export default Board;

// const calculateWinner = (squares) => {
//   const winningBlocks = [
//     [0, 1, 2],
//     [3, 4, 5],
//     [6, 7, 8],
//     [0, 3, 6],
//     [1, 4, 7],
//     [2, 5, 8],
//     [0, 4, 8],
//     [2, 4, 6],
//   ];
//   for (let i = 0; i < winningBlocks.length; i++) {
//     const [a, b, c] = winningBlocks[i];
//     if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
//       return squares[a];
//     }
//   }
//   return null;
// };
