import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import AlertItem from './AlertItem';
import StatusCard from './StatusCard';

const LiveAlerts = ({ currentTime, onAlertSelect, selectedAlert }) => {
  const alerts = [
    { 
      id: 1, 
      name: "Dinesh Karthick", 
      touristId: "TB-123-456", 
      coordinates: "40.7738, -74.0080", 
      time: "1:32 PM",
      status: "critical",
      priority: "High"
    },
    { 
      id: 2, 
      name: "Condhetes", 
      touristId: "TB-987-654", 
      coordinates: "40.7128, -74.0060", 
      time: "1:45 PM",
      status: "warning",
      priority: "Medium"  // Medium priority with yellow marker next to name
    },
    { 
      id: 3, 
      name: "Rajesh Kumar", 
      touristId: "TB-555-1234", 
      coordinates: "40.7580, -73.9855", 
      time: "2:15 PM",
      status: "critical",
      priority: "High"
    },
    { 
      id: 4, 
      name: "Maria Gonzalez", 
      touristId: "TB-444-5678", 
      coordinates: "40.7505, -73.9934", 
      time: "2:30 PM",
      status: "resolved",
      priority: "Low"
    },
    { 
      id: 5, 
      name: "John Smith", 
      touristId: "TB-777-8888", 
      coordinates: "40.7614, -73.9776", 
      time: "2:45 PM",
      status: "critical",
      priority: "High"
    },
    { 
      id: 6, 
      name: "Sarah Johnson", 
      touristId: "TB-999-0000", 
      coordinates: "40.7829, -73.9654", 
      time: "3:00 PM",
      status: "warning",
      priority: "Medium"  // Medium priority with yellow marker next to name
    },
    { 
      id: 7, 
      name: "Michael Brown", 
      touristId: "TB-111-2222", 
      coordinates: "40.7690, -73.9810", 
      time: "3:15 PM",
      status: "warning",
      priority: "Medium"  // Medium priority with yellow marker next to name
    },
  ];

  return (
    <div className="bg-white rounded-xl custom-shadow-lg border border-gray-100 p-6 h-full">
      <div className="mb-6">
        <div className="flex items-center space-x-2 mb-2">
          <FontAwesomeIcon icon="exclamation-triangle" className="w-5 h-5 text-red-500" />
          <h2 className="text-xl font-bold text-gray-800">Live SOS Alerts</h2>
        </div>
        <p className="text-sm text-gray-600 font-medium">Emergency Response Dashboard</p>
      </div>

      {/* Status Cards - Active SOS, Resolved Today, In Rescue */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-r from-red-50 to-red-100 p-4 rounded-xl border border-red-200 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <FontAwesomeIcon icon="exclamation-triangle" className="w-5 h-5 text-red-600" />
            <h3 className="text-sm font-semibold text-red-800 uppercase tracking-wide">Active SOS</h3>
          </div>
          <p className="text-3xl font-bold text-red-700">12</p>
        </div>
        
        <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-xl border border-green-200 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <FontAwesomeIcon icon="check-circle" className="w-5 h-5 text-green-600" />
            <h3 className="text-sm font-semibold text-green-800 uppercase tracking-wide">Resolved Today</h3>
          </div>
          <p className="text-3xl font-bold text-green-700">21</p>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 p-4 rounded-xl border border-yellow-200 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <FontAwesomeIcon icon="ambulance" className="w-5 h-5 text-yellow-600" />
            <h3 className="text-sm font-semibold text-yellow-800 uppercase tracking-wide">In Rescue</h3>
          </div>
          <p className="text-3xl font-bold text-yellow-700">18</p>
        </div>
      </div>
      
      <div className="mt-6 flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <FontAwesomeIcon icon="list" className="w-4 h-4 text-gray-500" />
          <h3 className="font-semibold text-gray-700 text-sm uppercase tracking-wide">Live SOS Lists</h3>
        </div>
        <div className="flex items-center w-96">
          <div className="relative flex-1 border border-gray-300 rounded-l-lg focus-within:border-blue-500 focus-within:ring-1 focus-within:ring-blue-500 transition-all duration-200">
            <FontAwesomeIcon icon="search" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search by Tourist ID, Name, or Coordinates..." 
              className="w-full px-4 pl-10 py-2 text-sm outline-none bg-transparent"
            />
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg text-sm font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2 border border-blue-600">
            <FontAwesomeIcon icon="filter" className="w-4 h-4" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Alert List Header */}
      <div className="grid grid-cols-12 gap-4 px-4 py-3 bg-gray-50 rounded-t-lg border border-gray-200 mb-2 text-xs font-semibold text-gray-600 uppercase tracking-wide">
        <div className="col-span-4">Tourist Details</div>
        <div className="col-span-3 text-center">Coordinates</div>
        <div className="col-span-2 text-center">Time</div>
        <div className="col-span-2 text-center">Priority</div>
        <div className="col-span-1 text-center">Action</div>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {alerts.map(alert => (
          <AlertItem 
            key={alert.id} 
            alert={alert} 
            onSelect={onAlertSelect}
            isSelected={selectedAlert?.id === alert.id}
          />
        ))}
      </div>
    </div>
  );
};

export default LiveAlerts;