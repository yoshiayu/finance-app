// src/App.js
import React, { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import DashboardPage from './pages/DashboardPage';
import PositionsPage from './pages/PositionsPage';
import TradesPage from './pages/TradesPage';
import AccountsPage from './pages/AccountsPage';
import './App.css';

function App() {
  const [view, setView] = useState('dashboard');

  const renderView = () => {
    switch (view) {
      case 'dashboard':
        return <DashboardPage />;
      case 'positions':
        return <PositionsPage />;
      case 'trades':
        return <TradesPage />;
      case 'accounts':
        return <AccountsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="app-root">
      <Sidebar currentView={view} onChangeView={setView} />
      <div className="app-main">
        <TopBar />
        <div className="app-content">{renderView()}</div>
      </div>
    </div>
  );
}

export default App;
