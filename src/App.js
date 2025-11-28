import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';

function App() {
  const [activeItem, setActiveItem] = useState('dashboard');

  const renderContent = () => {
    switch (activeItem) {
      case 'dashboard':
        return <Dashboard />;
      case 'report':
        return (
          <div className="main-content">
            <div className="header">
              <h1 className="page-title">Report</h1>
              <p className="page-subtitle">Generate and view detailed reports</p>
            </div>
            <div style={{ padding: '50px', textAlign: 'center', color: '#718096' }}>
              Report functionality coming soon...
            </div>
          </div>
        );
      case 'configuration':
        return (
          <div className="main-content">
            <div className="header">
              <h1 className="page-title">Configuration</h1>
              <p className="page-subtitle">System settings and preferences</p>
            </div>
            <div style={{ padding: '50px', textAlign: 'center', color: '#718096' }}>
              Configuration settings coming soon...
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      {renderContent()}
    </div>
  );
}

export default App;