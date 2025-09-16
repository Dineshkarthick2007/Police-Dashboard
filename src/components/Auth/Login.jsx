import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Login = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: 'admin',
    password: '123456',
    rememberMe: false
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false); // New state for password visibility

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    console.log('Login attempt started with credentials:', credentials);

    // Simple validation
    if (!credentials.username || !credentials.password) {
      const errorMsg = 'Please enter both username and password';
      console.log('Validation failed:', errorMsg);
      setError(errorMsg);
      setIsLoading(false);
      return;
    }

    // Simulate API call
    try {
      console.log('Simulating API call...');
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mock authentication
      console.log('Validating credentials...');
      if (credentials.username === 'admin' && credentials.password === '123456') {
        const mockToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlBvbGljZSBPZmZpY2VyIiwiaWF0IjoxNTE2MjM5MDIyfQ';
        console.log('Login successful! Token:', mockToken);
        
        // Store user data if remember me is checked
        if (credentials.rememberMe) {
          console.log('Remember me checked, storing user data');
          localStorage.setItem('userData', JSON.stringify({
            username: credentials.username,
            rememberMe: true
          }));
        }
        
        console.log('Calling onLogin callback...');
        onLogin(mockToken);
        
      } else {
        const errorMsg = 'Invalid badge number or password';
        console.log('Login failed:', errorMsg);
        setError(errorMsg);
      }
    } catch (err) {
      const errorMsg = 'Login failed. Please try again.';
      console.log('Login error:', err, errorMsg);
      setError(errorMsg);
    } finally {
      console.log('Login process completed');
      setIsLoading(false);
    }
  };

  // Pre-fill form if remember me was checked previously
  React.useEffect(() => {
    console.log('Login component mounted');
    const savedUserData = localStorage.getItem('userData');
    console.log('Saved user data found:', !!savedUserData);
    
    if (savedUserData) {
      try {
        const userData = JSON.parse(savedUserData);
        console.log('Parsed user data:', userData);
        setCredentials(prev => ({
          ...prev,
          username: userData.username || '',
          rememberMe: userData.rememberMe || false
        }));
      } catch (e) {
        console.error('Error parsing userData:', e);
      }
    }
  }, []);

  return (
    <div className="w-full max-w-md">
      {/* Login Card */}
      <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-600 text-white p-6 text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
              <FontAwesomeIcon icon="shield-alt" className="w-8 h-8" />
            </div>
          </div>
          <h1 className="text-2xl font-bold mb-2">POLICE CONTROL</h1>
          <p className="text-blue-100 text-sm">Tourist Safety System</p>
        </div>

        {/* Login Form */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-300 text-red-700 rounded-lg text-sm">
              <FontAwesomeIcon icon="exclamation-circle" className="mr-2" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username Field */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-1">
                Badge Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon="id-card" className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  id="username"
                  name="username"
                  type="text"
                  required
                  value={credentials.username}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  placeholder="Enter your badge number"
                  disabled={isLoading}
                />
              </div>
            </div>

            {/* Password Field with Eye Icon */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FontAwesomeIcon icon="lock" className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={credentials.password}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                  placeholder="Enter your password"
                  disabled={isLoading}
                />
                {/* Eye Icon Button */}
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-200"
                  disabled={isLoading}
                >
                  <FontAwesomeIcon 
                    icon={showPassword ? "eye-slash" : "eye"} 
                    className="h-4 w-4" 
                  />
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                id="rememberMe"
                name="rememberMe"
                type="checkbox"
                checked={credentials.rememberMe}
                onChange={handleInputChange}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                disabled={isLoading}
              />
              <label htmlFor="rememberMe" className="ml-2 block text-sm text-gray-700">
                Remember this device
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon="sign-in-alt" className="w-4 h-4" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <p className="text-xs text-center text-gray-500">
            © 2025 Police Control System. Restricted access. Unauthorized use prohibited.
          </p>
        </div>
      </div>

      {/* Version Info */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">v2.4.1 • Secure Authentication</p>
      </div>
    </div>
  );
};

export default Login;