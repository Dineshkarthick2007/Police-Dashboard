import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Sidebar = ({ sidebarOpen, setSidebarOpen, onLogout, onNavigation, currentView }) => {
  const menuItems = [
    { icon: 'bell', label: 'Live Alerts', view: 'dashboard', active: currentView === 'dashboard', badge: 10 },
    { icon: 'map', label: 'Map View', view: 'map', active: currentView === 'map' },
    { icon: 'chart-bar', label: 'Report & Analytics', view: 'reports', active: currentView === 'reports' },
    { icon: 'file-alt', label: 'E-FIRs', view: 'efirs', active: currentView === 'efirs' },
  ];

  const handleMenuItemClick = (view) => {
    onNavigation(view);
    setSidebarOpen(false); // Close sidebar on mobile after selection
  };

  const handleLogoutClick = () => {
    onLogout();
  };

  return (
    <>
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      
      <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-gray-800 transform transition-all duration-300 ease-in-out lg:static lg:translate-x-0 ${sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between h-16 px-4 bg-gray-900 border-b border-gray-700">
          <div>
            <h1 className="text-white text-xl font-bold tracking-tight">Police Control</h1>
            <p className="text-gray-400 text-xs font-medium">Tourist Safety System</p>
          </div>
          <button 
            className="text-gray-400 hover:text-white transition-colors duration-200 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <FontAwesomeIcon icon="times" className="w-5 h-5" />
          </button>
        </div>
        
        <nav className="mt-6 sidebar-scroll overflow-y-auto h-[calc(100vh-4rem)]">
          <ul className="px-3 space-y-1">
            {menuItems.map((item, index) => (
              <li key={index}>
                <button
                  onClick={() => handleMenuItemClick(item.view)}
                  className={`flex items-center w-full px-4 py-3 text-gray-300 rounded-lg transition-all duration-200 group ${
                    item.active 
                      ? 'bg-blue-600 text-white shadow-lg' 
                      : 'hover:bg-gray-700 hover:text-white hover:shadow-md'
                  }`}
                >
                  <FontAwesomeIcon 
                    icon={item.icon} 
                    className={`w-4 h-4 transition-transform duration-200 ${item.active ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} 
                  />
                  <span className="mx-3 font-medium text-sm tracking-wide">{item.label}</span>
                  {item.badge && (
                    <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse-gentle">
                      {item.badge}
                    </span>
                  )}
                </button>
              </li>
            ))}
            
            {/* Logout Button */}
            <li className="pt-6 mt-6 border-t border-gray-700">
              <button
                onClick={handleLogoutClick}
                className="flex items-center w-full px-4 py-3 text-gray-300 rounded-lg transition-all duration-200 hover:bg-gray-700 hover:text-white group"
              >
                <FontAwesomeIcon 
                  icon="sign-out-alt" 
                  className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors duration-200" 
                />
                <span className="mx-3 font-medium text-sm tracking-wide">Logout</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </>
  );
};

export default Sidebar;