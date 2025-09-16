import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import LiveAlerts from '../components/LiveAlerts';
import MapView from '../components/MapView';

const Dashboard = ({ onLogout, onNavigation }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedAlert, setSelectedAlert] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleAlertSelect = (alert) => {
    setSelectedAlert(alert);
  };

  const handleClearSelection = () => {
    setSelectedAlert(null);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        onLogout={onLogout}
        onNavigation={onNavigation}
        currentView="dashboard"
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
          currentTime={currentTime} 
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 bg-gray-100">
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Live Alerts - Left Side (Majority) */}
            <div className="xl:col-span-3">
              <LiveAlerts 
                currentTime={currentTime} 
                onAlertSelect={handleAlertSelect} 
                selectedAlert={selectedAlert} 
              />
            </div>
            
            {/* Map View - Right Side */}
            <div className="xl:col-span-1">
              <MapView 
                selectedAlert={selectedAlert} 
                onClearSelection={handleClearSelection} 
              />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
  