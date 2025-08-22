import React from 'react';
import '@/styles/App.css';

const App: React.FC = () => {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React 扫雷游戏</h1>
        <p>正在开发中...</p>
      </header>
      <main className="app-main">
        <div className="game-container">
          {/* 游戏组件将在这里实现 */}
          <div className="placeholder">
            🚧 游戏界面开发中 🚧
          </div>
        </div>
      </main>
      <footer className="app-footer">
        <p>基于 React + TypeScript 开发</p>
      </footer>
    </div>
  );
};

export default App;