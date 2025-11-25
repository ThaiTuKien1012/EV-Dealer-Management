// This provider wraps the app and syncs Zustand store with localStorage
// It's a compatibility layer for existing AuthContext usage
import { useEffect } from 'react';
import { authStore } from '../store/authStore';

export const AuthProvider = ({ children }) => {
  useEffect(() => {
    // Load user from localStorage on mount
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    if (token && userStr) {
      try {
        const user = JSON.parse(userStr);
        authStore.getState().setUser(user);
        authStore.getState().setToken(token);
      } catch (err) {
        console.error('Error loading auth data:', err);
      }
    }
  }, []);

  return <>{children}</>;
};

