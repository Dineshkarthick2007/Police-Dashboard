import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const StatusCard = ({ inRescue, resolvedToday }) => {
  return (
    <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-5 mb-4 border border-gray-200 custom-shadow">
      <div className="grid grid-cols-2 gap-6">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <FontAwesomeIcon icon="exclamation-triangle" className="w-4 h-4 text-red-500" />
            <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">In Rescue</p>
          </div>
          <p className="text-3xl font-bold text-red-600">{inRescue}</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <FontAwesomeIcon icon="check-circle" className="w-4 h-4 text-green-500" />
            <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Resolved Today</p>
          </div>
          <p className="text-3xl font-bold text-green-600">{resolvedToday}</p>
        </div>
      </div>
      <div className="mt-4 text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200">
          <FontAwesomeIcon icon="mobile-alt" className="w-3 h-3 mr-1" />
          Active SOS ID
        </span>
      </div>
    </div>
  );
};

export default StatusCard;