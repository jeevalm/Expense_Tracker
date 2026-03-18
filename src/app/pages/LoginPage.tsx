import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Wallet, Lock, Users, Eye, EyeOff, Shield, User as UserIcon } from 'lucide-react';
import { USERS } from '../types/user';
import { useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already logged in
  useEffect(() => {
    console.log('LoginPage: isAuthenticated:', isAuthenticated);
    if (isAuthenticated) {
      console.log('LoginPage: Already authenticated, redirecting to home');
      navigate('/', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    console.log('LoginPage: Attempting login with username:', username);
    
    // Find user by name (case-insensitive)
    const user = USERS.find(u => u.name.toLowerCase() === username.toLowerCase());
    
    if (!user) {
      console.log('LoginPage: User not found');
      setError('User not found. Please check the username.');
      setIsLoading(false);
      return;
    }
    
    if (user.password !== password) {
      console.log('LoginPage: Incorrect password');
      setError('Incorrect password. Please try again.');
      setIsLoading(false);
      return;
    }
    
    // Login successful
    console.log('LoginPage: Login successful, user:', user);
    login(user);
    
    // Navigate to home
    console.log('LoginPage: Navigating to home');
    setTimeout(() => {
      navigate('/', { replace: true });
      setIsLoading(false);
    }, 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md"
      >
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
            <Wallet className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Title */}
        <h1 className="text-3xl text-center mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Karchu_Tracker
        </h1>
        <div className="flex items-center justify-center gap-2 text-gray-600 mb-8">
          <Users className="w-4 h-4" />
          <p className="text-sm"></p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block mb-2 text-gray-700 font-medium">
              Username
            </label>
            <div className="relative">
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                placeholder="Enter your name"
                className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                autoComplete="off"
                autoFocus
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="block mb-2 text-gray-700 font-medium">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="Enter your password"
                className="w-full pl-12 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                autoComplete="off"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-red-600 text-sm mt-2"
              >
                {error}
              </motion.p>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl text-lg font-medium shadow-lg hover:shadow-xl transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            whileHover={{ scale: isLoading ? 1 : 1.02 }}
            whileTap={{ scale: isLoading ? 1 : 0.98 }}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Logging in...
              </span>
            ) : (
              'Login'
            )}
          </motion.button>
        </form>

        {/* User Credentials Info */}
        {/* <div className="mt-8 space-y-3">
          <div className="p-4 bg-blue-50 rounded-xl border-2 border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-blue-600" />
              <p className="font-medium text-blue-900">Admin Access</p>
            </div>
            <p className="text-sm text-gray-700">
              <strong>Username:</strong> Rajeev<br />
              <strong>Password:</strong> rajeev@admin123<br />
              <span className="text-xs text-blue-600">✓ Can access database</span>
            </p>
          </div>

          <div className="p-4 bg-green-50 rounded-xl border-2 border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <UserIcon className="w-5 h-5 text-green-600" />
              <p className="font-medium text-green-900">User Access</p>
            </div>
            <div className="text-sm text-gray-700 space-y-2">
              <p>
                <strong>Username:</strong> Nagaraj<br />
                <strong>Password:</strong> nagaraj@user123
              </p>
              <p>
                <strong>Username:</strong> Sanket<br />
                <strong>Password:</strong> sanket@user123
              </p>
            </div>
          </div>
        </div> */}

        {/* Info */}
        {/* <div className="mt-6 p-4 bg-purple-50 rounded-xl">
          <p className="text-sm text-gray-600 text-center">
            💡 Each member has their own login credentials
          </p>
        </div> */}
      </motion.div>
    </div>
  );
}