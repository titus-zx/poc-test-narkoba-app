import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from 'recharts';

const MonthlyTestingChart = () => {
  const data = [
    { month: 'Jan', positive: 200, negative: 1200, total: 1400 },
    { month: 'Feb', positive: 250, negative: 1400, total: 1650 },
    { month: 'Mar', positive: 220, negative: 1100, total: 1320 },
    { month: 'Apr', positive: 240, negative: 1200, total: 1440 },
    { month: 'May', positive: 280, negative: 1350, total: 1630 },
    { month: 'Jun', positive: 320, negative: 1480, total: 1800 },
    { month: 'Jul', positive: 380, negative: 1620, total: 2000 },
    { month: 'Aug', positive: 425, negative: 1700, total: 2125 },
    { month: 'Sep', positive: 400, negative: 1500, total: 1900 },
    { month: 'Oct', positive: 350, negative: 1350, total: 1700 },
    { month: 'Nov', positive: 300, negative: 1350, total: 1650 },
    { month: 'Dec', positive: 280, negative: 1120, total: 1400 }
  ];

  const currentMonth = data[7]; // August data for the highlight

  return (
    <div className="chart-container monthly-chart">
      <div className="chart-header">
        <h3 className="chart-title">Monthly Testing Results</h3>
      </div>
      
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#718096' }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#718096' }}
          />
          <Line 
            type="monotone" 
            dataKey="positive" 
            stroke="#ff6b35" 
            strokeWidth={2}
            dot={{ fill: '#ff6b35', r: 3 }}
            activeDot={{ r: 6, fill: '#ff6b35' }}
          />
          <Line 
            type="monotone" 
            dataKey="negative" 
            stroke="#4ecdc4" 
            strokeWidth={2}
            dot={{ fill: '#4ecdc4', r: 3 }}
            activeDot={{ r: 6, fill: '#4ecdc4' }}
          />
          <Line 
            type="monotone" 
            dataKey="total" 
            stroke="#a8a8a8" 
            strokeWidth={2}
            dot={{ fill: '#a8a8a8', r: 3 }}
            activeDot={{ r: 6, fill: '#a8a8a8' }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="chart-legend">
        <div className="legend-item">
          <div className="legend-dot legend-positive"></div>
          <span>positive</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot legend-negative"></div>
          <span>negative</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot legend-total"></div>
          <span>total</span>
        </div>
      </div>

      {/* Stats Card */}
      <div style={{ position: 'absolute', top: '80px', right: '50px', zIndex: 10 }}>
        <div className="stats-card" style={{ width: '140px', padding: '15px' }}>
          <div className="stats-header">
            <div className="stats-month">Aug</div>
          </div>
          <div className="stats-values">
            <div className="stats-item">
              positive:<span className="stats-value">{currentMonth.positive}</span>
            </div>
            <div className="stats-item">
              negative:<span className="stats-value">{currentMonth.negative}</span>
            </div>
            <div className="stats-item">
              total:<span className="stats-value">{currentMonth.total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyTestingChart;