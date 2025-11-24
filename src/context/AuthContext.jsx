import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load token and user from localStorage on mount
  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        setToken(storedToken);
        setCurrentUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error('Error loading auth data:', err);
      setError('Failed to load authentication data');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    try {
      setIsLoading(true);
      setError(null);

      // Mock login - accept any email/password
      // Determine role based on email prefix
      let userRole;
      const emailLower = email.toLowerCase();
      
      if (emailLower.startsWith('admin@') || emailLower.includes('admin')) {
        userRole = 'Admin';
      } else if (emailLower.startsWith('manager@') || emailLower.includes('manager')) {
        userRole = 'Manager';
      } else if (emailLower.startsWith('staff@') || emailLower.includes('staff')) {
        userRole = 'Staff';
      } else {
        // Default: random role distribution (Admin 10%, Manager 30%, Staff 60%)
        const random = Math.random();
        if (random < 0.1) {
          userRole = 'Admin';
        } else if (random < 0.4) {
          userRole = 'Manager';
        } else {
          userRole = 'Staff';
        }
      }
      
      const userId = Math.floor(Math.random() * 100) + 1;
      const userName = email.split('@')[0];

      const user = {
        id: userId,
        name: userName.charAt(0).toUpperCase() + userName.slice(1),
        email: email,
        role: userRole,
      };

      const mockToken = `token_${Math.random().toString(36).substring(2, 15)}_${Date.now()}`;

      // Store in localStorage FIRST
      localStorage.setItem('token', mockToken);
      localStorage.setItem('user', JSON.stringify(user));

      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 300));

      // Update state AFTER localStorage is set
      setToken(mockToken);
      setCurrentUser(user);
      
      // Wait a bit more to ensure state is updated
      await new Promise((resolve) => setTimeout(resolve, 100));

      setIsLoading(false);
      return { success: true, token: mockToken, user };
    } catch (err) {
      const errorMessage = 'Login failed. Please try again.';
      setError(errorMessage);
      setIsLoading(false);
      throw new Error(errorMessage);
    }
  };

  const logout = () => {
    try {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setToken(null);
      setCurrentUser(null);
      setError(null);
    } catch (err) {
      console.error('Error during logout:', err);
      setError('Failed to logout');
    }
  };

  const value = {
    currentUser,
    token,
    isAuthenticated: !!token && !!currentUser,
    isLoading,
    error,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

