import { useState } from 'react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import { FiPlus } from 'react-icons/fi';

const DealershipPage = () => {
  const [dealerships] = useState([
    { id: 1, name: 'Dealership A', location: 'Ho Chi Minh City', manager: 'John Manager', status: 'Active', contractDate: '2023-01-15', performance: '95%' },
    { id: 2, name: 'Dealership B', location: 'Hanoi', manager: 'Jane Manager', status: 'Active', contractDate: '2023-02-20', performance: '88%' },
    { id: 3, name: 'Dealership C', location: 'Da Nang', manager: 'Bob Manager', status: 'Active', contractDate: '2023-03-10', performance: '92%' },
  ]);

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'location', label: 'Location', sortable: true },
    { key: 'manager', label: 'Manager', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (v) => <Badge status={v.toLowerCase() === 'active' ? 'active' : 'inactive'} /> },
    { key: 'contractDate', label: 'Contract Date', sortable: true },
    { key: 'performance', label: 'Performance', sortable: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Dealership Management</h1>
        <Button variant="primary">
          <FiPlus className="inline mr-2" />
          Add New Dealership
        </Button>
      </div>
      <Card>
        <Table columns={columns} data={dealerships} />
      </Card>
    </div>
  );
};

export default DealershipPage;

