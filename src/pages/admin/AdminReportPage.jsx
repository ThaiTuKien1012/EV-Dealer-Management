import { useState, useMemo } from 'react';
import Card from '../../components/Card';
import KPICard from '../../components/KPICard';
import Table from '../../components/Table';
import Button from '../../components/Button';
import DealershipBarChart from '../../components/DealershipBarChart';
import VehiclePieChart from '../../components/VehiclePieChart';
import SalesLineChart from '../../components/SalesLineChart';
import { calculateDebt, getInventoryAlert } from '../../utils/businessRules';
import { REPORT_RULES } from '../../utils/businessRules';
import { FiDollarSign, FiShoppingCart, FiTrendingUp, FiPackage, FiAlertCircle } from 'react-icons/fi';

const ReportPage = () => {
  const [activeTab, setActiveTab] = useState('sales');

  const tabs = [
    { id: 'sales', label: 'Sales' },
    { id: 'inventory', label: 'Inventory' },
    { id: 'forecast', label: 'Forecast' },
    { id: 'debt', label: 'Debt' },
  ];

  // Sales Report Data
  const salesKPIs = [
    { title: 'Total Sales', value: 2450000, unit: '$', icon: <FiDollarSign size={24} />, color: 'blue', trend: 12 },
    { title: 'Total Orders', value: 142, icon: <FiShoppingCart size={24} />, color: 'green' },
    { title: 'Average Order Value', value: 17254, unit: '$', icon: <FiTrendingUp size={24} />, color: 'purple' },
    { title: 'Revenue Trend', value: 'Up', icon: <FiTrendingUp size={24} />, color: 'orange', trend: 8 },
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
  const totalInventory = useMemo(() => {
    return inventoryData.reduce((sum, item) => sum + item.stock, 0);
  }, [inventoryData]);
  
  const inventoryKPIs = [
    { title: 'Total Inventory Units', value: totalInventory, icon: <FiPackage size={24} />, color: 'blue' },
    { title: 'Average Stock per Dealership', value: Math.round(totalInventory / 3), icon: <FiPackage size={24} />, color: 'green' },
    { title: 'Low Stock Count', value: lowStockCount, icon: <FiAlertCircle size={24} />, color: 'orange' },
    { title: 'Overstocked', value: inventoryData.filter(item => item.stock >= REPORT_RULES.INVENTORY.OVERSTOCK_THRESHOLD).length, icon: <FiPackage size={24} />, color: 'purple' },
  ];

  const inventoryDataRaw = [
    { dealership: 'Dealership A', vehicle: 'Tesla Model 3', stock: 5, reserved: 2, available: 3 },
    { dealership: 'Dealership A', vehicle: 'Tesla Model Y', stock: 3, reserved: 1, available: 2 },
    { dealership: 'Dealership B', vehicle: 'Tesla Model 3', stock: 4, reserved: 0, available: 4 },
    { dealership: 'Dealership B', vehicle: 'Tesla Model S', stock: 2, reserved: 1, available: 1 },
    { dealership: 'Dealership C', vehicle: 'Tesla Model X', stock: 1, reserved: 0, available: 1 }, // Critical
  ];
  
  // Apply inventory alerts based on business rules
  const inventoryData = useMemo(() => {
    return inventoryDataRaw.map(item => {
      const alert = getInventoryAlert(item.available);
      return {
        ...item,
        status: alert.level === 'critical' ? 'Critical' : alert.level === 'low' ? 'Low' : 'Normal',
        alertLevel: alert.level,
        alertMessage: alert.message,
      };
    });
  }, []);
  
  const lowStockCount = useMemo(() => {
    return inventoryData.filter(item => 
      item.available <= REPORT_RULES.INVENTORY.LOW_STOCK_THRESHOLD
    ).length;
  }, [inventoryData]);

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
    { title: 'Total Unpaid Amount', value: Math.round(totalUnpaid), unit: '$', icon: <FiDollarSign size={24} />, color: 'red' },
    { title: 'Overdue Orders', value: unpaidOrders.filter(o => o.daysOverdue > REPORT_RULES.DEBT.OVERDUE_THRESHOLD_DAYS).length, icon: <FiAlertCircle size={24} />, color: 'orange' },
    { title: 'Oldest Unpaid (days)', value: Math.max(...unpaidOrders.map(o => o.daysOverdue), 0), icon: <FiAlertCircle size={24} />, color: 'red' },
  ];

  const unpaidOrdersRaw = [
    { orderId: 'ORD-001', customer: 'John Doe', amount: 35000, daysOverdue: 45, status: 'Overdue' },
    { orderId: 'ORD-002', customer: 'Jane Smith', amount: 52000, daysOverdue: 32, status: 'Overdue' },
    { orderId: 'ORD-003', customer: 'Bob Johnson', amount: 28000, daysOverdue: 15, status: 'Pending' },
  ];
  
  // Calculate debt with interest for orders > 30 days
  const unpaidOrders = useMemo(() => {
    return unpaidOrdersRaw.map(order => ({
      ...order,
      originalAmount: order.amount,
      totalDebt: calculateDebt(order.amount, order.daysOverdue),
      interest: order.daysOverdue > REPORT_RULES.DEBT.OVERDUE_THRESHOLD_DAYS 
        ? calculateDebt(order.amount, order.daysOverdue) - order.amount 
        : 0,
    }));
  }, []);
  
  const totalUnpaid = useMemo(() => {
    return unpaidOrders.reduce((sum, order) => sum + order.totalDebt, 0);
  }, [unpaidOrders]);

  const debtByMethod = [
    { name: 'Cash', value: 35 },
    { name: 'Installment', value: 65 },
  ];

  const renderSalesTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {salesKPIs.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Sales by Dealership">
          <DealershipBarChart data={dealershipSales} xKey="dealership" yKey="sales" height={400} />
        </Card>
        <Card title="Sales by Staff Member">
          <DealershipBarChart data={staffSales} xKey="name" yKey="sales" height={400} />
        </Card>
        <Card title="Monthly Sales Trend">
          <SalesLineChart data={monthlySales} xKey="month" yKey="sales" height={400} />
        </Card>
        <Card title="Sales by Vehicle">
          <VehiclePieChart data={topVehicles} height={400} />
        </Card>
      </div>

      <Card title="Top Vehicles">
        <Table
          columns={[
            { key: 'vehicle', label: 'Vehicle Name', sortable: true },
            { key: 'qty', label: 'Quantity Sold', sortable: true },
            { key: 'revenue', label: 'Revenue', sortable: true, render: (v) => `$${v.toLocaleString()}` },
            { key: 'trend', label: 'Trend', sortable: true },
          ]}
          data={topVehiclesTable}
        />
      </Card>

      <Button variant="primary">Export CSV</Button>
    </div>
  );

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
              render: (v, row) => {
                const alert = getInventoryAlert(row.available);
                const colorClass = alert.level === 'critical' 
                  ? 'text-red-700 font-bold bg-red-100 px-2 py-1 rounded' 
                  : alert.level === 'low' 
                  ? 'text-orange-600 font-semibold' 
                  : 'text-green-600';
                return (
                  <span className={colorClass}>
                    {v} {alert.level === 'critical' && '⚠️'}
                  </span>
                );
              },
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
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-semibold text-blue-800 mb-2">Forecast Algorithm:</p>
          <p className="text-xs text-blue-700">
            Algorithm: {REPORT_RULES.FORECAST.ALGORITHM} | 
            Periods: {REPORT_RULES.FORECAST.PERIODS} months | 
            Confidence: {(REPORT_RULES.FORECAST.CONFIDENCE_LEVEL * 100).toFixed(0)}%
          </p>
          <p className="text-xs text-gray-500 mt-2">Note: Currently using mock data. Real AI forecasting will be implemented in Phase 2.</p>
        </div>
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
        <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>Debt Calculation:</strong> Orders overdue &gt; {REPORT_RULES.DEBT.OVERDUE_THRESHOLD_DAYS} days incur {(REPORT_RULES.DEBT.INTEREST_RATE * 100).toFixed(0)}% interest per month.
          </p>
        </div>
        <Table
          columns={[
            { key: 'orderId', label: 'Order ID', sortable: true },
            { key: 'customer', label: 'Customer', sortable: true },
            { 
              key: 'originalAmount', 
              label: 'Original Amount', 
              sortable: true, 
              render: (v) => `$${v.toLocaleString()}` 
            },
            {
              key: 'daysOverdue',
              label: 'Days Overdue',
              sortable: true,
              render: (v) => (
                <span className={v > REPORT_RULES.DEBT.CRITICAL_THRESHOLD_DAYS ? 'text-red-700 font-bold' : v > REPORT_RULES.DEBT.OVERDUE_THRESHOLD_DAYS ? 'text-red-600 font-semibold' : v > 15 ? 'text-orange-600' : 'text-gray-600'}>
                  {v} {v > REPORT_RULES.DEBT.OVERDUE_THRESHOLD_DAYS && '⚠️'}
                </span>
              ),
            },
            { 
              key: 'interest', 
              label: 'Interest', 
              sortable: true, 
              render: (v) => v > 0 ? `$${v.toFixed(2)}` : '-'
            },
            { 
              key: 'totalDebt', 
              label: 'Total Debt', 
              sortable: true, 
              render: (v, row) => (
                <span className={row.daysOverdue > REPORT_RULES.DEBT.OVERDUE_THRESHOLD_DAYS ? 'font-bold text-red-700' : ''}>
                  ${v.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              )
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

