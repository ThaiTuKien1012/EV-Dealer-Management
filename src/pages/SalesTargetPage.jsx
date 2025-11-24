import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Button from '../components/ui/Button';
import DataTable from '../components/ui/DataTable';
import KPICard from '../components/KPICard';
import { FiTarget, FiTrendingUp, FiTrendingDown, FiDollarSign } from 'react-icons/fi';
import { fadeInVariants, staggerContainer, staggerItem } from '../lib/animations';

const SalesTargetPage = () => {
  const { currentUser } = useAuth();
  const [period, setPeriod] = useState('month');
  const [targets, setTargets] = useState([]);

  const mockTargets = [
    { id: 1, salesperson: 'John Staff', vehicleModel: 'All Models', targetUnits: 15, actualUnits: 12, achievement: 80, targetAmount: 500000, actualAmount: 420000, revenueAchievement: 84, status: 'On Track' },
    { id: 2, salesperson: 'Sarah Staff', vehicleModel: 'Tesla Model 3', targetUnits: 10, actualUnits: 8, achievement: 80, targetAmount: 350000, actualAmount: 280000, revenueAchievement: 80, status: 'On Track' },
  ];

  useEffect(() => {
    if (targets.length === 0) {
      setTargets(mockTargets);
    }
  }, []);

  const kpis = useMemo(() => {
    const totalTarget = targets.reduce((sum, t) => sum + t.targetUnits, 0);
    const totalActual = targets.reduce((sum, t) => sum + t.actualUnits, 0);
    const avgAchievement = targets.length > 0 ? targets.reduce((sum, t) => sum + t.achievement, 0) / targets.length : 0;
    return { totalTarget, totalActual, avgAchievement };
  }, [targets]);

  const columns = [
    { key: 'salesperson', label: 'Nhân viên', sortable: true },
    { key: 'vehicleModel', label: 'Model', sortable: true },
    { key: 'targetUnits', label: 'Mục tiêu (units)', sortable: true },
    { key: 'actualUnits', label: 'Thực tế (units)', sortable: true },
    {
      key: 'achievement',
      label: 'Đạt được %',
      sortable: true,
      render: (value) => (
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div
              className={`h-2 rounded-full ${value < 50 ? 'bg-red-600' : value < 80 ? 'bg-yellow-600' : 'bg-green-600'}`}
              style={{ width: `${Math.min(value, 100)}%` }}
            />
          </div>
          <span className="text-sm font-medium">{value}%</span>
        </div>
      ),
    },
    { key: 'targetAmount', label: 'Mục tiêu ($)', sortable: true, render: (v) => `$${v?.toLocaleString()}` },
    { key: 'actualAmount', label: 'Thực tế ($)', sortable: true, render: (v) => `$${v?.toLocaleString()}` },
    { key: 'revenueAchievement', label: 'Đạt doanh thu %', sortable: true, render: (v) => `${v}%` },
    {
      key: 'status',
      label: 'Trạng thái',
      render: (value) => {
        const colors = { 'On Track': 'green', 'At Risk': 'yellow', 'Exceeded': 'blue' };
        return <span className={`px-2 py-1 rounded text-xs font-medium bg-${colors[value]}-100 text-${colors[value]}-800`}>{value}</span>;
      },
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Mục Tiêu Bán Hàng</h1>
          <p className="text-gray-600 mt-1">Theo dõi mục tiêu và thành tích bán hàng</p>
        </div>
        <div className="flex gap-2">
          <select value={period} onChange={(e) => setPeriod(e.target.value)} className="px-4 py-2 border rounded-lg">
            <option value="month">Tháng này</option>
            <option value="quarter">Quý này</option>
            <option value="year">Năm này</option>
          </select>
        </div>
      </motion.div>

      <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <motion.div variants={staggerItem}>
          <KPICard title="Tổng mục tiêu" value={kpis.totalTarget} unit="units" icon={<FiTarget size={24} />} color="blue" />
        </motion.div>
        <motion.div variants={staggerItem}>
          <KPICard title="Thực tế" value={kpis.totalActual} unit="units" icon={<FiTrendingUp size={24} />} color="green" />
        </motion.div>
        <motion.div variants={staggerItem}>
          <KPICard title="Đạt được" value={kpis.avgAchievement.toFixed(1)} unit="%" icon={<FiTrendingUp size={24} />} color="purple" />
        </motion.div>
        <motion.div variants={staggerItem}>
          <KPICard title="Còn lại" value={kpis.totalTarget - kpis.totalActual} unit="units" icon={<FiTrendingDown size={24} />} color="orange" />
        </motion.div>
      </motion.div>

      <Card>
        <DataTable columns={columns} data={targets} exportable />
      </Card>
    </div>
  );
};

export default SalesTargetPage;

