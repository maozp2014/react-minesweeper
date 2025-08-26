import React from 'react';
import { GameProvider } from '@/contexts/GameContext';
import { GameHeader, GameBoard } from '@/components';
import '@/styles/App.css';

const App: React.FC = () => {
  return (
    <GameProvider>
      <div className="app">
        <header className="app-header">
          <h1>React 扫雷游戏</h1>
        </header>
        <main className="app-main">
          <div className="game-container">
            <GameHeader />
            <GameBoard />
          </div>
        </main>
        <footer className="app-footer">
          <p>基于 React + TypeScript 开发</p>
        </footer>
      </div>
    </GameProvider>
  );
};

export default App;