import React from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const AgeRangeChart = () => {
  const data = [
    { ageGroup: 'Kid (0-12)', value: 50 },
    { ageGroup: 'Teenage (13-19)', value: 250 },
    { ageGroup: 'Adult (20-59)', value: 780 },
    { ageGroup: 'Old (60+)', value: 180 }
  ];

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Positive Results by Age Range</h3>
      </div>
      
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <XAxis 
            dataKey="ageGroup" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 9, fill: '#718096' }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#718096' }}
          />
          <Area 
            type="monotone" 
            dataKey="value" 
            stroke="#ff6b35" 
            strokeWidth={2}
            fill="url(#colorGradient)"
          />
          <defs>
            <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff6b35" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ff6b35" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
        </AreaChart>
      </ResponsiveContainer>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-dot legend-positive"></div>
          <span>positive</span>
        </div>
      </div>
    </div>
  );
};

export default AgeRangeChart;