// Staff Pages
import VehiclePageStaff from '../pages/staff/VehiclePageStaff';
import OrderPageStaff from '../pages/staff/OrderPageStaff';
import MyCustomersPage from '../pages/staff/MyCustomersPage';
import StaffReportPage from '../pages/staff/StaffReportPage';

/**
 * Staff routes configuration
 * All routes require Staff role
 */
export const staffRoutes = [
  {
    path: '/staff/vehicles',
    element: <VehiclePageStaff />,
  },
  {
    path: '/staff/orders',
    element: <OrderPageStaff />,
  },
  {
    path: '/my-customers',
    element: <MyCustomersPage />,
  },
  {
    path: '/staff/reports',
    element: <StaffReportPage />,
  },
];

