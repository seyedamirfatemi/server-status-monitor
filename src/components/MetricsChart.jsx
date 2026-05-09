import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const MetricsChart = ({ services }) => {
  const getChartData = () => {
    const maxHistory = Math.max(...services.map(s => s.history?.length || 0));
    const data = [];
    
    for (let i = 0; i < maxHistory; i++) {
      const point = { time: i };
      services.forEach(service => {
        if (service.history && service.history[i]) {
          point[service.name] = service.history[i].latency;
        }
      });
      data.push(point);
    }
    
    return data;
  };
  
  const colors = ['#00ff9d', '#00b8ff', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];
  
  return (
    <div>
      <div className="section-title">
        <span>📈</span> Latency History (Last 20 updates)
      </div>
      <div className="chart-container">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={getChartData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 157, 0.1)" />
            <XAxis dataKey="time" stroke="rgba(0, 255, 157, 0.4)" />
            <YAxis stroke="rgba(0, 255, 157, 0.4)" unit="ms" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0a0e27', 
                borderColor: '#00ff9d',
                color: '#00ff9d'
              }}
            />
            <Legend wrapperStyle={{ color: '#00ff9d' }} />
            {services.map((service, idx) => (
              <Line 
                key={service.id}
                type="monotone"
                dataKey={service.name}
                stroke={colors[idx % colors.length]}
                strokeWidth={2}
                dot={false}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default MetricsChart;