function Log({logArray}) {
  return (
    <ol id="log">
        {logArray.map(item => <li key={item.move.rowIndex + '-' + item.move.columnIndex}>
            {item.player} selected {item.move.rowIndex}, {item.move.columnIndex}</li>)
            }
    </ol>
  )
}

export default Log