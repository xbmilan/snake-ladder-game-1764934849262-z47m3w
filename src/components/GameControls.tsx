import React from 'react';
import { Player } from '../types';
import './GameControls.css';

interface GameControlsProps {
  players: Player[];
  onRestart: () => void;
}

export default function GameControls({ players, onRestart }: GameControlsProps) {
  const sortedPlayers = [...players].sort((a, b) => b.position - a.position);

  return (
    <div className="game-controls">
      <div className="controls-card">
        <h2 className="controls-title">🏆 Leaderboard</h2>
        
        <div className="leaderboard">
          {sortedPlayers.map((player, index) => (
            <div key={player.id} className="leaderboard-item">
              <div className="rank-badge">#{index + 1}</div>
              <div 
                className="player-avatar-small"
                style={{ backgroundColor: player.color }}
              >
                {player.name[0].toUpperCase()}
              </div>
              <div className="player-info">
                <p className="player-name">{player.name}</p>
                <p className="player-position">Position: {player.position}</p>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar-fill"
                  style={{ 
                    width: `${player.position}%`,
                    backgroundColor: player.color
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <button className="restart-button" onClick={onRestart}>
          🔄 New Game
        </button>

        <div className="game-stats">
          <h3 className="stats-title">📊 Game Stats</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Players</span>
              <span className="stat-value">{players.length}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Leader</span>
              <span className="stat-value">{sortedPlayers[0]?.name}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Top Score</span>
              <span className="stat-value">{sortedPlayers[0]?.position}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}