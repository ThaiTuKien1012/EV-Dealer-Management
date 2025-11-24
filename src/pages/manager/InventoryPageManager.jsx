import Card from '../../components/Card';
import Table from '../../components/Table';
import Badge from '../../components/Badge';

const InventoryPage = () => {
  const inventoryData = [
    { dealership: 'Dealership A', vehicle: 'Tesla Model 3', stock: 5, reserved: 2, available: 3, status: 'Normal' },
    { dealership: 'Dealership A', vehicle: 'Tesla Model Y', stock: 3, reserved: 1, available: 2, status: 'Low' },
    { dealership: 'Dealership B', vehicle: 'Tesla Model 3', stock: 4, reserved: 0, available: 4, status: 'Normal' },
    { dealership: 'Dealership B', vehicle: 'Tesla Model S', stock: 2, reserved: 1, available: 1, status: 'Low' },
  ];

  const columns = [
    { key: 'dealership', label: 'Dealership', sortable: true },
    { key: 'vehicle', label: 'Vehicle Model', sortable: true },
    { key: 'stock', label: 'Current Stock', sortable: true },
    { key: 'reserved', label: 'Reserved', sortable: true },
    { key: 'available', label: 'Available', sortable: true },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => (
        <Badge status={value === 'Low' ? 'pending' : 'active'}>{value}</Badge>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Inventory Management</h1>
      <Card title="Inventory Overview">
        <Table columns={columns} data={inventoryData} />
      </Card>
    </div>
  );
};

export default InventoryPage;

