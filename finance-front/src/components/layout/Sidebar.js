// src/components/layout/Sidebar.js
import React from 'react';

function Sidebar({ currentView, onChangeView }) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Portfolio</h2>
      <nav>
        <button
          className={currentView === 'dashboard' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeView('dashboard')}
        >
          ダッシュボード
        </button>
        <button
          className={currentView === 'positions' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeView('positions')}
        >
          ポジション一覧
        </button>
        <button
          className={currentView === 'trades' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeView('trades')}
        >
          約定履歴
        </button>
        <button
          className={currentView === 'accounts' ? 'nav-btn active' : 'nav-btn'}
          onClick={() => onChangeView('accounts')}
        >
          口座管理
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;

