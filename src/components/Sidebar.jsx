import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { staggerContainer, staggerItem } from '../lib/animations';
import {
  FiHome,
  FiTruck,
  FiShoppingCart,
  FiUsers,
  FiBarChart2,
  FiBox,
  FiSettings,
  FiMapPin,
  FiGift,
  FiLock,
  FiX,
  FiFileText,
  FiFile,
  FiCalendar,
  FiMessageSquare,
  FiDollarSign,
  FiTarget,
  FiTrendingUp,
  FiTruck as FiTruckIcon,
} from 'react-icons/fi';

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { currentUser } = useAuth();
  const role = currentUser?.role;
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Admin Menu Items
  const adminMenuItems = [
    { path: '/', label: 'Dashboard', icon: FiHome },
    { path: '/vehicles', label: 'Vehicles', icon: FiTruck },
    { path: '/orders', label: 'Orders', icon: FiShoppingCart },
    { path: '/quotations', label: 'Báo Giá', icon: FiFileText },
    { path: '/contracts', label: 'Hợp Đồng', icon: FiFile },
    { path: '/customers', label: 'Customers', icon: FiUsers },
    { path: '/test-drive', label: 'Lịch Lái Thử', icon: FiCalendar },
    { path: '/feedback', label: 'Phản Hồi', icon: FiMessageSquare },
    { path: '/dealerships', label: 'Dealerships', icon: FiMapPin },
    { path: '/wholesale-pricing', label: 'Giá Bán Buôn', icon: FiDollarSign },
    { path: '/sales-targets', label: 'Mục Tiêu', icon: FiTarget },
    { path: '/dealer-receivables', label: 'Công Nợ', icon: FiTrendingUp },
    { path: '/delivery-tracking', label: 'Tracking', icon: FiTruckIcon },
    { path: '/promotions', label: 'Promotions', icon: FiGift },
    { path: '/reports', label: 'Reports', icon: FiBarChart2 },
    { path: '/inventory', label: 'Inventory', icon: FiBox },
    { path: '/users', label: 'Users & Permissions', icon: FiLock },
    { path: '/settings', label: 'Settings', icon: FiSettings },
  ];

  // Manager Menu Items
  const managerMenuItems = [
    { path: '/', label: 'Dashboard', icon: FiHome },
    { path: '/vehicles', label: 'Vehicles', icon: FiTruck },
    { path: '/manager/orders', label: 'Orders', icon: FiShoppingCart },
    { path: '/quotations', label: 'Báo Giá', icon: FiFileText },
    { path: '/contracts', label: 'Hợp Đồng', icon: FiFile },
    { path: '/manager/customers', label: 'Customers', icon: FiUsers },
    { path: '/test-drive', label: 'Lịch Lái Thử', icon: FiCalendar },
    { path: '/feedback', label: 'Phản Hồi', icon: FiMessageSquare },
    { path: '/manager/staff', label: 'Staff', icon: FiUsers },
    { path: '/sales-targets', label: 'Mục Tiêu', icon: FiTarget },
    { path: '/dealer-receivables', label: 'Công Nợ', icon: FiTrendingUp },
    { path: '/delivery-tracking', label: 'Tracking', icon: FiTruckIcon },
    { path: '/manager/inventory', label: 'Inventory', icon: FiBox },
    { path: '/manager/reports', label: 'Reports', icon: FiBarChart2 },
    { path: '/manager/settings', label: 'Settings', icon: FiSettings },
  ];

  // Staff Menu Items
  const staffMenuItems = [
    { path: '/', label: 'Dashboard', icon: FiHome },
    { path: '/vehicles', label: 'Vehicles', icon: FiTruck },
    { path: '/staff/orders', label: 'Orders', icon: FiShoppingCart },
    { path: '/quotations', label: 'Báo Giá', icon: FiFileText },
    { path: '/contracts', label: 'Hợp Đồng', icon: FiFile },
    { path: '/my-customers', label: 'My Customers', icon: FiUsers },
    { path: '/test-drive', label: 'Lịch Lái Thử', icon: FiCalendar },
    { path: '/feedback', label: 'Phản Hồi', icon: FiMessageSquare },
    { path: '/delivery-tracking', label: 'Tracking', icon: FiTruckIcon },
    { path: '/staff/reports', label: 'Reports', icon: FiBarChart2 },
  ];

  // Get menu items based on role
  const getMenuItems = () => {
    if (role === 'Admin') return adminMenuItems;
    if (role === 'Manager') return managerMenuItems;
    return staffMenuItems;
  };

  const menuItems = getMenuItems();

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isDesktop ? 0 : (isOpen ? 0 : '-100%'),
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-50 shadow-sm ${
          isDesktop ? 'translate-x-0' : ''
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Close Button */}
          <div className="lg:hidden flex justify-end p-4">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <FiX size={24} />
            </button>
          </div>

          {/* Menu Items */}
          <motion.nav
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex-1 px-4 py-4 space-y-2"
          >
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <motion.div
                  key={item.path}
                  variants={staggerItem}
                  custom={index}
                >
                  <Link
                    to={item.path}
                    onClick={onClose}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all relative group ${
                      active
                        ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-semibold border-l-4 border-blue-600'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                    >
                      <Icon size={20} />
                    </motion.div>
                    <span>{item.label}</span>
                    {active && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="absolute left-0 top-0 bottom-0 w-1 bg-blue-600 rounded-r"
                        initial={false}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </motion.nav>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
