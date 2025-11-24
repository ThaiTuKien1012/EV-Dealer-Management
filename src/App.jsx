import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './lib/theme-provider';
import { ToastProvider } from './components/notifications/ToastProvider';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import VehicleRouter from './components/VehicleRouter';

// Admin Pages
import DashboardAdmin from './pages/admin/DashboardAdmin';
import VehiclePageAdmin from './pages/admin/VehiclePageAdmin';
import OrderPageAdmin from './pages/admin/OrderPageAdmin';
import CustomerPageAdmin from './pages/admin/CustomerPageAdmin';
import DealershipPage from './pages/admin/DealershipPage';
import PromotionPage from './pages/admin/PromotionPage';
import AdminReportPage from './pages/admin/AdminReportPage';
import InventoryPageAdmin from './pages/admin/InventoryPageAdmin';
import UserManagementPage from './pages/admin/UserManagementPage';
import SettingsPage from './pages/SettingsPage';

// Manager Pages
import DashboardManager from './pages/manager/DashboardManager';
import OrderPageManager from './pages/manager/OrderPageManager';
import StaffManagementPage from './pages/manager/StaffManagementPage';
import CustomerPageManager from './pages/manager/CustomerPageManager';
import InventoryPageManager from './pages/manager/InventoryPageManager';
import ManagerReportPage from './pages/manager/ManagerReportPage';
import ManagerSettingsPage from './pages/manager/ManagerSettingsPage';

// Staff Pages
import DashboardStaff from './pages/staff/DashboardStaff';
import VehiclePageStaff from './pages/staff/VehiclePageStaff';
import OrderPageStaff from './pages/staff/OrderPageStaff';
import MyCustomersPage from './pages/staff/MyCustomersPage';
import StaffReportPage from './pages/staff/StaffReportPage';

// New Feature Pages
import QuotationPage from './pages/QuotationPage';
import ContractPage from './pages/ContractPage';
import TestDriveBookingPage from './pages/TestDriveBookingPage';
import FeedbackComplaintPage from './pages/FeedbackComplaintPage';
import WholesalePricingPage from './pages/admin/WholesalePricingPage';
import SalesTargetPage from './pages/SalesTargetPage';
import DealerReceivablesPage from './pages/admin/DealerReceivablesPage';
import DeliveryTrackingPage from './pages/DeliveryTrackingPage';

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

  console.log('DashboardRouter - currentUser:', currentUser, 'role:', role);

  if (role === 'Admin') {
    return <DashboardAdmin />;
  } else if (role === 'Manager') {
    return <DashboardManager />;
  } else if (role === 'Staff') {
    return <DashboardStaff />;
  } else {
    // Fallback: show error or default to Admin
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

function App() {
  return (
    <ThemeProvider defaultTheme="light" enableSystem={true}>
      <ToastProvider>
        <AuthProvider>
          <BrowserRouter>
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

          {/* Vehicles Route - All roles */}
          <Route
            path="/vehicles"
            element={
              <ProtectedRoute>
                <Layout>
                  <VehicleRouter />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/orders"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <OrderPageAdmin />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/customers"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <CustomerPageAdmin />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dealerships"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <DealershipPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/promotions"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <PromotionPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <AdminReportPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/inventory"
            element={
              <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                <Layout>
                  <InventoryPageAdmin />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <UserManagementPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <SettingsPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Manager Routes */}
          <Route
            path="/manager/orders"
            element={
              <ProtectedRoute requiredRole="Manager">
                <Layout>
                  <OrderPageManager />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/customers"
            element={
              <ProtectedRoute requiredRole="Manager">
                <Layout>
                  <CustomerPageManager />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/staff"
            element={
              <ProtectedRoute requiredRole="Manager">
                <Layout>
                  <StaffManagementPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/inventory"
            element={
              <ProtectedRoute requiredRole="Manager">
                <Layout>
                  <InventoryPageManager />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/reports"
            element={
              <ProtectedRoute requiredRole="Manager">
                <Layout>
                  <ManagerReportPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/manager/settings"
            element={
              <ProtectedRoute requiredRole="Manager">
                <Layout>
                  <ManagerSettingsPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* Staff Routes */}
          <Route
            path="/staff/vehicles"
            element={
              <ProtectedRoute requiredRole="Staff">
                <Layout>
                  <VehiclePageStaff />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff/orders"
            element={
              <ProtectedRoute requiredRole="Staff">
                <Layout>
                  <OrderPageStaff />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-customers"
            element={
              <ProtectedRoute requiredRole="Staff">
                <Layout>
                  <MyCustomersPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/staff/reports"
            element={
              <ProtectedRoute requiredRole="Staff">
                <Layout>
                  <StaffReportPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* New Feature Routes - All Roles */}
          <Route
            path="/test-drive"
            element={
              <ProtectedRoute>
                <Layout>
                  <TestDriveBookingPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/feedback"
            element={
              <ProtectedRoute>
                <Layout>
                  <FeedbackComplaintPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/delivery-tracking"
            element={
              <ProtectedRoute>
                <Layout>
                  <DeliveryTrackingPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* New Feature Routes - Staff & Manager */}
          <Route
            path="/quotations"
            element={
              <ProtectedRoute allowedRoles={['Staff', 'Manager']}>
                <Layout>
                  <QuotationPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/contracts"
            element={
              <ProtectedRoute allowedRoles={['Staff', 'Manager', 'Admin']}>
                <Layout>
                  <ContractPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* New Feature Routes - Manager & Admin */}
          <Route
            path="/sales-targets"
            element={
              <ProtectedRoute allowedRoles={['Manager', 'Admin']}>
                <Layout>
                  <SalesTargetPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* New Feature Routes - Admin Only */}
          <Route
            path="/wholesale-pricing"
            element={
              <ProtectedRoute requiredRole="Admin">
                <Layout>
                  <WholesalePricingPage />
                </Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dealer-receivables"
            element={
              <ProtectedRoute allowedRoles={['Admin', 'Manager']}>
                <Layout>
                  <DealerReceivablesPage />
                </Layout>
              </ProtectedRoute>
            }
          />

          {/* 404 - Redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;
