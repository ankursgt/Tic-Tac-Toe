import { useState } from "react"

export default function Player({ name, symbol, isActive, onNameChange }) {
  const [editClicked, setEditClicked] = useState(false);
  const [playerName, setPlayerName] = useState(name);

  const handleBtnClick = () => {
    setEditClicked((editing) => !editing);
    if (editClicked) {
      onNameChange(symbol, playerName);
    }
  }

  return (
    <li className={isActive ? 'active' : ''}>
      <span className="player">
        {editClicked ? <input type="text" value={playerName} onChange={(e => setPlayerName(e.target.value))} /> : <span className="player-name">{playerName}</span>}
        <span className="player-symbol">{symbol}</span>
      </span>
      <button onClick={handleBtnClick}>{editClicked ? 'Save' : 'Edit'}</button>
    </li>
  )
}