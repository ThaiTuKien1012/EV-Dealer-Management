import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getRoleDisplayName } from '../utils/roleDisplay';
import { useEffect, useState } from 'react';

const ProtectedRoute = ({ children, requiredRole, allowedRoles }) => {
  const { isAuthenticated, currentUser, isLoading } = useAuth();
  const [isChecking, setIsChecking] = useState(true);

  // Check localStorage directly if context is still loading
  useEffect(() => {
    if (isLoading) {
      const checkAuth = () => {
        try {
          const token = localStorage.getItem('token');
          const user = localStorage.getItem('user');
          if (token && user) {
            // Auth data exists, wait a bit for context to update
            setTimeout(() => setIsChecking(false), 200);
          } else {
            setIsChecking(false);
          }
        } catch (err) {
          setIsChecking(false);
        }
      };
      checkAuth();
    } else {
      setIsChecking(false);
    }
  }, [isLoading]);

  if (isLoading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  // Check authentication - also check localStorage as fallback
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  const hasToken = !!token && !!userStr;
  
  if (!isAuthenticated && !hasToken) {
    return <Navigate to="/login" replace />;
  }

  // If we have token but context not updated yet, use localStorage user
  let user = currentUser;
  if (!user && userStr) {
    try {
      user = JSON.parse(userStr);
    } catch (e) {
      console.error('Error parsing user from localStorage:', e);
    }
  }

  // Check role access
  let hasAccess = true;
  if (requiredRole) {
    hasAccess = user?.role === requiredRole;
  } else if (allowedRoles && Array.isArray(allowedRoles)) {
    hasAccess = allowedRoles.includes(user?.role);
  }

  if (!hasAccess) {
    const requiredRolesText = allowedRoles 
      ? allowedRoles.map(r => getRoleDisplayName(r)).join(' or ')
      : getRoleDisplayName(requiredRole);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            You don't have permission to access this page. Required role: {requiredRolesText}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Your current role: {getRoleDisplayName(user?.role)}</p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;

