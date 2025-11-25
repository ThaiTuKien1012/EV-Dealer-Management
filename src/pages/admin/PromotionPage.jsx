import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Card from '../../components/Card';
import Table from '../../components/Table';
import Button from '../../components/ui/Button';
import Badge from '../../components/Badge';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Textarea from '../../components/ui/Textarea';
import { fetchPromotions, createPromotion } from '../../services/promotionsService';
import { fetchDealerships } from '../../services/dealershipsService';
import { useToast } from '../../components/notifications/ToastProvider';
import { FiPlus } from 'react-icons/fi';

const PromotionPage = () => {
  const { success, error } = useToast();
  const [promotions, setPromotions] = useState([]);
  const [dealerships, setDealerships] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();

  useEffect(() => {
    loadPromotions();
    loadDealerships();
  }, []);

  const loadPromotions = async () => {
    try {
      setIsLoading(true);
      const data = await fetchPromotions();
      setPromotions(data);
    } catch (err) {
      error('Failed to load promotions');
    } finally {
      setIsLoading(false);
    }
  };

  const loadDealerships = async () => {
    try {
      const data = await fetchDealerships();
      setDealerships(data);
    } catch (err) {
      console.error('Failed to load dealerships:', err);
    }
  };

  const onSubmit = async (data) => {
    try {
      await createPromotion({
        name: data.name,
        discount: parseInt(data.discount),
        vehicle: data.vehicle,
        dealership: data.dealership,
        validFrom: data.validFrom,
        validTo: data.validTo,
        description: data.description || '',
        status: 'Active',
      });
      success('Promotion created successfully');
      setIsModalOpen(false);
      reset();
      loadPromotions();
    } catch (err) {
      error('Failed to create promotion');
    }
  };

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
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Promotion Management</h1>
        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          <FiPlus className="inline mr-2" />
          Add New Promotion
        </Button>
      </div>
      <Card>
        {isLoading ? (
          <div className="p-8 text-center">Loading...</div>
        ) : (
          <Table columns={columns} data={promotions} />
        )}
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          reset();
        }}
        title="Add New Promotion"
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Discount (%) *
              </label>
              <Input
                type="number"
                min="0"
                max="100"
                {...register('discount', { 
                  required: 'Discount is required',
                  min: { value: 0, message: 'Discount must be at least 0' },
                  max: { value: 100, message: 'Discount cannot exceed 100' }
                })}
                error={errors.discount?.message}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Vehicle *
              </label>
              <Input
                {...register('vehicle', { required: 'Vehicle is required' })}
                placeholder="e.g., All Models, Tesla Model 3"
                error={errors.vehicle?.message}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Dealership *
            </label>
            <Select
              {...register('dealership', { required: 'Dealership is required' })}
              error={errors.dealership?.message}
            >
              <option value="">Select dealership</option>
              <option value="All">All Dealerships</option>
              {dealerships.map(d => (
                <option key={d.id} value={d.name}>{d.name}</option>
              ))}
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Valid From *
              </label>
              <Input
                type="date"
                {...register('validFrom', { required: 'Valid from date is required' })}
                error={errors.validFrom?.message}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Valid To *
              </label>
              <Input
                type="date"
                {...register('validTo', { 
                  required: 'Valid to date is required',
                  validate: (value) => {
                    const fromDate = watch('validFrom');
                    if (fromDate && value < fromDate) {
                      return 'Valid to date must be after valid from date';
                    }
                    return true;
                  }
                })}
                error={errors.validTo?.message}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Description
            </label>
            <Textarea
              {...register('description')}
              rows={3}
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
              Create Promotion
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PromotionPage;

