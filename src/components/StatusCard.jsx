import React, { useState } from 'react';

const StatusCard = ({ service }) => {
  const [showSparkline, setShowSparkline] = useState(false);
  
  const getLatencyPercent = () => {
    return Math.min((service.latency / 200) * 100, 100);
  };
  
  const getStatusText = () => {
    switch(service.status) {
      case 'operational': return '🟢 Operational';
      case 'degraded': return '🟡 Degraded';
      case 'down': return '🔴 Down';
      default: return 'Unknown';
    }
  };
  
  return (
    <div 
      className={`status-card ${service.status}`}
      onMouseEnter={() => setShowSparkline(true)}
      onMouseLeave={() => setShowSparkline(false)}
    >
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
      
      {showSparkline && service.history && service.history.length > 0 && (
        <div className="sparkline">
          {service.history.map((point, idx) => (
            <div 
              key={idx}
              className="spark-bar"
              style={{ 
                height: `${Math.min((point.latency / 200) * 40, 40)}px`,
                backgroundColor: point.status === 'down' ? '#ef4444' : 
                                point.status === 'degraded' ? '#f59e0b' : '#00ff9d'
              }}
            ></div>
          ))}
        </div>
      )}
    </div>
  );
};

export default StatusCard;