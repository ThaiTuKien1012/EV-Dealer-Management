import Card from '../components/Card';
import Button from '../components/Button';

const SettingsPage = () => {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">Settings</h1>
      <Card title="System Settings">
        <p className="text-gray-600">Settings page content goes here.</p>
      </Card>
    </div>
  );
};

export default SettingsPage;

