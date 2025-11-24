import { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/Card';
import KPICard from '../../components/KPICard';
import Table from '../../components/Table';
import Button from '../../components/Button';
import DealershipBarChart from '../../components/DealershipBarChart';
import VehiclePieChart from '../../components/VehiclePieChart';
import SalesLineChart from '../../components/SalesLineChart';
import { calculateCommission, COMMISSION_RULES } from '../../utils/businessRules';
import { FiDollarSign, FiShoppingCart, FiTrendingUp, FiPackage, FiAlertCircle } from 'react-icons/fi';

const ReportPage = () => {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('sales');
  
  // Mock personal orders data (only current staff's orders)
  const personalOrders = [
    { id: 'ORD-001', vehicle: 'Tesla Model 3', qty: 1, total: 35000, date: '2024-01-10', status: 'Delivered' },
    { id: 'ORD-002', vehicle: 'Tesla Model Y', qty: 1, total: 55000, date: '2024-01-08', status: 'Confirmed' },
    { id: 'ORD-003', vehicle: 'Tesla Model S', qty: 1, total: 95000, date: '2024-01-05', status: 'Delivered' },
  ];
  
  // Calculate personal stats
  const personalStats = useMemo(() => {
    const totalSales = personalOrders.reduce((sum, order) => sum + order.total, 0);
    const totalCommission = personalOrders
      .filter(order => order.status === 'Delivered' || order.status === 'Confirmed')
      .reduce((sum, order) => sum + calculateCommission(order.total), 0);
    const totalOrders = personalOrders.length;
    const avgOrderValue = totalOrders > 0 ? totalSales / totalOrders : 0;
    
    return {
      totalSales,
      totalCommission,
      totalOrders,
      avgOrderValue,
    };
  }, []);

  const tabs = [
    { id: 'sales', label: 'Sales' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'forecast', label: 'Forecast' },
    { id: 'debt', label: 'Debt' },
  ];

  // Personal Sales Report Data (only current staff)
  const salesKPIs = [
    { title: 'Total Sales', value: Math.round(personalStats.totalSales), unit: '$', icon: <FiDollarSign size={24} />, color: 'blue', trend: 12 },
    { title: 'Total Orders', value: personalStats.totalOrders, icon: <FiShoppingCart size={24} />, color: 'green' },
    { title: 'Average Order Value', value: Math.round(personalStats.avgOrderValue), unit: '$', icon: <FiTrendingUp size={24} />, color: 'purple' },
    { title: 'Total Commission', value: Math.round(personalStats.totalCommission), unit: '$', icon: <FiDollarSign size={24} />, color: 'orange' },
  ];

  const dealershipSales = [
    { dealership: 'Dealership A', sales: 450000 },
    { dealership: 'Dealership B', sales: 380000 },
    { dealership: 'Dealership C', sales: 520000 },
    { dealership: 'Dealership D', sales: 350000 },
    { dealership: 'Dealership E', sales: 420000 },
  ];

  const staffSales = [
    { name: 'John', sales: 125000 },
    { name: 'Sarah', sales: 142000 },
    { name: 'Mike', sales: 98000 },
    { name: 'Lisa', sales: 138000 },
    { name: 'Tom', sales: 85000 },
    { name: 'Emma', sales: 112000 },
    { name: 'David', sales: 105000 },
    { name: 'Sophia', sales: 128000 },
  ];

  const monthlySales = Array.from({ length: 12 }, (_, i) => ({
    month: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i],
    sales: 150000 + Math.random() * 50000 + i * 10000,
  }));

  const topVehicles = [
    { name: 'Model 3', value: 35 },
    { name: 'Model Y', value: 30 },
    { name: 'Model S', value: 15 },
    { name: 'Model X', value: 12 },
    { name: 'Audi e-tron', value: 8 },
  ];

  const topVehiclesTable = [
    { vehicle: 'Tesla Model 3', qty: 45, revenue: 1575000, trend: '↑' },
    { vehicle: 'Tesla Model Y', value: 38, revenue: 2090000, trend: '↑' },
    { vehicle: 'Tesla Model S', qty: 22, revenue: 2090000, trend: '→' },
    { vehicle: 'Tesla Model X', qty: 18, revenue: 1890000, trend: '↓' },
    { vehicle: 'Audi e-tron', qty: 15, revenue: 975000, trend: '↑' },
  ];

  // Inventory Report Data
  const inventoryKPIs = [
    { title: 'Total Inventory Units', value: 127, icon: <FiPackage size={24} />, color: 'blue' },
    { title: 'Average Stock per Dealership', value: 42, icon: <FiPackage size={24} />, color: 'green' },
    { title: 'Low Stock Count', value: 8, icon: <FiAlertCircle size={24} />, color: 'orange' },
    { title: 'Overstocked', value: 3, icon: <FiPackage size={24} />, color: 'purple' },
  ];

  const inventoryData = [
    { dealership: 'Dealership A', vehicle: 'Tesla Model 3', stock: 5, reserved: 2, available: 3, status: 'Normal' },
    { dealership: 'Dealership A', vehicle: 'Tesla Model Y', stock: 3, reserved: 1, available: 2, status: 'Low' },
    { dealership: 'Dealership B', vehicle: 'Tesla Model 3', stock: 4, reserved: 0, available: 4, status: 'Normal' },
    { dealership: 'Dealership B', vehicle: 'Tesla Model S', stock: 2, reserved: 1, available: 1, status: 'Low' },
  ];

  const inventoryChart = [
    { dealership: 'Dealership A', inStock: 45, reserved: 12 },
    { dealership: 'Dealership B', inStock: 38, reserved: 8 },
    { dealership: 'Dealership C', inStock: 44, reserved: 15 },
  ];

  // Forecast Report Data
  const forecastData = [
    { month: 'Month +1', demand: 45 },
    { month: 'Month +2', demand: 52 },
    { month: 'Month +3', demand: 48 },
  ];

  const forecastTable = [
    { vehicle: 'Model 3', current: 45, month1: 50, month2: 55, month3: 52, trend: '↑' },
    { vehicle: 'Model Y', current: 38, month1: 42, month2: 45, month3: 48, trend: '↑' },
    { vehicle: 'Model S', current: 22, month1: 20, month2: 18, month3: 16, trend: '↓' },
  ];

  const recommendations = [
    'Increase production of Model 3 (high demand trend)',
    'Reduce inventory of Model X (declining sales)',
    'Monitor Model Y demand closely (growing trend)',
  ];

  // Debt Report Data
  const debtKPIs = [
    { title: 'Total Unpaid Amount', value: 245000, unit: '$', icon: <FiDollarSign size={24} />, color: 'red' },
    { title: 'Overdue Orders', value: 12, icon: <FiAlertCircle size={24} />, color: 'orange' },
    { title: 'Oldest Unpaid (days)', value: 45, icon: <FiAlertCircle size={24} />, color: 'red' },
  ];

  const unpaidOrders = [
    { orderId: 'ORD-001', customer: 'John Doe', amount: 35000, daysOverdue: 45, status: 'Overdue' },
    { orderId: 'ORD-002', customer: 'Jane Smith', amount: 52000, daysOverdue: 32, status: 'Overdue' },
    { orderId: 'ORD-003', customer: 'Bob Johnson', amount: 28000, daysOverdue: 15, status: 'Pending' },
  ];

  const debtByMethod = [
    { name: 'Cash', value: 35 },
    { name: 'Installment', value: 65 },
  ];

  const renderSalesTab = () => {
    // Calculate commission for each order
    const ordersWithCommission = useMemo(() => {
      return personalOrders.map(order => ({
        ...order,
        commission: calculateCommission(order.total),
        commissionRate: (calculateCommission(order.total) / order.total * 100).toFixed(2),
      }));
    }, []);
    
    return (
      <div className="space-y-6">
        <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Personal Stats Only:</strong> You can only see your own sales and commission data.
          </p>
          <p className="text-xs text-blue-600 mt-1">
            Commission: {COMMISSION_RULES.CALCULATION.BASE_RATE * 100}% base rate (tiered) | 
            Payment: {COMMISSION_RULES.PAYMENT.FREQUENCY} (Day {COMMISSION_RULES.PAYMENT.SETTLEMENT_DAY}) | 
            Min Payout: ${COMMISSION_RULES.PAYMENT.MIN_PAYOUT}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {salesKPIs.map((kpi, index) => (
            <KPICard key={index} {...kpi} />
          ))}
        </div>

        <Card title="Commission Details">
          <Table
            columns={[
              { key: 'id', label: 'Order ID', sortable: true },
              { key: 'vehicle', label: 'Vehicle', sortable: true },
              { key: 'qty', label: 'Qty', sortable: true },
              { key: 'total', label: 'Order Total', sortable: true, render: (v) => `$${v.toLocaleString()}` },
              { key: 'commission', label: 'Commission', sortable: true, render: (v) => `$${v.toFixed(2)}` },
              { key: 'commissionRate', label: 'Rate', sortable: true, render: (v) => `${v}%` },
              { key: 'date', label: 'Date', sortable: true },
              { key: 'status', label: 'Status', sortable: true },
            ]}
            data={ordersWithCommission}
          />
          <div className="mt-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex justify-between items-center">
              <span className="font-semibold">Total Commission:</span>
              <span className="text-xl font-bold text-green-600">
                ${personalStats.totalCommission.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Next payment: {COMMISSION_RULES.PAYMENT.FREQUENCY} on day {COMMISSION_RULES.PAYMENT.SETTLEMENT_DAY}
            </p>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card title="Monthly Sales Trend (Personal)">
            <SalesLineChart data={monthlySales} xKey="month" yKey="sales" height={400} />
          </Card>
          <Card title="Sales by Vehicle (Personal)">
            <VehiclePieChart data={topVehicles} height={400} />
          </Card>
        </div>
      </div>
    );
  };

  const renderInventoryTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {inventoryKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <Card title="Inventory by Dealership">
        <DealershipBarChart data={inventoryChart} xKey="dealership" yKey="inStock" height={400} />
      </Card>

      <Card title="Inventory Details">
        <Table
          columns={[
            { key: 'dealership', label: 'Dealership', sortable: true },
            { key: 'vehicle', label: 'Vehicle Model', sortable: true },
            { key: 'stock', label: 'Current Stock', sortable: true },
            { key: 'reserved', label: 'Reserved', sortable: true },
            { key: 'available', label: 'Available', sortable: true },
            {
              key: 'status',
              label: 'Status',
              sortable: true,
              render: (v) => (
                <span className={v === 'Low' ? 'text-red-600 font-semibold' : 'text-green-600'}>
                  {v}
                </span>
              ),
            },
          ]}
          data={inventoryData}
        />
      </Card>
    </div>
  );

  const renderForecastTab = () => (
    <div className="space-y-6">
      <Card title="3-Month Demand Forecast (AI Prediction)">
        <SalesLineChart data={forecastData} xKey="month" yKey="demand" height={400} />
        <p className="text-sm text-gray-500 mt-4">AI Mock - Real forecasting in Phase 2</p>
      </Card>

      <Card title="Forecast by Vehicle">
        <Table
          columns={[
            { key: 'vehicle', label: 'Vehicle', sortable: true },
            { key: 'current', label: 'Current Month', sortable: true },
            { key: 'month1', label: 'Month +1', sortable: true },
            { key: 'month2', label: 'Month +2', sortable: true },
            { key: 'month3', label: 'Month +3', sortable: true },
            { key: 'trend', label: 'Trend', sortable: true },
          ]}
          data={forecastTable}
        />
      </Card>

      <Card title="Recommendations">
        <div className="space-y-3">
          {recommendations.map((rec, index) => (
            <div key={index} className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-blue-800">{rec}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderDebtTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {debtKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <Card title="Unpaid Orders">
        <Table
          columns={[
            { key: 'orderId', label: 'Order ID', sortable: true },
            { key: 'customer', label: 'Customer', sortable: true },
            { key: 'amount', label: 'Amount', sortable: true, render: (v) => `$${v.toLocaleString()}` },
            {
              key: 'daysOverdue',
              label: 'Days Overdue',
              sortable: true,
              render: (v) => (
                <span className={v > 30 ? 'text-red-600 font-semibold' : v > 15 ? 'text-orange-600' : 'text-gray-600'}>
                  {v}
                </span>
              ),
            },
            { key: 'status', label: 'Status', sortable: true },
            {
              key: 'action',
              label: 'Action',
              render: () => (
                <Button variant="outline" size="sm">
                  Send Reminder
                </Button>
              ),
            },
          ]}
          data={unpaidOrders}
        />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Debt by Payment Method">
          <VehiclePieChart data={debtByMethod} height={300} />
        </Card>
        <Card title="Collections Status">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Collected: $2,205,000</span>
                <span>90%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-green-600 h-4 rounded-full" style={{ width: '90%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Pending: $245,000</span>
                <span>10%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div className="bg-red-600 h-4 rounded-full" style={{ width: '10%' }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Reports & Analytics</h1>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'sales' && renderSalesTab()}
        {activeTab === 'inventory' && renderInventoryTab()}
        {activeTab === 'forecast' && renderForecastTab()}
        {activeTab === 'debt' && renderDebtTab()}
      </div>
    </div>
  );
};

export default ReportPage;

