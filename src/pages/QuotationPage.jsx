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
import { FiPlus, FiEdit, FiTrash2, FiSend, FiDownload, FiCopy, FiEye } from 'react-icons/fi';
import { fadeInVariants, staggerContainer, staggerItem } from '../lib/animations';
import { cn } from '../lib/utils';

const QuotationPage = () => {
  const { currentUser } = useAuth();
  const [quotations, setQuotations] = useState([]);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [editingQuotation, setEditingQuotation] = useState(null);
  const [selectedQuotation, setSelectedQuotation] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const methods = useForm({
    defaultValues: {
      customer: '',
      vehicle: '',
      quantity: 1,
      unitPrice: 0,
      discount: 0,
      tax: 0,
      taxIncluded: false,
      notes: '',
      validityDays: 30,
      paymentTerms: 'COD',
      salesperson: currentUser?.name || '',
    },
  });

  // Mock data
  const mockCustomers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '123-456-7890' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '234-567-8901' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', phone: '345-678-9012' },
  ];

  const mockVehicles = [
    { id: 1, model: 'Tesla Model 3', variant: 'Standard', price: 35000 },
    { id: 2, model: 'Tesla Model Y', variant: 'Performance', price: 55000 },
    { id: 3, model: 'Tesla Model S', variant: 'Plaid', price: 95000 },
  ];

  // Mock quotations
  const mockQuotations = [
    {
      id: 'QT-001',
      customerId: 1,
      customerName: 'John Doe',
      vehicleId: 1,
      vehicleModel: 'Tesla Model 3',
      quantity: 1,
      unitPrice: 35000,
      discount: 5,
      tax: 10,
      taxIncluded: false,
      subtotal: 35000,
      discountAmount: 1750,
      taxAmount: 3325,
      total: 36575,
      status: 'Draft',
      createdDate: '2024-01-15',
      expireDate: '2024-02-14',
      salesperson: 'Staff 1',
      notes: 'Customer requested special color',
    },
    {
      id: 'QT-002',
      customerId: 2,
      customerName: 'Jane Smith',
      vehicleId: 2,
      vehicleModel: 'Tesla Model Y',
      quantity: 1,
      unitPrice: 55000,
      discount: 0,
      tax: 10,
      taxIncluded: false,
      subtotal: 55000,
      discountAmount: 0,
      taxAmount: 5500,
      total: 60500,
      status: 'Sent',
      createdDate: '2024-01-14',
      expireDate: '2024-02-13',
      salesperson: 'Staff 1',
      notes: '',
    },
    {
      id: 'QT-003',
      customerId: 3,
      customerName: 'Bob Johnson',
      vehicleId: 3,
      vehicleModel: 'Tesla Model S',
      quantity: 1,
      unitPrice: 95000,
      discount: 10,
      tax: 10,
      taxIncluded: false,
      subtotal: 95000,
      discountAmount: 9500,
      taxAmount: 8550,
      total: 94050,
      status: 'Accepted',
      createdDate: '2024-01-10',
      expireDate: '2024-02-09',
      salesperson: 'Staff 2',
      notes: 'Bulk order discount',
    },
  ];

  useEffect(() => {
    if (quotations.length === 0) {
      setQuotations(mockQuotations);
    }
  }, []);

  const filteredQuotations = useMemo(() => {
    return quotations.filter((q) => {
      const matchesStatus = statusFilter === 'all' || q.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesSearch = searchQuery === '' || 
        q.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.vehicleModel.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDateFrom = !dateFrom || q.createdDate >= dateFrom;
      const matchesDateTo = !dateTo || q.createdDate <= dateTo;
      return matchesStatus && matchesSearch && matchesDateFrom && matchesDateTo;
    });
  }, [quotations, statusFilter, searchQuery, dateFrom, dateTo]);

  const handleCreateNew = () => {
    setEditingQuotation(null);
    methods.reset({
      customer: '',
      vehicle: '',
      quantity: 1,
      unitPrice: 0,
      discount: 0,
      tax: 10,
      taxIncluded: false,
      notes: '',
      validityDays: 30,
      paymentTerms: 'COD',
      salesperson: currentUser?.name || '',
    });
    setIsFormModalOpen(true);
  };

  const handleEdit = (quotation) => {
    setEditingQuotation(quotation);
    const customer = mockCustomers.find(c => c.id === quotation.customerId);
    const vehicle = mockVehicles.find(v => v.id === quotation.vehicleId);
    methods.reset({
      customer: customer?.name || '',
      vehicle: vehicle?.model || '',
      quantity: quotation.quantity,
      unitPrice: quotation.unitPrice,
      discount: quotation.discount,
      tax: quotation.tax,
      taxIncluded: quotation.taxIncluded,
      notes: quotation.notes,
      validityDays: Math.ceil((new Date(quotation.expireDate) - new Date(quotation.createdDate)) / (1000 * 60 * 60 * 24)),
      paymentTerms: quotation.paymentTerms || 'COD',
      salesperson: quotation.salesperson,
    });
    setIsFormModalOpen(true);
  };

  const handleViewDetails = (quotation) => {
    setSelectedQuotation(quotation);
    setIsDetailModalOpen(true);
  };

  const handleFormSubmit = (data) => {
    const customer = mockCustomers.find(c => c.name === data.customer);
    const vehicle = mockVehicles.find(v => v.model === data.vehicle);
    
    if (!customer || !vehicle) {
      alert('Vui lòng chọn khách hàng và xe hợp lệ');
      return;
    }

    const subtotal = data.unitPrice * data.quantity;
    const discountAmount = (subtotal * data.discount) / 100;
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = data.taxIncluded 
      ? (afterDiscount * data.tax) / (100 + data.tax)
      : (afterDiscount * data.tax) / 100;
    const total = data.taxIncluded ? afterDiscount : afterDiscount + taxAmount;

    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + data.validityDays);

    const quotationData = {
      id: editingQuotation?.id || `QT-${String(quotations.length + 1).padStart(3, '0')}`,
      customerId: customer.id,
      customerName: customer.name,
      vehicleId: vehicle.id,
      vehicleModel: vehicle.model,
      quantity: data.quantity,
      unitPrice: data.unitPrice,
      discount: data.discount,
      tax: data.tax,
      taxIncluded: data.taxIncluded,
      subtotal,
      discountAmount,
      taxAmount,
      total,
      status: editingQuotation?.status || 'Draft',
      createdDate: editingQuotation?.createdDate || new Date().toISOString().split('T')[0],
      expireDate: expireDate.toISOString().split('T')[0],
      salesperson: data.salesperson,
      notes: data.notes,
      paymentTerms: data.paymentTerms,
    };

    if (editingQuotation) {
      setQuotations(prev => prev.map(q => q.id === editingQuotation.id ? quotationData : q));
    } else {
      setQuotations(prev => [...prev, quotationData]);
    }

    setIsFormModalOpen(false);
    setEditingQuotation(null);
    methods.reset();
  };

  const handleSend = (quotation) => {
    setQuotations(prev => prev.map(q => 
      q.id === quotation.id ? { ...q, status: 'Sent' } : q
    ));
    alert(`Báo giá ${quotation.id} đã được gửi đến ${quotation.customerName}`);
  };

  const handleDelete = (quotation) => {
    if (window.confirm(`Bạn có chắc muốn xóa báo giá ${quotation.id}?`)) {
      setQuotations(prev => prev.filter(q => q.id !== quotation.id));
    }
  };

  const handleCopy = (quotation) => {
    const newQuotation = {
      ...quotation,
      id: `QT-${String(quotations.length + 1).padStart(3, '0')}`,
      status: 'Draft',
      createdDate: new Date().toISOString().split('T')[0],
    };
    const expireDate = new Date();
    expireDate.setDate(expireDate.getDate() + 30);
    newQuotation.expireDate = expireDate.toISOString().split('T')[0];
    setQuotations(prev => [...prev, newQuotation]);
  };

  const watchValues = methods.watch(['quantity', 'unitPrice', 'discount', 'tax', 'taxIncluded']);
  const calculatedValues = useMemo(() => {
    const quantity = watchValues[0] || 0;
    const unitPrice = watchValues[1] || 0;
    const discount = watchValues[2] || 0;
    const tax = watchValues[3] || 10;
    const taxIncluded = watchValues[4] || false;

    const subtotal = unitPrice * quantity;
    const discountAmount = (subtotal * discount) / 100;
    const afterDiscount = subtotal - discountAmount;
    const taxAmount = taxIncluded 
      ? (afterDiscount * tax) / (100 + tax)
      : (afterDiscount * tax) / 100;
    const total = taxIncluded ? afterDiscount : afterDiscount + taxAmount;

    return { subtotal, discountAmount, afterDiscount, taxAmount, total };
  }, [watchValues]);

  const columns = [
    { key: 'id', label: 'ID', sortable: true },
    { key: 'customerName', label: 'Khách hàng', sortable: true },
    { key: 'vehicleModel', label: 'Xe', sortable: true },
    { 
      key: 'total', 
      label: 'Tổng tiền', 
      sortable: true,
      render: (value) => <span className="font-bold text-blue-600">${value?.toLocaleString()}</span>
    },
    {
      key: 'status',
      label: 'Trạng thái',
      sortable: true,
      render: (value) => {
        const statusColors = {
          Draft: 'gray',
          Sent: 'blue',
          Accepted: 'green',
          Expired: 'red',
        };
        return <StatusBadge status={statusColors[value] || 'gray'}>{value}</StatusBadge>;
      },
    },
    { key: 'createdDate', label: 'Ngày tạo', sortable: true },
    { key: 'expireDate', label: 'Hết hạn', sortable: true },
    {
      key: 'actions',
      label: 'Thao tác',
      render: (_, row) => (
        <div className="flex gap-2">
          <button
            onClick={() => handleViewDetails(row)}
            className="p-1 text-blue-600 hover:bg-blue-50 rounded"
            title="Xem chi tiết"
          >
            <FiEye size={18} />
          </button>
          {row.status === 'Draft' && (
            <button
              onClick={() => handleEdit(row)}
              className="p-1 text-green-600 hover:bg-green-50 rounded"
              title="Chỉnh sửa"
            >
              <FiEdit size={18} />
            </button>
          )}
          <button
            onClick={() => handleSend(row)}
            className="p-1 text-purple-600 hover:bg-purple-50 rounded"
            title="Gửi email"
          >
            <FiSend size={18} />
          </button>
          <button
            onClick={() => handleCopy(row)}
            className="p-1 text-orange-600 hover:bg-orange-50 rounded"
            title="Sao chép"
          >
            <FiCopy size={18} />
          </button>
          <button
            onClick={() => handleDelete(row)}
            className="p-1 text-red-600 hover:bg-red-50 rounded"
            title="Xóa"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Báo Giá</h1>
          <p className="text-gray-600 mt-1">Quản lý báo giá cho khách hàng</p>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button variant="primary" onClick={handleCreateNew} icon={<FiPlus size={20} />} iconPosition="left">
            Tạo Báo Giá Mới
          </Button>
        </motion.div>
      </motion.div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Tìm kiếm</label>
            <Input
              type="text"
              placeholder="Tên khách hàng, ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              icon={<FiSearch size={18} />}
              iconPosition="left"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Trạng thái</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
          >
            <option value="all">Tất cả</option>
            <option value="draft">Draft</option>
            <option value="sent">Đã gửi</option>
            <option value="accepted">Đã chấp nhận</option>
            <option value="expired">Hết hạn</option>
          </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Từ ngày</label>
            <Input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Đến ngày</label>
            <Input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
            />
          </div>
        </div>
      </Card>

      {/* Quotations Table */}
      <Card>
        <DataTable
          columns={columns}
          data={filteredQuotations}
          onRowClick={handleViewDetails}
          exportable
        />
      </Card>

      {/* Create/Edit Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingQuotation(null);
          methods.reset();
        }}
        title={editingQuotation ? 'Chỉnh sửa Báo Giá' : 'Tạo Báo Giá Mới'}
        size="lg"
      >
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
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Xe *</label>
                <select
                  {...methods.register('vehicle', { required: true })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                  onChange={(e) => {
                    methods.setValue('vehicle', e.target.value);
                    const vehicle = mockVehicles.find(v => v.model === e.target.value);
                    if (vehicle) {
                      methods.setValue('unitPrice', vehicle.price);
                    }
                  }}
                >
                  <option value="">Chọn xe...</option>
                  {mockVehicles.map(v => (
                    <option key={v.id} value={v.model}>
                      {v.model} - ${v.price.toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Số lượng</label>
                <Input
                  type="number"
                  min="1"
                  {...methods.register('quantity', { required: true, min: 1, valueAsNumber: true })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Đơn giá ($)</label>
                <Input
                  type="number"
                  min="0"
                  {...methods.register('unitPrice', { required: true, min: 0, valueAsNumber: true })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Giảm giá (%)</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  {...methods.register('discount', { min: 0, max: 100, valueAsNumber: true })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Thuế (%)</label>
                <Input
                  type="number"
                  min="0"
                  {...methods.register('tax', { min: 0, valueAsNumber: true })}
                />
              </div>
              <div className="flex items-end">
                <label className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    {...methods.register('taxIncluded')}
                    className="rounded"
                  />
                  <span className="text-sm text-gray-700">Thuế đã bao gồm trong giá</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Thời hạn (ngày)</label>
                <Input
                  type="number"
                  min="1"
                  {...methods.register('validityDays', { required: true, min: 1, valueAsNumber: true })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Điều khoản thanh toán</label>
                <select
                  {...methods.register('paymentTerms')}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
                >
                  <option value="COD">COD</option>
                  <option value="30 days">30 ngày</option>
                  <option value="60 days">60 ngày</option>
                  <option value="90 days">90 ngày</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Ghi chú</label>
              <Textarea
                {...methods.register('notes')}
                rows={3}
                placeholder="Ghi chú thêm..."
              />
            </div>

            {/* Calculation Summary */}
            <div className="bg-blue-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-700">Tạm tính:</span>
                <span className="font-semibold">${calculatedValues.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Giảm giá:</span>
                <span className="font-semibold text-red-600">-${calculatedValues.discountAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Thuế:</span>
                <span className="font-semibold">${calculatedValues.taxAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t border-blue-200 pt-2">
                <span className="font-bold text-gray-900">Tổng cộng:</span>
                <span className="font-bold text-blue-600 text-lg">${calculatedValues.total.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsFormModalOpen(false);
                  setEditingQuotation(null);
                  methods.reset();
                }}
              >
                Hủy
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  handleFormSubmit(methods.getValues());
                  if (methods.formState.isValid) {
                    methods.setValue('status', 'Draft');
                  }
                }}
              >
                Lưu nháp
              </Button>
              <Button type="submit" variant="primary">
                {editingQuotation ? 'Cập nhật' : 'Tạo báo giá'}
              </Button>
            </div>
          </form>
        </FormProvider>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Chi tiết Báo Giá - ${selectedQuotation?.id}`}
        size="lg"
      >
        {selectedQuotation && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Khách hàng</p>
                <p className="font-semibold">{selectedQuotation.customerName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Xe</p>
                <p className="font-semibold">{selectedQuotation.vehicleModel}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Số lượng</p>
                <p className="font-semibold">{selectedQuotation.quantity}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Đơn giá</p>
                <p className="font-semibold">${selectedQuotation.unitPrice.toLocaleString()}</p>
              </div>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span>Tạm tính:</span>
                <span>${selectedQuotation.subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Giảm giá ({selectedQuotation.discount}%):</span>
                <span>-${selectedQuotation.discountAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span>Thuế ({selectedQuotation.tax}%):</span>
                <span>${selectedQuotation.taxAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between border-t pt-2 font-bold text-lg">
                <span>Tổng cộng:</span>
                <span className="text-blue-600">${selectedQuotation.total.toLocaleString()}</span>
              </div>
            </div>
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button variant="outline" icon={<FiDownload />} iconPosition="left">
                Tải PDF
              </Button>
              <Button variant="primary" icon={<FiSend />} iconPosition="left" onClick={() => handleSend(selectedQuotation)}>
                Gửi Email
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default QuotationPage;

