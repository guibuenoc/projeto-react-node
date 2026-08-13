import { useState } from 'react';
import './App.css';

function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (squares[index] || calculateWinner(squares)) {
      return;
    }
    const newSquares = [...squares];
    newSquares[index] = isXNext ? 'X' : 'O';
    setSquares(newSquares);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setSquares(Array(9).fill(null));
    setIsXNext(true);
  };

  const winner = calculateWinner(squares);
  const isBoardFull = squares.every(square => square !== null);
  
  let status;
  if (winner) {
    status = `Vencedor: ${winner}`;
  } else if (isBoardFull) {
    status = 'Empate!';
  } else {
    status = `Próximo jogador: ${isXNext ? 'X' : 'O'}`;
  }

  return (
    <div className="App">
      <div className="game-container">
        <h1>Jogo da Velha</h1>
        <div className="status">{status}</div>
        <div className="board">
          {squares.map((square, index) => (
            <button
              key={index}
              className="square"
              onClick={() => handleClick(index)}
            >
              {square}
            </button>
          ))}
        </div>
        <button className="reset-button" onClick={resetGame}>
          Novo Jogo
        </button>
      </div>
    </div>
  );
}

export default App;
