import { useState } from "react"
import Gameboard from "./components/Gameboard"
import Player from "./components/Player"
import Log from "./components/Log";
import GameOver from "./components/GameOver";

function getActivePlayer(turns) {
  let currentPlayer = 'X';
  if (turns.length && turns[0].player === 'X') {
    currentPlayer = 'O';
  }
  return currentPlayer;
}

const PLAYERS = { X: 'Player 1', O: 'Player 2' };


const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

const winingCombinations = [
  [[0, 0], [0, 1], [0, 2]],
  [[1, 0], [1, 1], [1, 2]],
  [[2, 0], [2, 1], [2, 2]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 1], [1, 1], [2, 1]],
  [[0, 2], [1, 2], [2, 2]],
  [[0, 0], [1, 1], [2, 2]],
  [[0, 2], [1, 1], [2, 0]]
]

function App() {
  const [players, setPlayers] = useState(PLAYERS);
  const [turns, setTurns] = useState([]);
  const activePlayer = getActivePlayer(turns);

  /*Using map to avoid reference issue with nested arrays. 
  Spread operator only creates a shallow copy of the array, so the inner arrays would still be referenced. 
  By using map to create new inner arrays, we ensure that we have a completely independent copy of the game board.
  */
  let gameBoard = [...initialGameBoard].map(row => [...row]);
  let winner;

  for (let turn of turns) {
    const { player, move } = turn;
    gameBoard[move.rowIndex][move.columnIndex] = player;
  }

  let checkarr = [];
  gameBoard.forEach((row, rowIndex) => {
    row.forEach((column, colIndex) => {
      if (column !== null) {
        checkarr.push({ [column]: [rowIndex, colIndex] });
      }

    })


  })
  const obj = checkarr.reduce((acc, obj) => {
    const key = Object.keys(obj);
    acc[key].push(obj[key]);
    return acc;
  }, { X: [], O: [] })
  // console.log(obj);
  for (const key in obj) {
    console.log(players);
    for (const combination of winingCombinations) {
      if (combination.every(([row, column]) => obj[key].some(([a, b]) => a === row && b === column))) {
        winner = players[key];
        break;
      }
    }
  }


  const isDraw = turns.length === 9 && !winner;

  const handlePlayerNameChange = (symbol, newName) => {
    setPlayers(prevPlayers => ({
      ...prevPlayers,
      [symbol]: newName
    }));
  };
  const handlePlayerChance = (row, column) => {
    setTurns((prevTurns) => {
      const currentPlayer = getActivePlayer(prevTurns);
      return [{ player: currentPlayer, move: { rowIndex: row, columnIndex: column } }, ...prevTurns]
    });
  }

  const handleRematch = () => {
    setTurns([]);
    gameBoard = initialGameBoard;
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name={PLAYERS.X} symbol="X" isActive={activePlayer === 'X'} onNameChange={handlePlayerNameChange} ></Player>
          <Player name={PLAYERS.O} symbol="O" isActive={activePlayer === 'O'} onNameChange={handlePlayerNameChange} ></Player>
        </ol>
        <div>{(winner || isDraw) && <GameOver winner={winner} onRematch={handleRematch} />}</div>
        <Gameboard onChancePlayed={handlePlayerChance} board={gameBoard} />
      </div>
      <Log logArray={turns} />
    </main>
  )
}

export default App
