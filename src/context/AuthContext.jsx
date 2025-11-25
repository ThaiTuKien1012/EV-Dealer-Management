import { createContext, useContext, useState, useEffect } from 'react';
import { mockStaff, mockDealerships } from '../data/mockData';

const AuthContext = createContext(null);

// Map email patterns to mock staff/manager IDs for consistent testing
const EMAIL_TO_USER_MAP = {
  'admin@test.com': { id: 1, role: 'Admin', name: 'Admin User', dealership: null },
  'manager@test.com': { id: 201, role: 'Manager', name: 'Manager User', dealership: 'Dealership A' },
  'staff@test.com': { id: 101, role: 'Staff', name: 'Staff One', dealership: 'Dealership A' },
};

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

      const emailLower = email.toLowerCase();
      let user;

      // Check if email matches predefined test accounts
      if (EMAIL_TO_USER_MAP[emailLower]) {
        const mapped = EMAIL_TO_USER_MAP[emailLower];
        user = {
          id: mapped.id,
          name: mapped.name,
          email: email,
          role: mapped.role,
          dealership: mapped.dealership,
        };
      } else {
        // Determine role based on email prefix
        let userRole;
        if (emailLower.startsWith('admin@') || emailLower.includes('admin')) {
          userRole = 'Admin';
        } else if (emailLower.startsWith('manager@') || emailLower.includes('manager')) {
          userRole = 'Manager';
        } else if (emailLower.startsWith('staff@') || emailLower.includes('staff')) {
          userRole = 'Staff';
        } else {
          // Default: random role distribution
          const random = Math.random();
          if (random < 0.1) {
            userRole = 'Admin';
          } else if (random < 0.4) {
            userRole = 'Manager';
          } else {
            userRole = 'Staff';
          }
        }

        // For Staff/Manager, try to find matching mockStaff entry
        let userId, userName, dealership = null;
        
        if (userRole === 'Staff' || userRole === 'Manager') {
          // Try to find staff by email
          const staffMember = mockStaff.find(s => 
            s.email.toLowerCase() === emailLower || 
            s.name.toLowerCase().includes(emailLower.split('@')[0])
          );
          
          if (staffMember) {
            userId = staffMember.id;
            userName = staffMember.name;
            dealership = staffMember.dealership;
          } else {
            // Fallback: use first available staff for the role
            const availableStaff = mockStaff.filter(s => s.role === userRole);
            if (availableStaff.length > 0) {
              const selected = availableStaff[0];
              userId = selected.id;
              userName = selected.name;
              dealership = selected.dealership;
            } else {
              // Last resort: generate ID
              userId = userRole === 'Manager' ? 200 + Math.floor(Math.random() * 10) : 100 + Math.floor(Math.random() * 10);
              userName = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
              dealership = mockDealerships[0]?.name || null;
            }
          }
        } else {
          // Admin
          userId = 1;
          userName = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
          dealership = null;
        }

        user = {
          id: userId,
          name: userName,
          email: email,
          role: userRole,
          dealership: dealership,
        };
      }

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

