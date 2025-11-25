import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import { fetchDealerships, createDealership } from '../../services/dealershipsService';
import { useToast } from '../../components/notifications/ToastProvider';
import { FiPlus } from 'react-icons/fi';

const DealershipPage = () => {
  const { success, error } = useToast();
  const [dealerships, setDealerships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  useEffect(() => {
    loadDealerships();
  }, []);

  const loadDealerships = async () => {
    try {
      setIsLoading(true);
      const data = await fetchDealerships();
      // Map to match table structure
      const mappedData = data.map(d => ({
        id: d.id,
        name: d.name,
        location: d.address || 'N/A',
        manager: d.managerId ? `Manager ${d.managerId}` : 'N/A',
        status: d.status === 'active' ? 'Active' : 'Inactive',
        contractDate: d.contractDate || 'N/A',
        performance: '95%', // Mock performance
      }));
      setDealerships(mappedData);
    } catch (error) {
      error('Failed to load dealerships');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      await createDealership({
        name: data.name,
        address: data.address,
        phone: data.phone,
        email: data.email,
        managerId: data.managerId ? parseInt(data.managerId) : null,
        status: 'active',
        contractDate: data.contractDate || new Date().toISOString().split('T')[0],
      });
      success('Dealership created successfully');
      setIsModalOpen(false);
      reset();
      loadDealerships();
    } catch (err) {
      error('Failed to create dealership');
    }
  };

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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Dealership Management</h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <FiPlus className="inline mr-2" />
          Add New Dealership
        </Button>
      </div>
      <Card>
        {isLoading ? (
          <div className="p-8 text-center">Loading...</div>
        ) : (
          <Table columns={columns} data={dealerships} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          reset();
        }}
        title="Add New Dealership"
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Name *
            </label>
            <Input
              {...register('name', { required: 'Name is required' })}
              error={errors.name?.message}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Address *
            </label>
            <Input
              {...register('address', { required: 'Address is required' })}
              error={errors.address?.message}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Phone *
              </label>
              <Input
                type="tel"
                {...register('phone', { required: 'Phone is required' })}
                error={errors.phone?.message}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Email *
              </label>
              <Input
                type="email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Invalid email address'
                  }
                })}
                error={errors.email?.message}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Manager ID (Optional)
            </label>
            <Input
              type="number"
              {...register('managerId')}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Contract Date
            </label>
            <Input
              type="date"
              {...register('contractDate')}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                reset();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create Dealership
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default DealershipPage;

