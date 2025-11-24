import { useState, useMemo } from 'react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import DealershipBarChart from '../../components/DealershipBarChart';
import { calculateCommission, PERFORMANCE_RULES } from '../../utils/businessRules';

const StaffManagementPage = () => {
  const [staff] = useState([
    { 
      id: 1, 
      name: 'John Staff', 
      email: 'john@example.com', 
      sales: 35000, 
      target: 40000, 
      orders: 12,
      customerSatisfaction: 4.5,
      conversionRate: 0.65,
      lastActivity: '2024-01-15' 
    },
    { 
      id: 2, 
      name: 'Sarah Staff', 
      email: 'sarah@example.com', 
      sales: 42000, 
      target: 40000, 
      orders: 15,
      customerSatisfaction: 4.8,
      conversionRate: 0.72,
      lastActivity: '2024-01-14' 
    },
    { 
      id: 3, 
      name: 'Mike Staff', 
      email: 'mike@example.com', 
      sales: 28000, 
      target: 35000, 
      orders: 10,
      customerSatisfaction: 4.2,
      conversionRate: 0.58,
      lastActivity: '2024-01-13' 
    },
  ]);

  // Calculate performance metrics and bonus
  const staffWithMetrics = useMemo(() => {
    return staff.map(s => {
      const performance = (s.sales / s.target) * 100;
      const bonus = calculateCommission(s.sales);
      const targetBonus = performance >= 100 ? s.sales * PERFORMANCE_RULES.BONUS.TARGET_BONUS : 0;
      const totalBonus = bonus + targetBonus;
      
      // Calculate weighted performance score
      const weightedScore = 
        (s.orders / 20) * PERFORMANCE_RULES.METRICS.WEIGHTS.orders * 100 +
        (s.sales / 50000) * PERFORMANCE_RULES.METRICS.WEIGHTS.revenue * 100 +
        (s.customerSatisfaction / 5) * PERFORMANCE_RULES.METRICS.WEIGHTS.customer_satisfaction * 100 +
        (s.conversionRate) * PERFORMANCE_RULES.METRICS.WEIGHTS.conversion_rate * 100;
      
      return {
        ...s,
        performance: performance.toFixed(1),
        bonus: bonus.toFixed(2),
        targetBonus: targetBonus.toFixed(2),
        totalBonus: totalBonus.toFixed(2),
        weightedScore: weightedScore.toFixed(1),
      };
    });
  }, [staff]);

  const staffSales = staff.map(s => ({ name: s.name, sales: s.sales }));

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'sales', label: 'Sales', sortable: true, render: (v) => `$${v.toLocaleString()}` },
    { key: 'target', label: 'Target', sortable: true, render: (v) => `$${v.toLocaleString()}` },
    { key: 'performance', label: 'Performance %', sortable: true, render: (v) => `${v}%` },
    { key: 'orders', label: 'Orders', sortable: true },
    { key: 'customerSatisfaction', label: 'Satisfaction', sortable: true, render: (v) => `${v}/5.0` },
    { key: 'conversionRate', label: 'Conversion', sortable: true, render: (v) => `${(v * 100).toFixed(0)}%` },
    { key: 'totalBonus', label: 'Bonus', sortable: true, render: (v) => `$${parseFloat(v).toLocaleString()}` },
    { key: 'lastActivity', label: 'Last Activity', sortable: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Staff Management</h1>
      <Card title="Staff Sales Comparison">
        <DealershipBarChart data={staffSales} xKey="name" yKey="sales" height={300} />
      </Card>
      <Card>
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Performance Metrics:</strong> Orders ({PERFORMANCE_RULES.METRICS.WEIGHTS.orders * 100}%), 
            Revenue ({PERFORMANCE_RULES.METRICS.WEIGHTS.revenue * 100}%), 
            Customer Satisfaction ({PERFORMANCE_RULES.METRICS.WEIGHTS.customer_satisfaction * 100}%), 
            Conversion Rate ({PERFORMANCE_RULES.METRICS.WEIGHTS.conversion_rate * 100}%)
          </p>
          <p className="text-xs text-blue-600 mt-1">
            <strong>Bonus Calculation:</strong> Base {PERFORMANCE_RULES.BONUS.BASE_PERCENTAGE * 100}% of sales + 
            {PERFORMANCE_RULES.BONUS.TARGET_BONUS * 100}% if target achieved
          </p>
        </div>
        <Table columns={columns} data={staffWithMetrics} />
      </Card>
      
      <Card title="Target Settings">
        <div className="space-y-4">
          <div className="p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">
              <strong>Default Monthly Targets:</strong>
            </p>
            <ul className="mt-2 text-sm text-gray-600 space-y-1">
              <li>• Orders: {PERFORMANCE_RULES.TARGETS.DEFAULT_MONTHLY_ORDERS} units/month</li>
              <li>• Revenue: ${PERFORMANCE_RULES.TARGETS.DEFAULT_MONTHLY_REVENUE.toLocaleString()}/month</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">
              Adjustment Frequency: {PERFORMANCE_RULES.TARGETS.ADJUSTMENT_FREQUENCY}
            </p>
          </div>
          <Button variant="outline">Adjust Targets</Button>
        </div>
      </Card>
    </div>
  );
};

export default StaffManagementPage;

