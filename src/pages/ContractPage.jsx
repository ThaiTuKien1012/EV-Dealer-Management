import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useForm, FormProvider } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import Card from '../components/Card';
import Button from '../components/ui/Button';
import Modal from '../components/Modal';
import DataTable from '../components/ui/DataTable';
import Input from '../components/ui/Input';
import Textarea from '../components/Textarea';
import SearchInput from '../components/SearchInput';
import StatusBadge from '../components/ui/badge/StatusBadge';
import { FiPlus, FiEdit, FiTrash2, FiDownload, FiSend, FiFileText, FiCheck } from 'react-icons/fi';
import { fadeInVariants } from '../lib/animations';

const ContractPage = () => {
  const { currentUser } = useAuth();
  const [contracts, setContracts] = useState([]);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [editingContract, setEditingContract] = useState(null);
  const [selectedContract, setSelectedContract] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const methods = useForm({
    defaultValues: {
      customer: '',
      vehicle: '',
      vin: '',
      color: '',
      unitPrice: 0,
      quantity: 1,
      discount: 0,
      tax: 10,
      totalAmount: 0,
      paymentMethod: 'Cash',
      paymentSchedule: 'Full',
      deliveryAddress: '',
      deliveryDate: '',
      warrantyPeriod: '4 years / 80,000 km',
      terms: '',
    },
  });

  const mockCustomers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890', address: '123 Main St' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '234-567-8901', address: '456 Oak Ave' },
  ];

  const mockVehicles = [
    { id: 1, model: 'Tesla Model 3', variant: 'Standard', price: 35000 },
    { id: 2, model: 'Tesla Model Y', variant: 'Performance', price: 55000 },
  ];

  const mockContracts = [
    {
      id: 'CT-001',
      customerId: 1,
      customerName: 'John Doe',
      vehicleId: 1,
      vehicleModel: 'Tesla Model 3',
      vin: '5YJ3E1EA1KF123456',
      amount: 35000,
      status: 'Draft',
      createdDate: '2024-01-15',
      signedDate: null,
      paymentMethod: 'Cash',
    },
    {
      id: 'CT-002',
      customerId: 2,
      customerName: 'Jane Smith',
      vehicleId: 2,
      vehicleModel: 'Tesla Model Y',
      vin: '5YJ3E1EA2KF789012',
      amount: 55000,
      status: 'Signed',
      createdDate: '2024-01-10',
      signedDate: '2024-01-12',
      paymentMethod: 'Installment',
    },
  ];

  useEffect(() => {
    if (contracts.length === 0) {
      setContracts(mockContracts);
    }
  }, []);

  const filteredContracts = useMemo(() => {
    return contracts.filter((c) => {
      const matchesStatus = statusFilter === 'all' || c.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesSearch = searchQuery === '' || 
        c.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [contracts, statusFilter, searchQuery]);

  const handleCreateNew = () => {
    setEditingContract(null);
    methods.reset();
    setIsFormModalOpen(true);
  };

  const handleFormSubmit = (data) => {
    const customer = mockCustomers.find(c => c.name === data.customer);
    const vehicle = mockVehicles.find(v => v.model === data.vehicle);
    
    if (!customer || !vehicle) {
      alert('Vui lòng chọn khách hàng và xe hợp lệ');
      return;
    }

    const contractData = {
      id: editingContract?.id || `CT-${String(contracts.length + 1).padStart(3, '0')}`,
      customerId: customer.id,
      customerName: customer.name,
      vehicleId: vehicle.id,
      vehicleModel: vehicle.model,
      vin: data.vin,
      amount: data.totalAmount || vehicle.price,
      status: editingContract?.status || 'Draft',
      createdDate: editingContract?.createdDate || new Date().toISOString().split('T')[0],
      signedDate: editingContract?.signedDate || null,
      paymentMethod: data.paymentMethod,
      ...data,
    };

    if (editingContract) {
      setContracts(prev => prev.map(c => c.id === editingContract.id ? contractData : c));
    } else {
      setContracts(prev => [...prev, contractData]);
    }

    setIsFormModalOpen(false);
    setEditingContract(null);
    methods.reset();
  };

  const columns = [
    { key: 'id', label: 'Số hợp đồng', sortable: true },
    { key: 'customerName', label: 'Khách hàng', sortable: true },
    { key: 'vehicleModel', label: 'Xe', sortable: true },
    { key: 'amount', label: 'Giá trị', sortable: true, render: (v) => `$${v?.toLocaleString()}` },
    {
      key: 'status',
      label: 'Trạng thái',
      sortable: true,
      render: (value) => {
        const statusMap = { Draft: 'pending', Signed: 'confirmed', Completed: 'delivered', Cancelled: 'cancelled' };
        return <StatusBadge status={statusMap[value] || 'pending'}>{value}</StatusBadge>;
      },
    },
    { key: 'createdDate', label: 'Ngày tạo', sortable: true },
    { key: 'signedDate', label: 'Ngày ký', sortable: true, render: (v) => v || '-' },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (_, row) => (
        <div className="flex gap-2">
          <button onClick={() => { setSelectedContract(row); setIsDetailModalOpen(true); }} className="p-1 text-blue-600 hover:bg-blue-50 rounded">
            <FiFileText size={18} />
          </button>
          {row.status === 'Draft' && (
            <button onClick={() => { setEditingContract(row); setIsFormModalOpen(true); }} className="p-1 text-green-600 hover:bg-green-50 rounded">
              <FiEdit size={18} />
            </button>
          )}
          <button onClick={() => { setContracts(prev => prev.map(c => c.id === row.id ? { ...c, status: 'Signed', signedDate: new Date().toISOString().split('T')[0] } : c)); }} className="p-1 text-purple-600 hover:bg-purple-50 rounded">
            <FiCheck size={18} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Hợp Đồng</h1>
          <p className="text-gray-600 mt-1">Quản lý hợp đồng bán hàng</p>
        </div>
        <Button variant="primary" onClick={handleCreateNew} icon={<FiPlus size={20} />} iconPosition="left">
          Tạo Hợp Đồng Mới
        </Button>
      </motion.div>

      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <Input
            type="text"
            placeholder="Tìm kiếm..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          >
            <option value="all">Tất cả</option>
            <option value="draft">Draft</option>
            <option value="signed">Đã ký</option>
            <option value="completed">Hoàn thành</option>
            <option value="cancelled">Hủy</option>
          </select>
        </div>
        <DataTable columns={columns} data={filteredContracts} />
      </Card>

      <Modal isOpen={isFormModalOpen} onClose={() => { setIsFormModalOpen(false); setEditingContract(null); }} title={editingContract ? 'Chỉnh sửa Hợp Đồng' : 'Tạo Hợp Đồng Mới'} size="lg">
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(handleFormSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Khách hàng *</label>
                <SearchInput
                  placeholder="Tìm khách hàng..."
                  results={mockCustomers.map(c => ({ id: c.id, name: c.name }))}
                  onSelect={(item) => {
                    const customer = mockCustomers.find(c => c.id === item.id);
                    methods.setValue('customer', customer.name);
                    methods.setValue('deliveryAddress', customer.address);
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Xe *</label>
                <Select
                  {...methods.register('vehicle', { required: true })}
                  options={[
                    { value: '', label: 'Chọn xe...' },
                    ...mockVehicles.map(v => ({ value: v.model, label: `${v.model} - $${v.price.toLocaleString()}` }))
                  ]}
                  onChange={(e) => {
                    methods.setValue('vehicle', e.target.value);
                    const vehicle = mockVehicles.find(v => v.model === e.target.value);
                    if (vehicle) {
                      methods.setValue('unitPrice', vehicle.price);
                      methods.setValue('totalAmount', vehicle.price);
                    }
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input {...methods.register('vin')} label="VIN/Chassis Number" />
              <Input {...methods.register('color')} label="Màu sắc" />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <Input {...methods.register('unitPrice', { valueAsNumber: true })} label="Đơn giá ($)" type="number" />
              <Input {...methods.register('quantity', { valueAsNumber: true })} label="Số lượng" type="number" />
              <Input {...methods.register('discount', { valueAsNumber: true })} label="Giảm giá (%)" type="number" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input {...methods.register('deliveryAddress')} label="Địa chỉ giao hàng" />
              <Input {...methods.register('deliveryDate')} label="Ngày giao hàng" type="date" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phương thức thanh toán</label>
                <select
                  {...methods.register('paymentMethod')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
                  <option value="Cash">Tiền mặt</option>
                  <option value="Installment">Trả góp</option>
                  <option value="Bank Transfer">Chuyển khoản</option>
                </select>
              </div>
              <Input {...methods.register('warrantyPeriod')} label="Bảo hành" />
            </div>

            <Textarea {...methods.register('terms')} label="Điều khoản và điều kiện" rows={4} />

            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button type="button" variant="outline" onClick={() => { setIsFormModalOpen(false); setEditingContract(null); }}>
                Hủy
              </Button>
              <Button type="submit" variant="primary">
                {editingContract ? 'Cập nhật' : 'Tạo hợp đồng'}
              </Button>
            </div>
          </form>
        </FormProvider>
      </Modal>

      <Modal isOpen={isDetailModalOpen} onClose={() => setIsDetailModalOpen(false)} title={`Chi tiết Hợp Đồng - ${selectedContract?.id}`} size="lg">
        {selectedContract && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-600">Khách hàng</p><p className="font-semibold">{selectedContract.customerName}</p></div>
              <div><p className="text-sm text-gray-600">Xe</p><p className="font-semibold">{selectedContract.vehicleModel}</p></div>
              <div><p className="text-sm text-gray-600">Giá trị</p><p className="font-semibold">${selectedContract.amount?.toLocaleString()}</p></div>
              <div><p className="text-sm text-gray-600">Trạng thái</p><StatusBadge status={selectedContract.status.toLowerCase()}>{selectedContract.status}</StatusBadge></div>
            </div>
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button variant="outline" icon={<FiDownload />} iconPosition="left">Tải PDF</Button>
              <Button variant="primary" icon={<FiSend />} iconPosition="left">Gửi để ký</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ContractPage;

