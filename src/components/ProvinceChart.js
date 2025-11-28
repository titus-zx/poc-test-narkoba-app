import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const ProvinceChart = () => {
  const data = [
    { name: 'Province A', value: 420 },
    { name: 'Province B', value: 380 },
    { name: 'Province C', value: 350 },
    { name: 'Province D', value: 300 },
    { name: 'Province E', value: 280 }
  ];

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Top 5 Provinces (Positive)</h3>
      </div>
      
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <XAxis 
            dataKey="name" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 10, fill: '#718096' }}
            angle={-45}
            textAnchor="end"
            height={60}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: '#718096' }}
          />
          <Bar 
            dataKey="value" 
            fill="#ff6b35"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProvinceChart;