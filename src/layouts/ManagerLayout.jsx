import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Breadcrumb from '../components/common/Breadcrumb';
import { uiStore } from '../store/uiStore';
import { motion } from 'framer-motion';
import { pageVariants } from '../lib/animations';

export default function ManagerLayout() {
  const sidebarOpen = uiStore((state) => state.sidebarOpen);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => uiStore.getState().setSidebarOpen(false)} />
        <motion.main
          variants={pageVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex-1 ml-0 lg:ml-64 transition-all duration-300 p-4 lg:p-6 mt-16"
        >
          <Breadcrumb />
          <Outlet />
        </motion.main>
      </div>
    </div>
  );
}

