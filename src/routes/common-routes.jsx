// Common Pages (accessible by multiple roles)
import QuotationPage from '../pages/QuotationPage';
import ContractPage from '../pages/ContractPage';
import TestDriveBookingPage from '../pages/TestDriveBookingPage';
import FeedbackComplaintPage from '../pages/FeedbackComplaintPage';
import DeliveryTrackingPage from '../pages/DeliveryTrackingPage';
import SalesTargetPage from '../pages/SalesTargetPage';

/**
 * Common routes configuration
 * Routes accessible by multiple roles based on allowedRoles
 */
export const commonRoutes = [
  {
    path: '/test-drive',
    element: <TestDriveBookingPage />,
    allowedRoles: ['Admin', 'Manager', 'Staff'],
  },
  {
    path: '/feedback',
    element: <FeedbackComplaintPage />,
    allowedRoles: ['Admin', 'Manager', 'Staff'],
  },
  {
    path: '/delivery-tracking',
    element: <DeliveryTrackingPage />,
    allowedRoles: ['Admin', 'Manager', 'Staff'],
  },
  {
    path: '/quotations',
    element: <QuotationPage />,
    allowedRoles: ['Staff', 'Manager'],
  },
  {
    path: '/contracts',
    element: <ContractPage />,
    allowedRoles: ['Staff', 'Manager', 'Admin'],
  },
  {
    path: '/sales-targets',
    element: <SalesTargetPage />,
    allowedRoles: ['Manager', 'Admin'],
  },
];

