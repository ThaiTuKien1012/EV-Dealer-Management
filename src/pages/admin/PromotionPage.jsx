import { useState } from 'react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { FiPlus } from 'react-icons/fi';

const PromotionPage = () => {
  const [promotions] = useState([
    { id: 1, name: 'Summer Sale', discount: 10, vehicle: 'All Models', dealership: 'All', validFrom: '2024-06-01', validTo: '2024-08-31', status: 'Active' },
    { id: 2, name: 'Tesla Special', discount: 15, vehicle: 'Tesla Model 3', dealership: 'Dealership A', validFrom: '2024-01-01', validTo: '2024-12-31', status: 'Active' },
    { id: 3, name: 'New Year', discount: 20, vehicle: 'All Models', dealership: 'All', validFrom: '2024-01-01', validTo: '2024-01-31', status: 'Expired' },
  ]);

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'discount', label: 'Discount %', sortable: true, render: (v) => `${v}%` },
    { key: 'vehicle', label: 'Vehicle', sortable: true },
    { key: 'dealership', label: 'Dealership', sortable: true },
    { key: 'validFrom', label: 'Valid From', sortable: true },
    { key: 'validTo', label: 'Valid To', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (v) => <Badge status={v.toLowerCase() === 'active' ? 'active' : 'inactive'} /> },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Promotion Management</h1>
        <Button variant="primary">
          <FiPlus className="inline mr-2" />
          Add New Promotion
        </Button>
      </div>
      <Card>
        <Table columns={columns} data={promotions} />
      </Card>
    </div>
  );
};

export default PromotionPage;

