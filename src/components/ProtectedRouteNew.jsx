import { Navigate } from 'react-router-dom';
import { authStore } from '../store/authStore';
import { usePermission } from '../hooks/usePermission';
import { getRoleDisplayName } from '../utils/roleDisplay';
import { useEffect, useState } from 'react';

export const ProtectedRoute = ({ children, requiredRole, allowedRoles }) => {
  const token = authStore((state) => state.token);
  const user = authStore((state) => state.user);
  const isLoading = authStore((state) => state.isLoading);
  const { hasRole } = usePermission();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    if (isLoading) {
      const checkAuth = () => {
        try {
          const storedToken = localStorage.getItem('token');
          const storedUser = localStorage.getItem('user');
          if (storedToken && storedUser) {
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
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-300">Loading...</p>
        </div>
      </div>
    );
  }

  // Check authentication
  const hasToken = !!token || !!localStorage.getItem('token');
  const currentUser = user || (() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  })();

  if (!hasToken || !currentUser) {
    return <Navigate to="/login" replace />;
  }

  // Check role access
  let hasAccess = true;
  if (requiredRole) {
    hasAccess = hasRole(requiredRole);
  } else if (allowedRoles && Array.isArray(allowedRoles)) {
    hasAccess = hasRole(allowedRoles);
  }

  if (!hasAccess) {
    const requiredRolesText = allowedRoles
      ? allowedRoles.map((r) => getRoleDisplayName(r)).join(' or ')
      : getRoleDisplayName(requiredRole);
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            You don't have permission to access this page. Required role: {requiredRolesText}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Your current role: {getRoleDisplayName(currentUser?.role)}
          </p>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;

