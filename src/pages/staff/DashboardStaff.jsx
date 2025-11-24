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
import PieChart from '../../components/charts/PieChart';
import {
  FiShoppingCart,
  FiTarget,
  FiTrendingUp,
  FiUser,
  FiPlay,
  FiUsers,
  FiPlus,
} from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const DashboardStaff = () => {
  const navigate = useNavigate();

  const staffKPIs = [
    {
      title: 'My Sales This Month',
      value: 12,
      unit: 'units',
      icon: <FiShoppingCart size={24} />,
      color: 'blue',
      trend: 15,
    },
    {
      title: 'Sales Target',
      value: 15,
      unit: 'units',
      icon: <FiTarget size={24} />,
      color: 'orange',
    },
    {
      title: 'Performance',
      value: 80,
      unit: '%',
      icon: <FiTrendingUp size={24} />,
      color: 'green',
      trend: 5,
    },
    {
      title: 'My Customers',
      value: 24,
      icon: <FiUser size={24} />,
      color: 'purple',
    },
  ];

  const monthlySales = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    sales: 5 + Math.random() * 5 + i * 0.5,
  }));

  const vehicleTypes = [
    { name: 'SUV', value: 40 },
    { name: 'Sedan', value: 35 },
    { name: 'Truck', value: 15 },
    { name: 'Sport', value: 10 },
  ];

  const myRecentOrders = [
    { id: 'ORD-201', customer: 'John Nguyen', vehicle: 'Model 3', total: 45000, status: 'Pending', date: '2024-01-15' },
    { id: 'ORD-202', customer: 'Sarah Lee', vehicle: 'Model Y', total: 52000, status: 'Confirmed', date: '2024-01-14' },
    { id: 'ORD-203', customer: 'Mike Chen', vehicle: 'Model S', total: 38000, status: 'Delivered', date: '2024-01-13' },
    { id: 'ORD-204', customer: 'Lisa Wang', vehicle: 'Model X', total: 55000, status: 'Pending', date: '2024-01-12' },
    { id: 'ORD-205', customer: 'Tom Kim', vehicle: 'Model 3', total: 42000, status: 'Confirmed', date: '2024-01-11' },
  ];

  const recentCustomers = [
    { name: 'John Nguyen', phone: '0901234567', lastVisit: '2024-01-15' },
    { name: 'Sarah Lee', phone: '0912345678', lastVisit: '2024-01-14' },
    { name: 'Mike Chen', phone: '0923456789', lastVisit: '2024-01-13' },
    { name: 'Lisa Wang', phone: '0934567890', lastVisit: '2024-01-12' },
    { name: 'Tom Kim', phone: '0945678901', lastVisit: '2024-01-11' },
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

  const customerColumns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'lastVisit', label: 'Last Visit', sortable: true },
  ];

  const [featuredOrder] = useState(myRecentOrders[0]);

  return (
    <div className="space-y-6">
      {/* Hero Section - VinFast Light Style */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-[50vh] rounded-xl overflow-hidden mb-8 shadow-lg"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-400 via-green-500 to-teal-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-green-500/90 via-green-400/50 to-transparent" />
        <div className="relative h-full flex items-end p-8 lg:p-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl font-bold text-white mb-4">
              Staff Dashboard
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
                  onClick={() => navigate('/staff/orders')}
                  className="bg-white text-green-600 hover:bg-gray-100"
                >
                  View My Orders
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={() => navigate('/my-customers')}
                  className="border-white text-white hover:bg-white/20"
                >
                  My Customers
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
        {staffKPIs.map((kpi, index) => (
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

      {/* Performance Progress */}
      <Card title="Performance vs Target">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
            <span>Progress: 80%</span>
            <span>12 / 15 units</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '80%' }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-green-600 h-4 rounded-full"
            />
          </div>
        </div>
      </Card>

      {/* Quick Actions */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        <motion.div variants={staggerItem}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <Button
              variant="primary"
              size="lg"
              fullWidth
              icon={<FiPlus size={20} />}
              iconPosition="left"
              onClick={() => navigate('/staff/orders')}
            >
              Create New Order
            </Button>
          </Card>
        </motion.div>
        <motion.div variants={staggerItem}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              icon={<FiUsers size={20} />}
              iconPosition="left"
              onClick={() => navigate('/my-customers')}
            >
              Add New Customer
            </Button>
          </Card>
        </motion.div>
        <motion.div variants={staggerItem}>
          <Card className="cursor-pointer hover:shadow-lg transition-shadow">
            <Button
              variant="outline"
              size="lg"
              fullWidth
              icon={<FiUser size={20} />}
              iconPosition="left"
              onClick={() => navigate('/my-customers')}
            >
              View My Customers
            </Button>
          </Card>
        </motion.div>
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="My Monthly Sales Trend">
          <LineChart data={monthlySales} xKey="month" yKey="sales" height={400} />
        </Card>
        <Card title="Sales by Vehicle Type">
          <PieChart data={vehicleTypes} nameKey="name" valueKey="value" height={400} />
        </Card>
      </div>

      {/* Recent Orders */}
      <Card title="My Recent Orders">
        <DataTable columns={orderColumns} data={myRecentOrders} exportable />
      </Card>

      {/* Recent Customers */}
      <Card title="Recent Customers">
        <DataTable columns={customerColumns} data={recentCustomers} exportable />
      </Card>
    </div>
  );
};

export default DashboardStaff;
