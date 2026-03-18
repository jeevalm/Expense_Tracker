import { NavLink, Outlet, useNavigate } from 'react-router';
import { Wallet, FileText, Users, LogOut, Database, Shield, User as UserIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';

export function Layout() {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated, isAdmin, loading, logout } = useAuth();

  useEffect(() => {
    console.log('Layout: isAuthenticated:', isAuthenticated, 'loading:', loading);
    if (!loading && !isAuthenticated) {
      console.log('Layout: Not authenticated, redirecting to login');
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, loading, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-3"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <nav className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Shared Expenses</h1>
                <div className="flex items-center gap-2">
                  {isAdmin ? (
                    <div className="flex items-center gap-1 text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
                      <Shield className="w-3 h-3" />
                      <span>{currentUser.name} (Admin)</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      <UserIcon className="w-3 h-3" />
                      <span>{currentUser.name}</span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-2 items-center"
            >
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-white/60'
                  }`
                }
              >
                <Wallet className="w-5 h-5" />
                <span className="hidden sm:inline">Expenses</span>
              </NavLink>
              
              <NavLink
                to="/report"
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                      : 'text-gray-700 hover:bg-white/60'
                  }`
                }
              >
                <FileText className="w-5 h-5" />
                <span className="hidden sm:inline">Report</span>
              </NavLink>

              {isAdmin && (
                <NavLink
                  to="/database"
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                        : 'text-gray-700 hover:bg-white/60'
                    }`
                  }
                >
                  <Database className="w-5 h-5" />
                  <span className="hidden sm:inline">Database</span>
                </NavLink>
              )}

              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </motion.div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 pb-24">
        <Outlet />
      </main>
    </div>
  );
}