import { useState } from 'react';
import { motion } from 'framer-motion';
import { getRoleDisplayName } from '../../utils/roleDisplay';
import Card from '../../components/Card';
import DataTable from '../../components/ui/DataTable';
import StatsCard from '../../components/cards/StatsCard';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/badge/StatusBadge';
import { staggerContainer, staggerItem } from '../../lib/animations';
import LineChart from '../../components/charts/LineChart';
import BarChart from '../../components/charts/BarChart';
import PieChart from '../../components/charts/PieChart';
import {
  FiDollarSign,
  FiShoppingCart,
  FiTarget,
  FiPackage,
  FiPlay,
  FiTrendingUp,
  FiUsers,
  FiBarChart2,
} from 'react-icons/fi';

const DashboardManager = () => {
  const managerKPIs = [
    {
      title: 'My Sales',
      value: 150000,
      unit: '$',
      icon: <FiDollarSign size={24} />,
      color: 'blue',
      trend: 8,
    },
    {
      title: 'Orders Pending',
      value: 8,
      icon: <FiShoppingCart size={24} />,
      color: 'orange',
    },
    {
      title: 'Revenue vs Target',
      value: 85,
      unit: '%',
      icon: <FiTarget size={24} />,
      color: 'green',
      trend: 5,
    },
    {
      title: 'Inventory Count',
      value: 45,
      unit: 'units',
      icon: <FiPackage size={24} />,
      color: 'purple',
    },
  ];

  const staffSales = [
    { name: 'John', sales: 35000 },
    { name: 'Sarah', sales: 42000 },
    { name: 'Mike', sales: 28000 },
    { name: 'Lisa', sales: 38000 },
    { name: 'Tom', sales: 25000 },
  ];

  const topProducts = [
    { name: 'Model 3', value: 35 },
    { name: 'Model Y', value: 30 },
    { name: 'Model X', value: 20 },
    { name: 'Model S', value: 15 },
  ];

  const dailySales = Array.from({ length: 30 }, (_, i) => ({
    day: `Day ${i + 1}`,
    sales: 3000 + Math.random() * 2000 + i * 100,
  }));

  const recentOrders = [
    { id: 'ORD-101', customer: 'John Doe', vehicle: 'Model 3', total: 45000, status: 'Pending', date: '2024-01-15' },
    { id: 'ORD-102', customer: 'Jane Smith', vehicle: 'Model Y', total: 52000, status: 'Confirmed', date: '2024-01-14' },
    { id: 'ORD-103', customer: 'Bob Johnson', vehicle: 'Model S', total: 38000, status: 'Delivered', date: '2024-01-13' },
    { id: 'ORD-104', customer: 'Alice Brown', vehicle: 'Model X', total: 55000, status: 'Pending', date: '2024-01-12' },
    { id: 'ORD-105', customer: 'Charlie Wilson', vehicle: 'Model 3', total: 42000, status: 'Confirmed', date: '2024-01-11' },
  ];

  const staffPerformance = [
    { name: 'John', sales: 35000, target: 40000, performance: 87.5 },
    { name: 'Sarah', sales: 42000, target: 40000, performance: 105 },
    { name: 'Mike', sales: 28000, target: 35000, performance: 80 },
    { name: 'Lisa', sales: 38000, target: 40000, performance: 95 },
    { name: 'Tom', sales: 25000, target: 30000, performance: 83.3 },
  ];

  const orderColumns = [
    { key: 'id', label: 'Order ID', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'vehicle', label: 'Vehicle', sortable: true },
    { 
      key: 'total', 
      label: 'Total', 
      sortable: true,
      render: (value) => `$${value.toLocaleString()}`,
    },
    { 
      key: 'status', 
      label: 'Status', 
      sortable: true,
      render: (value) => <StatusBadge status={value.toLowerCase()} />,
    },
    { key: 'date', label: 'Date', sortable: true },
  ];

  const staffColumns = [
    { key: 'name', label: 'Name', sortable: true },
    { 
      key: 'sales', 
      label: 'Sales', 
      sortable: true,
      render: (value) => `$${value.toLocaleString()}`,
    },
    { 
      key: 'target', 
      label: 'Target', 
      sortable: true,
      render: (value) => `$${value.toLocaleString()}`,
    },
    { 
      key: 'performance', 
      label: 'Performance %', 
      sortable: true,
      render: (value) => `${value}%`,
    },
  ];

  const [featuredOrder] = useState(recentOrders[0]);

  return (
    <div className="space-y-6">
      {/* Hero Section - VinFast Light Style */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[50vh] rounded-xl overflow-hidden mb-8 shadow-lg"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-orange-500 to-red-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-orange-500/90 via-orange-400/50 to-transparent" />
        <div className="relative h-full flex items-end p-8 lg:p-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              Manager Dashboard
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Featured Order: {featuredOrder?.id} | Customer: {featuredOrder?.customer} | Total: ${featuredOrder?.total?.toLocaleString()}
            </p>
            <div className="flex space-x-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="primary"
                  size="lg"
                  icon={<FiPlay size={20} />}
                  iconPosition="left"
                  className="bg-white text-orange-600 hover:bg-gray-100"
                >
                  Review Orders
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white/20"
                >
                  View Reports
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Statistics Section */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {managerKPIs.map((kpi, index) => (
          <motion.div key={index} variants={staggerItem}>
            <StatsCard
              title={kpi.title}
              value={kpi.value}
              unit={kpi.unit || ''}
              icon={kpi.icon}
              trend={kpi.trend ? 'up' : undefined}
              trendValue={kpi.trend}
              color={kpi.color}
            />
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {[
          { label: 'Review Orders', icon: <FiShoppingCart size={24} />, color: 'blue' },
          { label: 'Staff Performance', icon: <FiUsers size={24} />, color: 'green' },
          { label: 'View Reports', icon: <FiBarChart2 size={24} />, color: 'purple' },
          { label: 'Inventory', icon: <FiPackage size={24} />, color: 'orange' },
        ].map((action, index) => {
          const colorClasses = {
            blue: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
            green: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400',
            purple: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
            orange: 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
          };
          return (
            <motion.div key={index} variants={staggerItem}>
              <Card className="cursor-pointer hover:shadow-lg transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${colorClasses[action.color]}`}>
                    {action.icon}
                  </div>
                  <span className="font-semibold text-gray-900 dark:text-white">{action.label}</span>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Revenue Progress */}
      <Card title="Revenue vs Target">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Progress: 85%</span>
            <span>$150,000 / $176,470</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '85%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-green-600 h-4 rounded-full"
            />
          </div>
        </div>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Sales by Staff Member">
          <BarChart data={staffSales} xKey="name" yKey="sales" height={400} />
        </Card>
        <Card title="Top Products">
          <PieChart data={topProducts} nameKey="name" valueKey="value" height={400} />
        </Card>
        <Card title="Sales Trend (Last 30 Days)" className="lg:col-span-2">
          <LineChart data={dailySales} xKey="day" yKey="sales" height={400} />
        </Card>
      </div>

      {/* Recent Orders */}
      <Card title="Recent Orders">
        <DataTable columns={orderColumns} data={recentOrders} exportable />
      </Card>

      {/* Staff Performance */}
      <Card title="Staff Performance">
        <DataTable columns={staffColumns} data={staffPerformance} exportable />
      </Card>
    </div>
  );
};

export default DashboardManager;
