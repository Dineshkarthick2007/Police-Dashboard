import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different priorities
const createCustomIcon = (priority) => {
  let color;
  switch (priority) {
    case "High":
      color = 'red';
      break;
    case "Medium":
      color = 'orange';
      break;
    case "Low":
      color = 'green';
      break;
    default:
      color = 'blue';
  }
  
  return new L.Icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
  });
};

// Function to update map view
function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

// Simple manual clustering function
const groupNearbyMarkers = (alerts, maxDistance = 0.02) => {
  const groups = [];
  const usedIndices = new Set();
  
  for (let i = 0; i < alerts.length; i++) {
    if (usedIndices.has(i)) continue;
    
    const group = [alerts[i]];
    usedIndices.add(i);
    
    for (let j = i + 1; j < alerts.length; j++) {
      if (usedIndices.has(j)) continue;
      
      const latDiff = Math.abs(alerts[i].coordinates[0] - alerts[j].coordinates[0]);
      const lngDiff = Math.abs(alerts[i].coordinates[1] - alerts[j].coordinates[1]);
      
      if (latDiff < maxDistance && lngDiff < maxDistance) {
        group.push(alerts[j]);
        usedIndices.add(j);
      }
    }
    
    groups.push(group);
  }
  
  return groups;
};

// Function to calculate safety score based on various factors
const calculateSafetyScore = (alert) => {
  // Base score (0-100)
  let score = 75;
  
  // Adjust based on priority
  if (alert.priority === "High") score -= 40;
  if (alert.priority === "Medium") score -= 20;
  if (alert.priority === "Low") score -= 5;
  
  // Adjust based on time (later times might be riskier)
  const hour = parseInt(alert.time.split(':')[0]);
  if (hour >= 18 || hour <= 6) score -= 15; // Night time
  
  // Adjust based on people in area (more people = potentially safer)
  if (alert.peopleInArea > 10) score += 10;
  if (alert.peopleInArea < 3) score -= 10;
  
  // Ensure score is between 0-100
  return Math.max(0, Math.min(100, Math.round(score)));
};

// Function to get safety score color
const getSafetyScoreColor = (score) => {
  if (score >= 80) return 'text-green-600';
  if (score >= 60) return 'text-yellow-600';
  if (score >= 40) return 'text-orange-600';
  return 'text-red-600';
};

// Function to get safety status text
const getSafetyStatus = (score) => {
  if (score >= 80) return 'Very Safe';
  if (score >= 60) return 'Safe';
  if (score >= 40) return 'Moderate Risk';
  if (score >= 20) return 'High Risk';
  return 'Critical Risk';
};

