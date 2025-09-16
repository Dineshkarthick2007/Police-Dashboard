import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const MapView = ({ selectedAlert, onClearSelection }) => {
  return (
    <div className="bg-white rounded-xl custom-shadow-lg border border-gray-100 p-6 h-full">
      <div className="flex items-center space-x-2 mb-4">
        <FontAwesomeIcon icon="map" className="w-5 h-5 text-blue-500" />
        <h2 className="text-xl font-bold text-gray-800">Live Map View</h2>
      </div>
      
      {/* Map Container - TOP */}
      <div className="bg-gradient-to-br from-gray-100 to-blue-50 h-64 rounded-xl flex items-center justify-center border border-gray-200 relative overflow-hidden mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 to-indigo-100/20"></div>
        
        {/* Default Map Content */}
        {!selectedAlert && (
          <div className="relative z-10 text-center text-gray-500 p-4">
            <FontAwesomeIcon icon="map-marked-alt" className="w-12 h-12 mx-auto mb-3 text-blue-300" />
            <p className="text-sm font-medium">Live Map Visualization</p>
            <p className="text-xs mt-1">Click location icon to view specific alert</p>
          </div>
        )}
        
        {/* Selected Alert Marker */}
        {selectedAlert && (
          <div className="relative z-10 text-center p-4">
            <div className="animate-pulse">
              <FontAwesomeIcon 
                icon="map-marker-alt" 
                className={`w-12 h-12 mx-auto mb-3 ${
                  selectedAlert.priority === "High" ? "text-red-500" :
                  selectedAlert.priority === "Medium" ? "text-yellow-500" :
                  "text-green-500"
                }`} 
              />
            </div>
            <p className="text-sm font-medium text-gray-700">Showing location of</p>
            <p className="text-lg font-bold text-gray-900">{selectedAlert.name}</p>
          </div>
        )}
        
        {/* Static Map Markers with different colors based on priority */}
        <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-red-500 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute top-1/2 left-2/3 w-3 h-3 bg-yellow-500 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute top-2/3 left-1/4 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute top-1/3 left-2/5 w-3 h-3 bg-yellow-500 rounded-full border-2 border-white shadow-lg"></div>
        
        {/* Selected Alert Marker (if any) */}
        {selectedAlert && (
          <div className={`absolute top-1/2 left-1/2 w-5 h-5 rounded-full border-2 border-white shadow-xl animate-ping ${
            selectedAlert.priority === "High" ? "bg-red-600" :
            selectedAlert.priority === "Medium" ? "bg-yellow-600" :
            "bg-green-600"
          }`}></div>
        )}
      </div>

      {/* Selected Alert Details - BELOW MAP */}
      {selectedAlert && (
        <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-blue-800 text-lg">Alert Details</h3>
            <button
              onClick={onClearSelection}
              className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
              title="Clear selection"
            >
              <FontAwesomeIcon icon="times" className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-gray-600 font-medium">Name:</span>
              <p className="font-medium truncate">{selectedAlert.name}</p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">Tourist ID:</span>
              <p className="font-mono truncate">{selectedAlert.touristId}</p>
            </div>
            <div className="col-span-2">
              <span className="text-gray-600 font-medium">Coordinates:</span>
              <p className="font-mono text-sm">{selectedAlert.coordinates}</p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">Time:</span>
              <p className="font-medium">{selectedAlert.time}</p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">Priority:</span>
              <p className={`font-medium ${
                selectedAlert.priority === "High" ? "text-red-600" :
                selectedAlert.priority === "Medium" ? "text-yellow-600" :
                "text-green-600"
              }`}>
                {selectedAlert.priority}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* View in Map View Button */}
      <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center space-x-2">
        <FontAwesomeIcon icon="map" className="w-4 h-4" />
        <span>View in Map View</span>
      </button>
    </div>
  );
};

export default MapView;