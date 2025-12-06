import React, { useState } from 'react';
import './PlayerSetup.css';

interface PlayerSetupProps {
  onStartGame: (playerNames: string[]) => void;
}

export default function PlayerSetup({ onStartGame }: PlayerSetupProps) {
  const [numPlayers, setNumPlayers] = useState(2);
  const [playerNames, setPlayerNames] = useState<string[]>(['', '']);

  const handleNumPlayersChange = (num: number) => {
    setNumPlayers(num);
    const newNames = Array(num).fill('').map((_, i) => 
      playerNames[i] || `Player ${i + 1}`
    );
    setPlayerNames(newNames);
  };

  const handleNameChange = (index: number, name: string) => {
    const newNames = [...playerNames];
    newNames[index] = name;
    setPlayerNames(newNames);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalNames = playerNames.map((name, i) => 
      name.trim() || `Player ${i + 1}`
    );
    onStartGame(finalNames);
  };

  return (
    <div className="player-setup">
      <div className="setup-card">
        <h2 className="setup-title">🎮 Game Setup</h2>
        <p className="setup-subtitle">Configure your game settings</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Number of Players</label>
            <div className="player-count-buttons">
              {[2, 3, 4, 5, 6].map(num => (
                <button
                  key={num}
                  type="button"
                  className={`count-button ${numPlayers === num ? 'active' : ''}`}
                  onClick={() => handleNumPlayersChange(num)}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Player Names</label>
            <div className="player-inputs">
              {playerNames.map((name, index) => (
                <div key={index} className="player-input-group">
                  <div 
                    className="player-avatar"
                    style={{ 
                      backgroundColor: ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCF7F', '#A78BFA', '#FB923C'][index % 6]
                    }}
                  >
                    {(name || `Player ${index + 1}`)[0].toUpperCase()}
                  </div>
                  <input
                    type="text"
                    className="player-input"
                    placeholder={`Player ${index + 1}`}
                    value={name}
                    onChange={(e) => handleNameChange(index, e.target.value)}
                    maxLength={20}
                  />
                </div>
              ))}
            </div>
          </div>

          <button type="submit" className="start-button">
            🚀 Start Game
          </button>
        </form>

        <div className="game-rules">
          <h3 className="rules-title">📜 Quick Rules</h3>
          <ul className="rules-list">
            <li>🎲 Roll the dice to move your token</li>
            <li>🪜 Climb ladders to move up faster</li>
            <li>🐍 Avoid snakes or slide down</li>
            <li>🏆 First to reach 100 wins!</li>
          </ul>
        </div>
      </div>
    </div>
  );
}