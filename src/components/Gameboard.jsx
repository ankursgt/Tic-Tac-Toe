export default function Gameboard({ onChancePlayed, board }) {
  return (
    <ol id='game-board'>
      {board.map((row, rowIndex) => <li key={rowIndex}>
        <ol>
          {row.map((playerSymbol, colIndex) => <li key={colIndex}><button onClick={() => onChancePlayed(rowIndex, colIndex)} disabled={!!playerSymbol}>{playerSymbol}</button></li>)}
        </ol>
      </li>)}
    </ol>
  )
}
