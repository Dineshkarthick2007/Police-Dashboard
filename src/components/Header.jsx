import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Header = ({ sidebarOpen, setSidebarOpen, currentTime, title = "Police Control Dashboard" }) => {
  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit',
      hour12: true 
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <header className="bg-white shadow-lg border-b border-gray-100">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center space-x-4">
          <button 
            className="text-gray-500 hover:text-gray-700 transition-colors duration-200 lg:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FontAwesomeIcon icon="bars" className="w-5 h-5" />
          </button>
          
          <div className="text-center lg:text-left">
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">{title}</h1>
            <p className="text-sm text-gray-600 font-medium">Tourist Safety System</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-6">
          {/* Location, Date and Time Display */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FontAwesomeIcon icon="map-marker-alt" className="w-4 h-4 text-gray-600" />
              <span className="text-sm text-gray-800 font-medium">Sathyamangalam</span>
            </div>
            
            <div className="w-px h-6 bg-gray-300"></div>
            
            <div className="flex items-center space-x-2">
              <FontAwesomeIcon icon="clock" className="w-4 h-4 text-gray-600" />
              <div className="text-right">
                <div className="text-sm font-mono font-semibold text-gray-800 tracking-wide">{formatTime(currentTime)}</div>
                <div className="text-xs text-gray-600 font-medium">{formatDate(currentTime)}</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <button className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-full text-white font-bold shadow-md hover:shadow-lg transition-shadow duration-200">
              <FontAwesomeIcon icon="user" className="w-4 h-4" />
            </button>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;