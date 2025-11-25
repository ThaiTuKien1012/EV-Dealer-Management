// Compatibility layer: AuthContext that uses Zustand store
// This allows existing code using useAuth() to continue working
import { createContext, useContext, useEffect, useState } from 'react';
import { authStore } from '../store/authStore';

const AuthContext = createContext(null);

export const AuthProviderCompat = ({ children }) => {
  const [user, setUser] = useState(authStore.getState().user);
  const [token, setToken] = useState(authStore.getState().token);
  const [isLoading, setIsLoading] = useState(authStore.getState().isLoading);
  const [error, setError] = useState(authStore.getState().error);

  // Subscribe to authStore changes
  useEffect(() => {
    const unsubscribe = authStore.subscribe((state) => {
      setUser(state.user);
      setToken(state.token);
      setIsLoading(state.isLoading);
      setError(state.error);
    });

    return unsubscribe;
  }, []);

  const value = {
    currentUser: user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    error,
    login: authStore.getState().login,
    logout: authStore.getState().logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    // Fallback to Zustand store directly if context not available
    const state = authStore.getState();
    return {
      currentUser: state.user,
      token: state.token,
      isAuthenticated: !!state.token && !!state.user,
      isLoading: state.isLoading,
      error: state.error,
      login: state.login,
      logout: state.logout,
    };
  }
  return context;
};

