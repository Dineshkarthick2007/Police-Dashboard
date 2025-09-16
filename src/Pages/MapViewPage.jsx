import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import MapView from '../components/MapView';

const MapViewPage = ({ onLogout, onNavigation }) => {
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
        currentView="map"
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
          currentTime={currentTime} 
          title="Map View"
        />
        
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 bg-gray-100">
          <div className="mb-4">
            <h1 className="text-2xl font-bold text-gray-800">Live Map Overview</h1>
            <p className="text-gray-600">Real-time monitoring of all active incidents</p>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            {/* Full-width Map View */}
            <MapView 
              selectedAlert={selectedAlert} 
              onClearSelection={handleClearSelection} 
              fullWidth={true}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MapViewPage;