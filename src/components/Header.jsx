import React from 'react';

const Header = ({ terminalView, setTerminalView, autoRefresh, setAutoRefresh, onRefresh, onReset, onNotify, notificationEnabled, lastUpdated }) => {
  return (
    <div className="header">
      <div className="logo">
        <span className="icon">🖥️</span>
        <h1>EarhHost<span className="cursor">_</span></h1>
      </div>
      <div className="header-controls">
        <button className={`control-btn ${terminalView ? 'active' : ''}`} onClick={() => setTerminalView(!terminalView)}>
          💻 Terminal Mode
        </button>
        <button className={`control-btn ${autoRefresh ? 'active' : ''}`} onClick={() => setAutoRefresh(!autoRefresh)}>
          🔄 Auto Refresh
        </button>
        <button className="control-btn" onClick={onRefresh}>
          🔃 Refresh
        </button>
        <button className="control-btn" onClick={onReset}>
          🔧 Reset
        </button>
        <button className={`control-btn ${notificationEnabled ? 'active' : ''}`} onClick={onNotify}>
          🔔 Notify
        </button>
      </div>
      <div className="last-updated">
        Last update: {lastUpdated.toLocaleTimeString()}
      </div>
    </div>
  );
};

export default Header;