const FullScreenMap = ({ selectedAlert, onClearSelection }) => {
  const [alerts, setAlerts] = useState([]);
  const [selectedMapAlert, setSelectedMapAlert] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [dangerStats, setDangerStats] = useState({
    highPriority: 0,
    mediumPriority: 0,
    lowPriority: 0,
    totalInDanger: 0,
    averageSafetyScore: 0
  });
  const mapRef = useRef();

  // Default center coordinates - North East India (Assam)
  const defaultCenter = [26.2006, 92.9376];
  const defaultZoom = 7;

  // Sample alert data for North East Indian states
  useEffect(() => {
    const sampleAlerts = [
      { 
        id: 1, 
        name: 'Dinesh Karthick', 
        touristId: 'TB-123-456',
        coordinates: [26.1445, 91.7362], // Guwahati, Assam
        time: '14:32 PM',
        priority: 'High',
        status: 'Active',
        peopleInArea: 3
      },
      { 
        id: 2, 
        name: 'Condhetes', 
        touristId: 'TB-987-654',
        coordinates: [27.3398, 88.6065], // Gangtok, Sikkim
        time: '13:45 PM',
        priority: 'Medium',
        status: 'Active',
        peopleInArea: 5
      },
      { 
        id: 3, 
        name: 'Rajesh Kumar', 
        touristId: 'TB-559-1234',
        coordinates: [25.5788, 93.9063], // Kohima, Nagaland
        time: '15:15 PM',
        priority: 'High',
        status: 'Active',
        peopleInArea: 2
      },
      { 
        id: 4, 
        name: 'Maria Gonzalez', 
        touristId: 'TB-444-5678',
        coordinates: [24.8170, 93.9368], // Imphal, Manipur
        time: '16:30 PM',
        priority: 'Low',
        status: 'Active',
        peopleInArea: 8
      },
      { 
        id: 5, 
        name: 'John Smith', 
        touristId: 'TB-111-222',
        coordinates: [23.7271, 92.7176], // Aizawl, Mizoram
        time: '12:45 PM',
        priority: 'Medium',
        status: 'Active',
        peopleInArea: 4
      },
      { 
        id: 6, 
        name: 'Emma Wilson', 
        touristId: 'TB-333-444',
        coordinates: [26.1584, 94.5624], // Jorhat, Assam
        time: '17:00 PM',
        priority: 'Low',
        status: 'Active',
        peopleInArea: 6
      },
      { 
        id: 7, 
        name: 'Amit Sharma', 
        touristId: 'TB-555-666',
        coordinates: [25.2993, 91.5800], // Shillong, Meghalaya
        time: '18:30 PM',
        priority: 'Medium',
        status: 'Active',
        peopleInArea: 7
      },
      { 
        id: 8, 
        name: 'Priya Singh', 
        touristId: 'TB-777-888',
        coordinates: [26.8141, 94.2244], // Dibrugarh, Assam
        time: '19:45 PM',
        priority: 'High',
        status: 'Active',
        peopleInArea: 2
      }
    ];
    
    // Calculate safety scores for each alert
    const alertsWithScores = sampleAlerts.map(alert => ({
      ...alert,
      safetyScore: calculateSafetyScore(alert),
      safetyStatus: getSafetyStatus(calculateSafetyScore(alert))
    }));
    
    setAlerts(alertsWithScores);
    
    // Calculate danger statistics
    const highPriority = alertsWithScores.filter(alert => alert.priority === 'High').length;
    const mediumPriority = alertsWithScores.filter(alert => alert.priority === 'Medium').length;
    const lowPriority = alertsWithScores.filter(alert => alert.priority === 'Low').length;
    const totalInDanger = alertsWithScores.reduce((sum, alert) => sum + alert.peopleInArea, 0);
    const averageSafetyScore = Math.round(alertsWithScores.reduce((sum, alert) => sum + alert.safetyScore, 0) / alertsWithScores.length);
    
    setDangerStats({
      highPriority,
      mediumPriority,
      lowPriority,
      totalInDanger,
      averageSafetyScore
    });
  }, []);

  // If selectedAlert changes, center map on that alert
  useEffect(() => {
    if (selectedAlert && mapRef.current) {
      const map = mapRef.current;
      setSelectedMapAlert(selectedAlert);
      map.setView(selectedAlert.coordinates, 15);
    }
  }, [selectedAlert]);

  // Filter alerts based on search query
  const filteredAlerts = alerts.filter(alert =>
    alert.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    alert.touristId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group nearby markers
  const markerGroups = groupNearbyMarkers(filteredAlerts);

  const handleAlertClick = (alert) => {
    setSelectedMapAlert(alert);
    if (mapRef.current) {
      mapRef.current.setView(alert.coordinates, 15);
    }
  };

  const handleClearMapSelection = () => {
    setSelectedMapAlert(null);
    onClearSelection();
  };

  // Render cluster group if multiple markers are close
  const renderClusterGroup = (group) => {
    if (group.length === 1) {
      const alert = group[0];
      return (
        <Marker
          key={alert.id}
          position={alert.coordinates}
          icon={createCustomIcon(alert.priority)}
          eventHandlers={{
            click: () => handleAlertClick(alert),
          }}
        >
          <Tooltip direction="top" offset={[0, -10]} opacity={1} permanent={false}>
            <div className="p-2 min-w-[200px]">
              <strong className="text-sm">{alert.name}</strong>
              <div className="mt-1 text-xs">
                <span className={`font-medium ${
                  alert.priority === "High" ? "text-red-600" :
                  alert.priority === "Medium" ? "text-yellow-600" :
                  "text-green-600"
                }`}>
                  Priority: {alert.priority}
                </span>
                <br />
                <span className="text-gray-600">
                  People in area: {alert.peopleInArea}
                </span>
                <br />
                <span className={`font-bold ${getSafetyScoreColor(alert.safetyScore)}`}>
                  Safety: {alert.safetyScore}/100 ({alert.safetyStatus})
                </span>
              </div>
            </div>
          </Tooltip>
          
          <Popup>
            <div className="p-2 min-w-[250px]">
              <h3 className="font-semibold text-lg mb-2">{alert.name}</h3>
              <div className="space-y-2 text-sm">
                <p><strong>Tourist ID:</strong> {alert.touristId}</p>
                <p><strong>Time:</strong> {alert.time}</p>
                <p><strong>Priority:</strong> 
                  <span className={`ml-1 ${
                    alert.priority === "High" ? "text-red-600" :
                    alert.priority === "Medium" ? "text-yellow-600" :
                    "text-green-600"
                  }`}>
                    {alert.priority}
                  </span>
                </p>
                <p><strong>People in danger area:</strong> {alert.peopleInArea}</p>
                <p><strong>Safety Score:</strong> 
                  <span className={`ml-1 font-bold ${getSafetyScoreColor(alert.safetyScore)}`}>
                    {alert.safetyScore}/100 - {alert.safetyStatus}
                  </span>
                </p>
                <p><strong>Status:</strong> {alert.status}</p>
                <p><strong>Location:</strong> {getLocationName(alert.coordinates)}</p>
              </div>
            </div>
          </Popup>
        </Marker>
      );
    }

    // For clusters, calculate center point
    const centerLat = group.reduce((sum, alert) => sum + alert.coordinates[0], 0) / group.length;
    const centerLng = group.reduce((sum, alert) => sum + alert.coordinates[1], 0) / group.length;

    return (
      <Marker
        key={`cluster-${centerLat}-${centerLng}`}
        position={[centerLat, centerLng]}
        icon={new L.DivIcon({
          html: `<div class="cluster-marker">${group.length}</div>`,
          className: 'custom-cluster',
          iconSize: [40, 40],
        })}
      >
        <Popup>
          <div className="p-2">
            <h3 className="font-semibold text-lg mb-2">Cluster of {group.length} alerts</h3>
            {group.map(alert => (
              <div key={alert.id} className="mb-2 p-2 border-b">
                <p><strong>{alert.name}</strong> ({alert.touristId})</p>
                <p className={`text-sm ${
                  alert.priority === "High" ? "text-red-600" :
                  alert.priority === "Medium" ? "text-yellow-600" :
                  "text-green-600"
                }`}>
                  Priority: {alert.priority}
                </p>
                <p className="text-sm text-gray-600">
                  People in area: {alert.peopleInArea}
                </p>
                <p className={`text-sm font-bold ${getSafetyScoreColor(alert.safetyScore)}`}>
                  Safety: {alert.safetyScore}/100
                </p>
              </div>
            ))}
          </div>
        </Popup>
      </Marker>
    );
  };

  // Function to get location name from coordinates
  const getLocationName = (coordinates) => {
    const locations = {
      '26.1445,91.7362': 'Guwahati, Assam',
      '27.3398,88.6065': 'Gangtok, Sikkim',
      '25.5788,93.9063': 'Kohima, Nagaland',
      '24.8170,93.9368': 'Imphal, Manipur',
      '23.7271,92.7176': 'Aizawl, Mizoram',
      '26.1584,94.5624': 'Jorhat, Assam',
      '25.2993,91.5800': 'Shillong, Meghalaya',
      '26.8141,94.2244': 'Dibrugarh, Assam'
    };
    return locations[coordinates.join(',')] || 'North East India';
  };

  return (
    <div className="bg-white rounded-xl custom-shadow-lg border border-gray-100 p-6 h-full">
      {/* Danger Area Statistics */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-red-100 mr-3">
              <FontAwesomeIcon icon="exclamation-triangle" className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-red-800">High Priority</h3>
              <p className="text-2xl font-bold text-red-600">{dangerStats.highPriority}</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-yellow-100 mr-3">
              <FontAwesomeIcon icon="exclamation-circle" className="w-5 h-5 text-yellow-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-yellow-800">Medium Priority</h3>
              <p className="text-2xl font-bold text-yellow-600">{dangerStats.mediumPriority}</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-green-100 mr-3">
              <FontAwesomeIcon icon="check-circle" className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-green-800">Low Priority</h3>
              <p className="text-2xl font-bold text-green-600">{dangerStats.lowPriority}</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-blue-100 mr-3">
              <FontAwesomeIcon icon="users" className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-blue-800">Total in Danger</h3>
              <p className="text-2xl font-bold text-blue-600">{dangerStats.totalInDanger}</p>
            </div>
          </div>
        </div>

        <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-purple-100 mr-3">
              <FontAwesomeIcon icon="shield-alt" className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-purple-800">Avg Safety Score</h3>
              <p className="text-2xl font-bold text-purple-600">{dangerStats.averageSafetyScore}/100</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <FontAwesomeIcon icon="map" className="w-6 h-6 text-blue-500" />
          <h2 className="text-xl font-bold text-gray-800">Map View</h2>
        </div>
        
        <div className="relative w-64">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FontAwesomeIcon icon="search" className="text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            placeholder="Search tourists by name or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Map Container - Full Screen */}
      <div className="h-96 rounded-xl border border-gray-200 relative overflow-hidden mb-4">
        <MapContainer
          center={defaultCenter}
          zoom={defaultZoom}
          style={{ height: '100%', width: '100%' }}
          ref={mapRef}
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {/* Render all markers */}
          {markerGroups.map(group => renderClusterGroup(group))}

          {/* Draw geofence circle around selected alert */}
          {selectedMapAlert && (
            <Circle
              center={selectedMapAlert.coordinates}
              radius={300}
              pathOptions={{ 
                color: selectedMapAlert.priority === "High" ? 'red' : 
                       selectedMapAlert.priority === "Medium" ? 'orange' : 'green', 
                fillColor: selectedMapAlert.priority === "High" ? '#EF4444' : 
                          selectedMapAlert.priority === "Medium" ? '#F59E0B' : '#10B981', 
                fillOpacity: 0.2 
              }}
            />
          )}

          {/* Change view if selectedMapAlert changes */}
          {selectedMapAlert && (
            <ChangeView center={selectedMapAlert.coordinates} zoom={15} />
          )}
        </MapContainer>
      </div>

      {/* Selected Alert Details */}
      {selectedMapAlert && (
        <div className="mb-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-blue-800 text-lg">Alert Details</h3>
            <button
              onClick={handleClearMapSelection}
              className="text-blue-600 hover:text-blue-800 transition-colors duration-200"
              title="Clear selection"
            >
              <FontAwesomeIcon icon="times" className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-gray-600 font-medium">Name:</span>
              <p className="font-medium truncate">{selectedMapAlert.name}</p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">Tourist ID:</span>
              <p className="font-mono truncate">{selectedMapAlert.touristId}</p>
            </div>
            <div className="col-span-2">
              <span className="text-gray-600 font-medium">Location:</span>
              <p className="font-medium">{getLocationName(selectedMapAlert.coordinates)}</p>
            </div>
            <div className="col-span-2">
              <span className="text-gray-600 font-medium">Coordinates:</span>
              <p className="font-mono text-sm">
                {selectedMapAlert.coordinates[0]}, {selectedMapAlert.coordinates[1]}
              </p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">Time:</span>
              <p className="font-medium">{selectedMapAlert.time}</p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">Priority:</span>
              <p className={`font-medium ${
                selectedMapAlert.priority === "High" ? "text-red-600" :
                selectedMapAlert.priority === "Medium" ? "text-yellow-600" :
                "text-green-600"
              }`}>
                {selectedMapAlert.priority}
              </p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">People in area:</span>
              <p className="font-medium text-blue-600">{selectedMapAlert.peopleInArea || 0}</p>
            </div>
            <div>
              <span className="text-gray-600 font-medium">Safety Score:</span>
              <p className={`font-bold ${getSafetyScoreColor(selectedMapAlert.safetyScore)}`}>
                {selectedMapAlert.safetyScore}/100
              </p>
            </div>
            <div className="col-span-2">
              <span className="text-gray-600 font-medium">Safety Status:</span>
              <p className={`font-medium ${getSafetyScoreColor(selectedMapAlert.safetyScore)}`}>
                {selectedMapAlert.safetyStatus}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FullScreenMap;