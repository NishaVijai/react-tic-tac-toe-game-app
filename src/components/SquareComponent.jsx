export default function SquareComponent({ value, onSquareClick, isWinner, disabled }) {
  return (
    <button
      className={`square${isWinner ? " winner" : ""}`}
      onClick={onSquareClick}
      disabled={disabled}
    >
      {value}
    </button>
  );
}
