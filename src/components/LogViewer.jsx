import React from 'react';

const LogViewer = ({ logs }) => {
  const clearLogs = () => {
    window.location.reload();
  };
  
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };
  
  const getLogIcon = (type) => {
    switch(type) {
      case 'success': return '✅';
      case 'warning': return '⚠️';
      case 'error': return '❌';
      default: return 'ℹ️';
    }
  };
  
  return (
    <div className="log-viewer">
      <div className="log-header">
        <div className="section-title">
          <span>📋</span> System Logs
        </div>
        <button className="clear-logs" onClick={clearLogs}>
          Clear all
        </button>
      </div>
      <div className="logs-list">
        {logs.length === 0 ? (
          <div className="log-entry">
            <span className="log-message">No logs yet. Waiting for events...</span>
          </div>
        ) : (
          logs.map(log => (
            <div key={log.id} className={`log-entry ${log.type}`}>
              <span className="log-time">[{formatTime(log.timestamp)}]</span>
              <span className="log-message">
                {getLogIcon(log.type)} {log.message}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LogViewer;