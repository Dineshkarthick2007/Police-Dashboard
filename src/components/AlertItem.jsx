import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const AlertItem = ({ alert, onSelect, isSelected }) => {
  const getStatusIcon = (status) => {
    switch(status) {
      case 'critical':
        return <FontAwesomeIcon icon="exclamation-triangle" className="w-4 h-4 text-red-500 animate-pulse" />;
      case 'warning':
        return <FontAwesomeIcon icon="exclamation-circle" className="w-4 h-4 text-yellow-500" />;
      case 'resolved':
        return <FontAwesomeIcon icon="check-circle" className="w-4 h-4 text-green-500" />;
      default:
        return <FontAwesomeIcon icon="bell" className="w-4 h-4 text-blue-500" />;
    }
  };

  const getPriorityBadge = (priority) => {
    switch(priority) {
      case 'High':
        return <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full font-medium">High</span>;
      case 'Medium':
        return <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">Medium</span>;
      case 'Low':
        return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full font-medium">Low</span>;
      default:
        return <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full font-medium">{priority}</span>;
    }
  };

  const handleLocationClick = (e) => {
    e.stopPropagation();
    onSelect(alert);
  };

  return (
    <div className={`grid grid-cols-12 gap-4 items-center p-4 border border-gray-200 rounded-lg transition-all duration-200 ${
      isSelected ? 'bg-blue-50 border-blue-300' : 'bg-white hover:bg-gray-50'
    }`}>
      {/* Tourist Details */}
      <div className="col-span-4 flex items-center space-x-3">
        <div className="flex items-center space-x-2 min-w-0">
          {getStatusIcon(alert.status)}
          <div className="min-w-0">
            <div className="font-semibold text-gray-900 text-sm truncate">{alert.name}</div>
            <div className="text-xs text-gray-500 truncate">{alert.touristId}</div>
          </div>
        </div>
      </div>
      
      {/* Coordinates */}
      <div className="col-span-3 text-center text-sm text-gray-600 font-mono">
        {alert.coordinates}
      </div>
      
      {/* Time */}
      <div className="col-span-2 text-center text-sm text-gray-500">
        {alert.time}
      </div>
      
      {/* Priority */}
      <div className="col-span-2 text-center">
        {getPriorityBadge(alert.priority)}
      </div>
      
      {/* Action */}
      <div className="col-span-1 text-center">
        <button
          onClick={handleLocationClick}
          className="w-8 h-8 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200 transition-colors duration-200"
          title="Show on map"
        >
          <FontAwesomeIcon icon="map-marker-alt" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AlertItem;