import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { getRoleDisplayName } from '../utils/roleDisplay';
import ThemeToggle from './common/ThemeToggle';
import { FiMenu, FiLogOut, FiUser } from 'react-icons/fi';
import { slideInVariants } from '../lib/animations';

const Navbar = ({ onMenuClick }) => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 10);
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <motion.nav
      variants={slideInVariants.top}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 h-16 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-white dark:bg-gray-900 shadow-md backdrop-blur-md'
          : 'bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800'
      } text-gray-900 dark:text-white`}
    >
      <div className="flex items-center justify-between h-full px-4 lg:px-6">
        {/* Left: Logo + Hamburger */}
        <div className="flex items-center space-x-4">
          <motion.button
            onClick={onMenuClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-700 dark:text-gray-300"
          >
            <FiMenu size={24} />
          </motion.button>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">EV</span>
            </div>
            <span className="font-bold text-lg hidden sm:block text-gray-900 dark:text-white">EV Dealer Management</span>
          </motion.div>
        </div>

        {/* Right: Theme Toggle + User Info + Logout */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
            <FiUser size={18} />
            <span>{currentUser?.name || 'User'}</span>
            <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded text-xs font-medium">
              {getRoleDisplayName(currentUser?.role || 'Staff')}
            </span>
          </div>
          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-700 dark:text-gray-300"
          >
            <FiLogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;

