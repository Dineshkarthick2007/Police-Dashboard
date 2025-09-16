import React from 'react';
import ReactDOM from 'react-dom/client';
import { library } from '@fortawesome/fontawesome-svg-core';
import { 
  faBell, 
  faMap, 
  faChartBar, 
  faFileAlt, 
  faSignOutAlt,
  faBars,
  faTimes,
  faSearch,
  faUser,
  faMapMarkerAlt,
  faPhone,
  faClock,
  faExclamationTriangle,
  faCheckCircle,
  faGlobeAmericas,
  faFilter,
  faShieldAlt,
  faLock,
  faSignInAlt,
  faAmbulance,
  faIdCard,
  faExclamationCircle,
  faMobileAlt,
  faList,
  faMapMarkedAlt
} from '@fortawesome/free-solid-svg-icons';
import App from './App';
import './styles.css';

// Add all icons to library
library.add(
  faBell, 
  faMap, 
  faChartBar, 
  faFileAlt, 
  faSignOutAlt,
  faBars,
  faTimes,
  faSearch,
  faUser,
  faMapMarkerAlt,
  faPhone,
  faClock,
  faExclamationTriangle,
  faCheckCircle,
  faGlobeAmericas,
  faFilter,
  faShieldAlt,
  faLock,
  faSignInAlt,
  faAmbulance,
  faIdCard,
  faExclamationCircle,
  faMobileAlt,
  faList,
  faMapMarkedAlt
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);