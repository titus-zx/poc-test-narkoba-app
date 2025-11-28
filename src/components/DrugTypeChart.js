import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const DrugTypeChart = () => {
  const data = [
    { name: 'OPI', value: 27, color: '#ff6b35' },
    { name: 'THC', value: 40, color: '#4ecdc4' },
    { name: 'MAMP', value: 23, color: '#feca57' },
    { name: 'COC', value: 10, color: '#3867d6' }
  ];

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text 
        x={x} 
        y={y} 
        fill="white" 
        textAnchor={x > cx ? 'start' : 'end'} 
        dominantBaseline="central"
        fontSize="12"
        fontWeight="600"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">Drug Type Distribution</h3>
      </div>
      
      <div className="drug-chart-container">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={renderCustomizedLabel}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        <div className="drug-legend">
          {data.map((entry, index) => (
            <div key={`legend-${index}`} className="drug-legend-item">
              <div 
                className="drug-legend-dot" 
                style={{ backgroundColor: entry.color }}
              ></div>
              <span>{entry.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DrugTypeChart;