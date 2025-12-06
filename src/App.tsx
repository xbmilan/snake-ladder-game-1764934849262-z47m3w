import React, { useState } from 'react';
import GameBoard from './components/GameBoard';
import PlayerSetup from './components/PlayerSetup';
import GameControls from './components/GameControls';
import WinnerModal from './components/WinnerModal';
import { Player } from './types';

export default function App() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [winner, setWinner] = useState<Player | null>(null);

  const handleStartGame = (playerNames: string[]) => {
    const newPlayers: Player[] = playerNames.map((name, index) => ({
      id: index + 1,
      name,
      position: 0,
      color: getPlayerColor(index),
    }));
    setPlayers(newPlayers);
    setGameStarted(true);
  };

  const getPlayerColor = (index: number): string => {
    const colors = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCF7F', '#A78BFA', '#FB923C'];
    return colors[index % colors.length];
  };

  const handleRestart = () => {
    setGameStarted(false);
    setPlayers([]);
    setWinner(null);
  };

  const handleWinner = (player: Player) => {
    setWinner(player);
  };

  return (
    <div className="app">
      <div className="app-header">
        <h1 className="app-title">🐍 Snake & Ladder Game 🪜</h1>
        <p className="app-subtitle">A Classic Board Game Experience</p>
      </div>

      {!gameStarted ? (
        <PlayerSetup onStartGame={handleStartGame} />
      ) : (
        <div className="game-container">
          <GameBoard players={players} setPlayers={setPlayers} onWinner={handleWinner} />
          <GameControls players={players} onRestart={handleRestart} />
        </div>
      )}

      {winner && <WinnerModal winner={winner} onRestart={handleRestart} />}
    </div>
  );
}