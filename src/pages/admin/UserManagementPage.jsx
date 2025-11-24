import { useState } from 'react';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { FiPlus } from 'react-icons/fi';

const UserManagementPage = () => {
  const [users] = useState([
    { id: 1, name: 'Admin User', email: 'admin@example.com', role: 'Admin', dealership: 'N/A', status: 'Active', createdDate: '2023-01-01' },
    { id: 2, name: 'Manager 1', email: 'manager1@example.com', role: 'Manager', dealership: 'Dealership A', status: 'Active', createdDate: '2023-02-01' },
    { id: 3, name: 'Staff 1', email: 'staff1@example.com', role: 'Staff', dealership: 'Dealership A', status: 'Active', createdDate: '2023-03-01' },
  ]);

  const getRoleBadge = (role) => {
    const colors = { Admin: 'blue', Manager: 'orange', Staff: 'green' };
    return <Badge status="active" className={`bg-${colors[role]}-100 text-${colors[role]}-800`}>{role}</Badge>;
  };

  const columns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'role', label: 'Role', sortable: true, render: (v) => getRoleBadge(v) },
    { key: 'dealership', label: 'Dealership', sortable: true },
    { key: 'status', label: 'Status', sortable: true, render: (v) => <Badge status={v.toLowerCase() === 'active' ? 'active' : 'inactive'} /> },
    { key: 'createdDate', label: 'Created Date', sortable: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">User & Permission Management</h1>
        <Button variant="primary">
          <FiPlus className="inline mr-2" />
          Add New User
        </Button>
      </div>
      <Card>
        <Table columns={columns} data={users} />
      </Card>
    </div>
  );
};

export default UserManagementPage;

