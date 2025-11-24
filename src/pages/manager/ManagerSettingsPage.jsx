import Card from '../../components/Card';
import Button from '../../components/Button';

const ManagerSettingsPage = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Manager Settings</h1>
      <Card title="Dealership Information (Read-only)">
        <p className="text-gray-600">Name: Dealership A</p>
        <p className="text-gray-600">Location: Ho Chi Minh City</p>
        <p className="text-gray-600">Phone: 0901234567</p>
        <p className="text-gray-600">Email: dealershipa@example.com</p>
      </Card>
      <Card title="Personal Profile">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input type="text" className="w-full px-3 py-2 border rounded-lg" defaultValue="Manager Name" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input type="email" className="w-full px-3 py-2 border rounded-lg" defaultValue="manager@example.com" />
          </div>
          <Button variant="primary">Save Changes</Button>
        </div>
      </Card>
    </div>
  );
};

export default ManagerSettingsPage;

