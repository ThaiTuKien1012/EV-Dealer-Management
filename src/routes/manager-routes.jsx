// Manager Pages
import OrderPageManager from '../pages/manager/OrderPageManager';
import StaffManagementPage from '../pages/manager/StaffManagementPage';
import CustomerPageManager from '../pages/manager/CustomerPageManager';
import InventoryPageManager from '../pages/manager/InventoryPageManager';
import ManagerReportPage from '../pages/manager/ManagerReportPage';
import ManagerSettingsPage from '../pages/manager/ManagerSettingsPage';

/**
 * Manager routes configuration
 * All routes require Manager role
 */
export const managerRoutes = [
  {
    path: '/manager/orders',
    element: <OrderPageManager />,
  },
  {
    path: '/manager/customers',
    element: <CustomerPageManager />,
  },
  {
    path: '/manager/staff',
    element: <StaffManagementPage />,
  },
  {
    path: '/manager/inventory',
    element: <InventoryPageManager />,
  },
  {
    path: '/manager/reports',
    element: <ManagerReportPage />,
  },
  {
    path: '/manager/settings',
    element: <ManagerSettingsPage />,
  },
];

