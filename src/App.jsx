import React, { useState, useEffect, useCallback } from 'react';

const App = () => {
  const [services, setServices] = useState([
    { id: 1, name: 'API Gateway', status: 'operational', latency: 45, uptime: 99.98, icon: '🌐', history: [] },
    { id: 2, name: 'Database', status: 'operational', latency: 23, uptime: 99.95, icon: '🗄️', history: [] },
    { id: 3, name: 'Redis Cache', status: 'operational', latency: 12, uptime: 99.99, icon: '⚡', history: [] },
    { id: 4, name: 'CDN Network', status: 'operational', latency: 89, uptime: 99.92, icon: '📡', history: [] },
    { id: 5, name: 'Auth Service', status: 'degraded', latency: 156, uptime: 99.87, icon: '🔐', history: [] },
    { id: 6, name: 'Queue Worker', status: 'operational', latency: 34, uptime: 99.97, icon: '📨', history: [] }
  ]);

  const [logs, setLogs] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [notificationEnabled, setNotificationEnabled] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [terminalView, setTerminalView] = useState(false);

  const addLog = useCallback((message, type = 'info') => {
    const newLog = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      message,
      type
    };
    setLogs(prev => [newLog, ...prev].slice(0, 50));
  }, []);

  const generateRandomLatency = () => {
    return Math.floor(Math.random() * 150) + 10;
  };

  const generateRandomStatus = () => {
    const rand = Math.random();
    if (rand < 0.85) return 'operational';
    if (rand < 0.95) return 'degraded';
    return 'down';
  };

  const updateServices = useCallback(() => {
    setServices(prevServices => {
      return prevServices.map(service => {
        const newStatus = generateRandomStatus();
        const newLatency = generateRandomLatency();
        const oldStatus = service.status;
        
        const newHistory = [...(service.history || []), {
          timestamp: Date.now(),
          latency: newLatency,
          status: newStatus
        }].slice(-20);
        
        if (oldStatus !== newStatus) {
          const statusMessage = {
            operational: '✅ Service recovered',
            degraded: '⚠️ Performance degraded',
            down: '🔴 Service down'
          };
          addLog(`[${service.name}] ${statusMessage[newStatus]} (Latency: ${newLatency}ms)`, newStatus === 'down' ? 'error' : 'warning');
          
          if (notificationEnabled && Notification.permission === 'granted' && newStatus === 'down') {
            new Notification(`⚠️ ${service.name} is down!`, {
              body: `Service ${service.name} is currently unavailable. Latency: ${newLatency}ms`
            });
          }
        }
        
        return {
          ...service,
          status: newStatus,
          latency: newLatency,
          uptime: parseFloat((service.uptime + (Math.random() - 0.5) * 0.05).toFixed(2)),
          history: newHistory
        };
      });
    });
    setLastUpdated(new Date());
  }, [addLog, notificationEnabled]);

  const refreshManually = () => {
    updateServices();
    addLog('Manually refreshed service status', 'info');
  };

  const resetToOperational = () => {
    setServices(prev => prev.map(service => ({
      ...service,
      status: 'operational',
      latency: generateRandomLatency(),
      history: []
    })));
    addLog('All services have been reset to operational status', 'success');
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      setNotificationEnabled(permission === 'granted');
      if (permission === 'granted') {
        addLog('Desktop notifications enabled', 'success');
      }
    }
  };

  const clearLogs = () => {
    setLogs([]);
    addLog('Logs cleared', 'info');
  };

  useEffect(() => {
    updateServices();
    let interval;
    if (autoRefresh) {
      interval = setInterval(() => {
        updateServices();
      }, 8000);
    }
    return () => clearInterval(interval);
  }, [autoRefresh, updateServices]);

  useEffect(() => {
    if ('Notification' in window && Notification.permission === 'granted') {
      setNotificationEnabled(true);
    }
  }, []);

  const getOverallStatus = () => {
    const downCount = services.filter(s => s.status === 'down').length;
    const degradedCount = services.filter(s => s.status === 'degraded').length;
    
    if (downCount > 0) return { text: 'Service Interruption', color: '#ef4444', icon: '🔴' };
    if (degradedCount > 0) return { text: 'Degraded Performance', color: '#f59e0b', icon: '⚠️' };
    return { text: 'All Systems Operational', color: '#10b981', icon: '✅' };
  };

  const overall = getOverallStatus();
  const avgLatency = Math.round(services.reduce((sum, s) => sum + s.latency, 0) / services.length);
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString();
  };

  return (
    <div className={`app ${terminalView ? 'terminal-mode' : ''}`}>

      <div className="header">
        <div className="logo">
          <span className="icon">🖥️</span>
          <h1>EarthHost<span className="cursor">_</span></h1>
        </div>
        <div className="header-controls">
          <button className={`control-btn ${terminalView ? 'active' : ''}`} onClick={() => setTerminalView(!terminalView)}>
            💻 Terminal Mode
          </button>
          <button className={`control-btn ${autoRefresh ? 'active' : ''}`} onClick={() => setAutoRefresh(!autoRefresh)}>
            🔄 Auto Refresh
          </button>
          <button className="control-btn" onClick={refreshManually}>
            🔃 Refresh
          </button>
          <button className="control-btn" onClick={resetToOperational}>
            🔧 Reset
          </button>
          <button className={`control-btn ${notificationEnabled ? 'active' : ''}`} onClick={requestNotificationPermission}>
            🔔 Notify
          </button>
        </div>
        <div className="last-updated">
          Last update: {lastUpdated.toLocaleTimeString()}
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">System Status</span>
          <span className="stat-value" style={{ color: overall.color }}>
            {overall.icon} {overall.text}
          </span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Avg Latency</span>
          <span className="stat-value">{avgLatency} <span className="stat-unit">ms</span></span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Services</span>
          <span className="stat-value">{services.length}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Uptime</span>
          <span className="stat-value">99.9<span className="stat-unit">%</span></span>
        </div>
      </div>

      <div className="services-grid">
        {services.map(service => {
          const getStatusText = () => {
            switch(service.status) {
              case 'operational': return '🟢 Operational';
              case 'degraded': return '🟡 Degraded';
              case 'down': return '🔴 Down';
              default: return 'Unknown';
            }
          };
          
          const getLatencyPercent = () => {
            return Math.min((service.latency / 200) * 100, 100);
          };
          
          return (
            <div key={service.id} className={`status-card ${service.status}`}>
              <div className="card-header">
                <div className="service-name">
                  <span className="service-icon">{service.icon}</span>
                  <span>{service.name}</span>
                </div>
                <div className={`status-badge ${service.status}`}>
                  {getStatusText()}
                </div>
              </div>
              
              <div className="card-metrics">
                <div className="metric">
                  <span className="metric-label">Latency</span>
                  <span className="metric-value">{service.latency}<span className="metric-unit">ms</span></span>
                </div>
                <div className="metric">
                  <span className="metric-label">Uptime</span>
                  <span className="metric-value">{service.uptime}<span className="metric-unit">%</span></span>
                </div>
              </div>
              
              <div className="latency-bar">
                <div className="latency-fill" style={{ width: `${getLatencyPercent()}%` }}></div>
              </div>
              
              {service.history && service.history.length > 0 && (
                <div className="sparkline">
                  {service.history.slice(-15).map((point, idx) => (
                    <div 
                      key={idx}
                      className="spark-bar"
                      style={{ 
                        height: `${Math.min((point.latency / 200) * 35, 35)}px`,
                        backgroundColor: point.status === 'down' ? '#ef4444' : 
                                        point.status === 'degraded' ? '#f59e0b' : '#00ff9d'
                      }}
                    ></div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="charts-section">
        <div className="section-title">
          <span>📊</span> Current Latency Overview
        </div>
        <div className="simple-chart">
          {services.map(service => (
            <div key={service.id} className="chart-bar-item">
              <div className="chart-bar-label">{service.name}</div>
              <div className="chart-bar-container">
                <div 
                  className="chart-bar-fill"
                  style={{ 
                    width: `${Math.min((service.latency / 250) * 100, 100)}%`,
                    backgroundColor: service.status === 'down' ? '#ef4444' :
                                    service.status === 'degraded' ? '#f59e0b' : '#00ff9d'
                  }}
                >
                  <span className="chart-bar-value">{service.latency}ms</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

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
            logs.map(log => {
              const getLogIcon = () => {
                switch(log.type) {
                  case 'success': return '✅';
                  case 'warning': return '⚠️';
                  case 'error': return '❌';
                  default: return 'ℹ️';
                }
              };
              return (
                <div key={log.id} className={`log-entry ${log.type}`}>
                  <span className="log-time">[{formatTime(log.timestamp)}]</span>
                  <span className="log-message">
                    {getLogIcon()} {log.message}
                  </span>
                </div>
              );
            })
          )}
        </div>
      </div>

      <footer className="footer">
        <p>Coded By <strong>SeYeD AmiR</strong> With ❤️</p>
        <a href="https://github.com/seyedamirfatemi" target="_blank" rel="noopener noreferrer">
          <i className="fab fa-github"></i> github.com/seyedamirfatemi
        </a>
      </footer>
    </div>
  );
};

export default App;