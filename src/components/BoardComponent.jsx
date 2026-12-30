import calculateWinner from "../calculateWinner";
import SectionComponent from "./SectionComponent";
import SquareComponent from "./SquareComponent";
import StatusComponent from "./StatusComponent";

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

export default function BoardComponent({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }

    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);

  // Find which three squares form the winning line
  let winningSquares = null;
  if (winner) {
    for (let i = 0; i < WINNING_LINES.length; i++) {
      const [a, b, c] = WINNING_LINES[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        winningSquares = [a, b, c];
        break;
      }
    }
  }

  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  const isWinningSquare = (index) =>
    winningSquares ? winningSquares.includes(index) : false;

  return (
    <>
      <StatusComponent status={status} winner={winner} />
      <SectionComponent sectionClassName="board-row">
        <SquareComponent
          value={squares[0]}
          onSquareClick={() => handleClick(0)}
          isWinner={isWinningSquare(0)}
          disabled={!!winner}
        />
        <SquareComponent
          value={squares[1]}
          onSquareClick={() => handleClick(1)}
          isWinner={isWinningSquare(1)}
          disabled={!!winner}
        />
        <SquareComponent
          value={squares[2]}
          onSquareClick={() => handleClick(2)}
          isWinner={isWinningSquare(2)}
          disabled={!!winner}
        />
      </SectionComponent>

      <SectionComponent sectionClassName="board-row">
        <SquareComponent
          value={squares[3]}
          onSquareClick={() => handleClick(3)}
          isWinner={isWinningSquare(3)}
          disabled={!!winner}
        />
        <SquareComponent
          value={squares[4]}
          onSquareClick={() => handleClick(4)}
          isWinner={isWinningSquare(4)}
          disabled={!!winner}
        />
        <SquareComponent
          value={squares[5]}
          onSquareClick={() => handleClick(5)}
          isWinner={isWinningSquare(5)}
          disabled={!!winner}
        />
      </SectionComponent>

      <SectionComponent sectionClassName="board-row">
        <SquareComponent
          value={squares[6]}
          onSquareClick={() => handleClick(6)}
          isWinner={isWinningSquare(6)}
          disabled={!!winner}
        />
        <SquareComponent
          value={squares[7]}
          onSquareClick={() => handleClick(7)}
          isWinner={isWinningSquare(7)}
          disabled={!!winner}
        />
        <SquareComponent
          value={squares[8]}
          onSquareClick={() => handleClick(8)}
          isWinner={isWinningSquare(8)}
          disabled={!!winner}
        />
      </SectionComponent>
    </>
  );
}
