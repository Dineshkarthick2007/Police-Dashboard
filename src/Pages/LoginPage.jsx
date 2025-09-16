import React from 'react';
import Login from '../components/Auth/Login';

const LoginPage = ({ onLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 flex items-center justify-center p-4">
      <Login onLogin={onLogin} />
    </div>
  );
};

export default LoginPage; // Make sure this export is present