import React, { useEffect } from 'react';
import { Player } from '../types';
import './WinnerModal.css';

interface WinnerModalProps {
  winner: Player;
  onRestart: () => void;
}

export default function WinnerModal({ winner, onRestart }: WinnerModalProps) {
  useEffect(() => {
    const confettiInterval = setInterval(() => {
      createConfetti();
    }, 100);

    setTimeout(() => {
      clearInterval(confettiInterval);
    }, 3000);

    return () => clearInterval(confettiInterval);
  }, []);

  const createConfetti = () => {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
    confetti.style.backgroundColor = ['#FF6B6B', '#4ECDC4', '#FFD93D', '#6BCF7F', '#A78BFA'][Math.floor(Math.random() * 5)];
    document.querySelector('.winner-modal')?.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  };

  return (
    <div className="winner-modal-overlay">
      <div className="winner-modal">
        <div className="winner-content">
          <div className="trophy-animation">🏆</div>
          <h1 className="winner-title">Congratulations!</h1>
          <div 
            className="winner-avatar"
            style={{ backgroundColor: winner.color }}
          >
            {winner.name[0].toUpperCase()}
          </div>
          <h2 className="winner-name">{winner.name}</h2>
          <p className="winner-message">You are the champion! 🎉</p>
          
          <div className="winner-stats">
            <div className="winner-stat">
              <span className="stat-icon">🎯</span>
              <span className="stat-text">Victory Achieved!</span>
            </div>
            <div className="winner-stat">
              <span className="stat-icon">⭐</span>
              <span className="stat-text">100/100 Position</span>
            </div>
          </div>

          <button className="play-again-button" onClick={onRestart}>
            🎮 Play Again
          </button>
        </div>
      </div>
    </div>
  );
}