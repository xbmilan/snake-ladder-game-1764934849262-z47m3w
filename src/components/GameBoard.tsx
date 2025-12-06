import React, { useState } from 'react';
import { Player } from '../types';
import { snakes, ladders } from '../utils/gameData';
import './GameBoard.css';

interface GameBoardProps {
  players: Player[];
  setPlayers: React.Dispatch<React.SetStateAction<Player[]>>;
  onWinner: (player: Player) => void;
}

export default function GameBoard({ players, setPlayers, onWinner }: GameBoardProps) {
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [diceValue, setDiceValue] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [message, setMessage] = useState('');

  const rollDice = () => {
    if (isRolling) return;

    setIsRolling(true);
    setMessage('');
    
    let rolls = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rolls++;
      
      if (rolls >= 15) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        movePlayer(finalValue);
        setIsRolling(false);
      }
    }, 100);
  };

  const movePlayer = (steps: number) => {
    const currentPlayer = players[currentPlayerIndex];
    let newPosition = currentPlayer.position + steps;

    if (newPosition > 100) {
      setMessage(`${currentPlayer.name} needs exact number to win!`);
      setTimeout(() => {
        setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
      }, 2000);
      return;
    }

    const snake = snakes.find(s => s.start === newPosition);
    const ladder = ladders.find(l => l.start === newPosition);

    if (snake) {
      setMessage(`🐍 Oh no! ${currentPlayer.name} got bitten by a snake!`);
      newPosition = snake.end;
    } else if (ladder) {
      setMessage(`🪜 Yay! ${currentPlayer.name} climbed a ladder!`);
      newPosition = ladder.end;
    }

    const updatedPlayers = [...players];
    updatedPlayers[currentPlayerIndex] = { ...currentPlayer, position: newPosition };
    setPlayers(updatedPlayers);

    if (newPosition === 100) {
      setTimeout(() => {
        onWinner(currentPlayer);
      }, 1000);
      return;
    }

    setTimeout(() => {
      setCurrentPlayerIndex((currentPlayerIndex + 1) % players.length);
      setMessage('');
    }, 2000);
  };

  const renderBoard = () => {
    const cells = [];
    for (let row = 9; row >= 0; row--) {
      for (let col = 0; col < 10; col++) {
        const cellNumber = row % 2 === 1 
          ? row * 10 + (10 - col) 
          : row * 10 + col + 1;

        const playersOnCell = players.filter(p => p.position === cellNumber);
        const snake = snakes.find(s => s.start === cellNumber);
        const ladder = ladders.find(l => l.start === cellNumber);

        cells.push(
          <div
            key={cellNumber}
            className={`board-cell ${snake ? 'snake-cell' : ''} ${ladder ? 'ladder-cell' : ''}`}
          >
            <span className="cell-number">{cellNumber}</span>
            {snake && <div className="snake-indicator">🐍</div>}
            {ladder && <div className="ladder-indicator">🪜</div>}
            {playersOnCell.length > 0 && (
              <div className="players-container">
                {playersOnCell.map(player => (
                  <div
                    key={player.id}
                    className="player-token"
                    style={{ backgroundColor: player.color }}
                    title={player.name}
                  >
                    {player.name[0].toUpperCase()}
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }
    }
    return cells;
  };

  return (
    <div className="game-board-container">
      <div className="current-player-banner">
        <div className="current-player-info">
          <div
            className="current-player-avatar"
            style={{ backgroundColor: players[currentPlayerIndex]?.color }}
          >
            {players[currentPlayerIndex]?.name[0].toUpperCase()}
          </div>
          <div>
            <p className="current-player-label">Current Turn</p>
            <p className="current-player-name">{players[currentPlayerIndex]?.name}</p>
          </div>
        </div>
        <button
          className={`dice-button ${isRolling ? 'rolling' : ''}`}
          onClick={rollDice}
          disabled={isRolling}
        >
          {diceValue ? (
            <span className="dice-value">{diceValue}</span>
          ) : (
            <span className="dice-text">🎲 Roll</span>
          )}
        </button>
      </div>

      {message && (
        <div className="game-message">
          {message}
        </div>
      )}

      <div className="board-grid">
        {renderBoard()}
      </div>

      <div className="game-legend">
        <div className="legend-item">
          <span className="legend-icon">🐍</span>
          <span>Snake - Go Down</span>
        </div>
        <div className="legend-item">
          <span className="legend-icon">🪜</span>
          <span>Ladder - Go Up</span>
        </div>
      </div>
    </div>
  );
}