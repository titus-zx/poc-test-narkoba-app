import React from 'react';
import MonthlyTestingChart from './MonthlyTestingChart';
import ProvinceChart from './ProvinceChart';
import AgeRangeChart from './AgeRangeChart';
import DrugTypeChart from './DrugTypeChart';

const Dashboard = () => {
  return (
    <div className="main-content">
      <div className="header">
        <h1 className="page-title">Performance of Drugs Testing Result</h1>
        <p className="page-subtitle">Overview of drug testing data and trends</p>
      </div>

      <div className="dashboard-grid">
        <MonthlyTestingChart />
        
        <div className="dashboard-row">
          <ProvinceChart />
          <AgeRangeChart />
          <DrugTypeChart />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;