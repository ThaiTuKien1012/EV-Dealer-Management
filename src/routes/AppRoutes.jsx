import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';
import Layout from '../components/Layout';
import LoginPage from '../pages/LoginPage';
import DashboardAdmin from '../pages/admin/DashboardAdmin';
import DashboardManager from '../pages/manager/DashboardManager';
import DashboardStaff from '../pages/staff/DashboardStaff';
import { adminRoutes } from './admin-routes';
import { managerRoutes } from './manager-routes';
import { staffRoutes } from './staff-routes';
import { commonRoutes } from './common-routes';

// Role-based Dashboard Component
const DashboardRouter = () => {
  const { currentUser, isLoading } = useAuth();

  // Show loading while checking user
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Fallback: check localStorage if currentUser is not available
  let user = currentUser;
  if (!user) {
    try {
      const userStr = localStorage.getItem('user');
      if (userStr) {
        user = JSON.parse(userStr);
      }
    } catch (e) {
      console.error('Error parsing user from localStorage:', e);
    }
  }

  const role = user?.role;

  if (role === 'Admin') {
    return <DashboardAdmin />;
  } else if (role === 'Manager') {
    return <DashboardManager />;
  } else if (role === 'Staff') {
    return <DashboardStaff />;
  } else {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">Unable to Load Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            User role not recognized. Please log out and log in again.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Current role: {role || 'Unknown'}</p>
        </div>
      </div>
    );
  }
};

/**
 * Main App Routes Component
 * Maps all route configurations to React Router Routes
 */
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<LoginPage />} />

      {/* Role-based Dashboard */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Layout>
              <DashboardRouter />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Admin Routes */}
      {adminRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={
            <ProtectedRoute requiredRole="Admin">
              <Layout>{route.element}</Layout>
            </ProtectedRoute>
          }
        />
      ))}

      {/* Manager Routes */}
      {managerRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={
            <ProtectedRoute requiredRole="Manager">
              <Layout>{route.element}</Layout>
            </ProtectedRoute>
          }
        />
      ))}

      {/* Staff Routes */}
      {staffRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={
            <ProtectedRoute requiredRole="Staff">
              <Layout>{route.element}</Layout>
            </ProtectedRoute>
          }
        />
      ))}

      {/* Common Routes (multiple roles) */}
      {commonRoutes.map((route) => (
        <Route
          key={route.path}
          path={route.path}
          element={
            <ProtectedRoute allowedRoles={route.allowedRoles}>
              <Layout>{route.element}</Layout>
            </ProtectedRoute>
          }
        />
      ))}

      {/* 404 - Redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

