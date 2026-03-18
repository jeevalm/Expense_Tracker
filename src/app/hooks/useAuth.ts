import { useState, useEffect } from 'react';
import { User } from '../types/user';

export function useAuth() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage on mount
    const userData = localStorage.getItem('currentUser');
    console.log('useAuth: Checking localStorage:', userData);
    if (userData) {
      try {
        const user = JSON.parse(userData);
        console.log('useAuth: User found in localStorage:', user);
        setCurrentUser(user);
      } catch (e) {
        console.error('useAuth: Error parsing user data:', e);
        localStorage.removeItem('currentUser');
      }
    }
    setLoading(false);
  }, []);

  const login = (user: User) => {
    console.log('useAuth: Logging in user:', user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('isLoggedIn', 'true');
    setCurrentUser(user);
  };

  const logout = () => {
    console.log('useAuth: Logging out');
    localStorage.removeItem('currentUser');
    localStorage.removeItem('isLoggedIn');
    setCurrentUser(null);
  };

  return {
    currentUser,
    isAuthenticated: !!currentUser,
    isAdmin: currentUser?.role === 'admin',
    loading,
    login,
    logout,
  };
}