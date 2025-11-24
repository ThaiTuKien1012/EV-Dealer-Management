import { useState } from 'react';
import { motion } from 'framer-motion';
import { getRoleDisplayName } from '../../utils/roleDisplay';
import KPICard from '../../components/KPICard';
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
  FiHome,
  FiTruck,
  FiDollarSign,
  FiShoppingCart,
  FiPlay,
  FiTrendingUp,
} from 'react-icons/fi';

const DashboardAdmin = () => {
  const adminKPIs = [
    {
      title: 'Total Dealerships',
      value: 15,
      icon: <FiHome size={24} />,
      color: 'blue',
    },
    {
      title: 'Total Vehicles in Stock',
      value: 127,
      icon: <FiTruck size={24} />,
      color: 'green',
    },
    {
      title: 'Total Sales This Month',
      value: 245000,
      unit: '$',
      icon: <FiDollarSign size={24} />,
      color: 'purple',
      trend: 12,
    },
    {
      title: 'Active Orders',
      value: 42,
      icon: <FiShoppingCart size={24} />,
      color: 'orange',
    },
  ];

  const dealershipSales = [
    { dealership: 'Dealership A', sales: 45000 },
    { dealership: 'Dealership B', sales: 38000 },
    { dealership: 'Dealership C', sales: 52000 },
    { dealership: 'Dealership D', sales: 35000 },
    { dealership: 'Dealership E', sales: 42000 },
    { dealership: 'Dealership F', sales: 48000 },
    { dealership: 'Dealership G', sales: 39000 },
    { dealership: 'Dealership H', sales: 41000 },
  ];

  const topVehicles = [
    { name: 'Tesla Model 3', value: 25 },
    { name: 'Tesla Model Y', value: 22 },
    { name: 'Tesla Model S', value: 15 },
    { name: 'Tesla Model X', value: 18 },
    { name: 'Audi e-tron', value: 20 },
  ];

  const monthlySales = [
    { month: 'Jan', sales: 120000 },
    { month: 'Feb', sales: 135000 },
    { month: 'Mar', sales: 150000 },
    { month: 'Apr', sales: 165000 },
    { month: 'May', sales: 180000 },
    { month: 'Jun', sales: 195000 },
    { month: 'Jul', sales: 210000 },
    { month: 'Aug', sales: 225000 },
    { month: 'Sep', sales: 230000 },
    { month: 'Oct', sales: 235000 },
    { month: 'Nov', sales: 240000 },
    { month: 'Dec', sales: 245000 },
  ];

  const vehicleTypes = [
    { name: 'SUV', value: 40 },
    { name: 'Sedan', value: 35 },
    { name: 'Truck', value: 15 },
    { name: 'Sport', value: 10 },
  ];

  const recentOrders = [
    { id: 'ORD-001', customer: 'John Doe', dealership: 'Dealership A', vehicle: 'Tesla Model 3', total: 45000, status: 'Pending', date: '2024-01-15' },
    { id: 'ORD-002', customer: 'Jane Smith', dealership: 'Dealership B', vehicle: 'Tesla Model Y', total: 52000, status: 'Confirmed', date: '2024-01-14' },
    { id: 'ORD-003', customer: 'Bob Johnson', dealership: 'Dealership C', vehicle: 'Tesla Model S', total: 38000, status: 'Delivered', date: '2024-01-13' },
    { id: 'ORD-004', customer: 'Alice Brown', dealership: 'Dealership A', vehicle: 'Tesla Model X', total: 55000, status: 'Pending', date: '2024-01-12' },
    { id: 'ORD-005', customer: 'Charlie Wilson', dealership: 'Dealership D', vehicle: 'Tesla Model 3', total: 42000, status: 'Confirmed', date: '2024-01-11' },
    { id: 'ORD-006', customer: 'Diana Lee', dealership: 'Dealership E', vehicle: 'Tesla Model Y', total: 48000, status: 'Delivered', date: '2024-01-10' },
    { id: 'ORD-007', customer: 'Edward Chen', dealership: 'Dealership F', vehicle: 'Tesla Model 3', total: 35000, status: 'Cancelled', date: '2024-01-09' },
    { id: 'ORD-008', customer: 'Fiona Taylor', dealership: 'Dealership G', vehicle: 'Tesla Model S', total: 51000, status: 'Confirmed', date: '2024-01-08' },
    { id: 'ORD-009', customer: 'George Martinez', dealership: 'Dealership H', vehicle: 'Tesla Model X', total: 44000, status: 'Pending', date: '2024-01-07' },
    { id: 'ORD-010', customer: 'Helen White', dealership: 'Dealership A', vehicle: 'Tesla Model 3', total: 39000, status: 'Delivered', date: '2024-01-06' },
  ];

  const orderColumns = [
    { key: 'id', label: 'Order ID', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'dealership', label: 'Dealership', sortable: true },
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

  const [featuredOrder] = useState(recentOrders[0]);

  return (
    <div className="space-y-6">
      {/* Hero Section - VinFast Light Style */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[50vh] rounded-xl overflow-hidden mb-8 shadow-lg"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-600/90 via-blue-500/50 to-transparent" />
        <div className="relative h-full flex items-end p-8 lg:p-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              Featured Order: {featuredOrder?.id}
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Customer: {featuredOrder?.customer} | Vehicle: {featuredOrder?.vehicle} | Total: ${featuredOrder?.total?.toLocaleString()}
            </p>
            <div className="flex space-x-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="primary"
                  size="lg"
                  icon={<FiPlay size={20} />}
                  iconPosition="left"
                  className="bg-white text-blue-600 hover:bg-gray-100"
                >
                  View Details
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-white text-white hover:bg-white/20"
                >
                  Take Action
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
        {adminKPIs.map((kpi, index) => (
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
          { label: 'New Order', icon: <FiShoppingCart size={24} />, color: 'blue' },
          { label: 'View Reports', icon: <FiTrendingUp size={24} />, color: 'green' },
          { label: 'Manage Customers', icon: <FiHome size={24} />, color: 'purple' },
          { label: 'Settings', icon: <FiTruck size={24} />, color: 'orange' },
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Sales by Dealership">
          <BarChart data={dealershipSales} xKey="dealership" yKey="sales" height={400} />
        </Card>
        <Card title="Top 5 Vehicles">
          <PieChart data={topVehicles} nameKey="name" valueKey="value" height={400} />
        </Card>
        <Card title="Monthly Sales Trend">
          <LineChart data={monthlySales} xKey="month" yKey="sales" height={400} />
        </Card>
        <Card title="Sales by Vehicle Type">
          <PieChart data={vehicleTypes} nameKey="name" valueKey="value" height={400} />
        </Card>
      </div>

      {/* Recent Orders Table */}
      <Card title="Recent Orders">
        <DataTable columns={orderColumns} data={recentOrders} exportable />
      </Card>
    </div>
  );
};

export default DashboardAdmin;

