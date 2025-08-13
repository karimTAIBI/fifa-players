import React from "react";
import PlayersList from "./PlayersList";
import "./App.css";

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="fifa-text">FIFA</span>
            <span className="players-text">Players</span>
          </h1>
          <p className="app-subtitle">Discover the world's best football players</p>
        </div>
      </header>
      <main className="app-main">
        <PlayersList />
      </main>
    </div>
  );
}

export default App;
