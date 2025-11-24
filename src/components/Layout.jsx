import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Breadcrumb from './common/Breadcrumb';
import { pageVariants } from '../lib/animations';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      // Auto-open sidebar on desktop
      if (desktop) {
        setSidebarOpen(true);
      }
    };
    
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen || isDesktop} onClose={() => setSidebarOpen(false)} />
        <motion.main
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex-1 ml-0 lg:ml-64 transition-all duration-300 p-4 lg:p-6 mt-16 bg-gray-50 dark:bg-gray-900"
        >
          <Breadcrumb />
          {children}
        </motion.main>
      </div>
    </div>
  );
};

export default Layout;

