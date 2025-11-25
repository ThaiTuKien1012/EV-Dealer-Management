import VehicleRouter from '../components/VehicleRouter';

// Admin Pages
import VehiclePageAdmin from '../pages/admin/VehiclePageAdmin';
import OrderPageAdmin from '../pages/admin/OrderPageAdmin';
import CustomerPageAdmin from '../pages/admin/CustomerPageAdmin';
import DealershipPage from '../pages/admin/DealershipPage';
import PromotionPage from '../pages/admin/PromotionPage';
import AdminReportPage from '../pages/admin/AdminReportPage';
import InventoryPageAdmin from '../pages/admin/InventoryPageAdmin';
import UserManagementPage from '../pages/admin/UserManagementPage';
import SettingsPage from '../pages/SettingsPage';
import WholesalePricingPage from '../pages/admin/WholesalePricingPage';
import DealerReceivablesPage from '../pages/admin/DealerReceivablesPage';

/**
 * Admin routes configuration
 * All routes require Admin role
 * Note: Dashboard route (/) is handled separately in AppRoutes
 */
export const adminRoutes = [
  {
    path: '/vehicles',
    element: <VehicleRouter />,
  },
  {
    path: '/orders',
    element: <OrderPageAdmin />,
  },
  {
    path: '/customers',
    element: <CustomerPageAdmin />,
  },
  {
    path: '/dealerships',
    element: <DealershipPage />,
  },
  {
    path: '/promotions',
    element: <PromotionPage />,
  },
  {
    path: '/reports',
    element: <AdminReportPage />,
  },
  {
    path: '/inventory',
    element: <InventoryPageAdmin />,
  },
  {
    path: '/users',
    element: <UserManagementPage />,
  },
  {
    path: '/settings',
    element: <SettingsPage />,
  },
  {
    path: '/wholesale-pricing',
    element: <WholesalePricingPage />,
  },
  {
    path: '/dealer-receivables',
    element: <DealerReceivablesPage />,
  },
];

