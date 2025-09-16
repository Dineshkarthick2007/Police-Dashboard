import React, { useState, useEffect } from 'react';
import Dashboard from './Pages/Dashboard';
import MapViewPage from './Pages/MapViewPage';
import ReportPage from './Pages/ReportPage';
import EFIRsPage from './Pages/EFIRsPage';
import LoginPage from './Pages/LoginPage';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LiveAlerts from './components/LiveAlerts';
import MapView from './components/MapView';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem('authToken');
    if (token) {
      setIsAuthenticated(true);
    }
    setIsLoading(false);
    
    // Set up the timer
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleLogin = (token) => {
    localStorage.setItem('authToken', token);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
  };

  const handleNavigation = (view) => {
    setCurrentView(view);
  };

  const handleAlertSelect = (alert) => {
    setSelectedAlert(alert);
  };

  const handleClearSelection = () => {
    setSelectedAlert(null);
  };

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading...</span>
      </div>
    );
  }

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Render the appropriate page based on current view
  const renderCurrentView = () => {
    switch (currentView) {
      case 'map':
        return <MapViewPage onLogout={handleLogout} onNavigation={handleNavigation} />;
      case 'reports':
        return <ReportPage onLogout={handleLogout} onNavigation={handleNavigation} />;
      case 'efirs':
        return <EFIRsPage onLogout={handleLogout} onNavigation={handleNavigation} />;
      case 'dashboard':
      default:
        return (
          <div className="flex h-screen bg-gray-100">
            <Sidebar 
              sidebarOpen={sidebarOpen} 
              setSidebarOpen={setSidebarOpen} 
              onLogout={handleLogout} 
              currentView={currentView}
              onNavigation={handleNavigation}
            />
            
            <div className="flex-1 flex flex-col overflow-hidden">
              <Header 
                sidebarOpen={sidebarOpen} 
                setSidebarOpen={setSidebarOpen} 
                currentTime={currentTime} 
                onLogout={handleLogout}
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
    }
  };

  return (
    <div className="App">
      {renderCurrentView()}
    </div>
  );
}

export default App;