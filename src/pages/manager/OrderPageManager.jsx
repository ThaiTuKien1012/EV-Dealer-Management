import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useForm, FormProvider } from 'react-hook-form';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Table from '../../components/Table';
import TextInput from '../../components/TextInput';
import Select from '../../components/Select';
import SearchInput from '../../components/SearchInput';
import { 
  canTransitionStatus, 
  processInventoryDeduction,
  restoreInventory 
} from '../../utils/orderWorkflow';
import { checkApprovalLimits, APPROVAL_RULES } from '../../utils/businessRules';
import { FiPlus, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const OrderPage = () => {
  const { currentUser } = useAuth();
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [orders, setOrders] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [inventory, setInventory] = useState([
    { vehicleId: 1, available: 10 },
    { vehicleId: 2, available: 8 },
    { vehicleId: 3, available: 5 },
  ]);
  const [approvals, setApprovals] = useState([]); // Track daily approvals
  const [statusError, setStatusError] = useState(null);
  const [approvalLimitError, setApprovalLimitError] = useState(null);

  const methods = useForm();

  // Mock data
  const mockCustomers = [
    { id: 1, name: 'John Doe', phone: '123-456-7890', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', phone: '234-567-8901', email: 'jane@example.com' },
    { id: 3, name: 'Bob Johnson', phone: '345-678-9012', email: 'bob@example.com' },
    { id: 4, name: 'Alice Brown', phone: '456-789-0123', email: 'alice@example.com' },
  ];

  const mockVehicles = [
    { id: 1, model: 'Tesla Model 3', variant: 'Standard', price: 35000, stock: 10 },
    { id: 2, model: 'Tesla Model Y', variant: 'Performance', price: 55000, stock: 8 },
    { id: 3, model: 'Tesla Model S', variant: 'Plaid', price: 95000, stock: 5 },
  ];

  const mockOrders = [
    { id: 'ORD-001', customerId: 1, customer: 'John Doe', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 1, unitPrice: 35000, discount: 0, total: 35000, status: 'Pending', date: '2024-01-15', deliveryDate: '2024-02-15', paymentMethod: 'Cash', phone: '123-456-7890', email: 'john@example.com' },
    { id: 'ORD-002', customerId: 2, customer: 'Jane Smith', vehicleId: 2, vehicle: 'Tesla Model Y', qty: 1, unitPrice: 55000, discount: 5, total: 52250, status: 'Confirmed', date: '2024-01-14', deliveryDate: '2024-02-14', paymentMethod: 'Installment', phone: '234-567-8901', email: 'jane@example.com' },
    { id: 'ORD-003', customerId: 3, customer: 'Bob Johnson', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 2, unitPrice: 35000, discount: 0, total: 70000, status: 'Delivered', date: '2024-01-13', deliveryDate: '2024-02-13', paymentMethod: 'Cash', phone: '345-678-9012', email: 'bob@example.com' },
    { id: 'ORD-004', customerId: 4, customer: 'Alice Brown', vehicleId: 3, vehicle: 'Tesla Model S', qty: 1, unitPrice: 95000, discount: 10, total: 85500, status: 'Pending', date: '2024-01-12', deliveryDate: '2024-02-12', paymentMethod: 'Installment', phone: '456-789-0123', email: 'alice@example.com' },
    { id: 'ORD-005', customerId: 1, customer: 'John Doe', vehicleId: 2, vehicle: 'Tesla Model Y', qty: 1, unitPrice: 55000, discount: 0, total: 55000, status: 'Cancelled', date: '2024-01-11', deliveryDate: '2024-02-11', paymentMethod: 'Cash', phone: '123-456-7890', email: 'john@example.com' },
    { id: 'ORD-006', customerId: 2, customer: 'Jane Smith', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 3, unitPrice: 35000, discount: 0, total: 105000, status: 'Confirmed', date: '2024-01-10', deliveryDate: '2024-02-10', paymentMethod: 'Installment', phone: '234-567-8901', email: 'jane@example.com' },
    { id: 'ORD-007', customerId: 3, customer: 'Bob Johnson', vehicleId: 2, vehicle: 'Tesla Model Y', qty: 1, unitPrice: 55000, discount: 0, total: 55000, status: 'Delivered', date: '2024-01-09', deliveryDate: '2024-02-09', paymentMethod: 'Cash', phone: '345-678-9012', email: 'bob@example.com' },
    { id: 'ORD-008', customerId: 4, customer: 'Alice Brown', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 1, unitPrice: 35000, discount: 0, total: 35000, status: 'Pending', date: '2024-01-08', deliveryDate: '2024-02-08', paymentMethod: 'Cash', phone: '456-789-0123', email: 'alice@example.com' },
    { id: 'ORD-009', customerId: 1, customer: 'John Doe', vehicleId: 3, vehicle: 'Tesla Model S', qty: 1, unitPrice: 95000, discount: 5, total: 90250, status: 'Confirmed', date: '2024-01-07', deliveryDate: '2024-02-07', paymentMethod: 'Installment', phone: '123-456-7890', email: 'john@example.com' },
    { id: 'ORD-010', customerId: 2, customer: 'Jane Smith', vehicleId: 2, vehicle: 'Tesla Model Y', qty: 2, unitPrice: 55000, discount: 0, total: 110000, status: 'Delivered', date: '2024-01-06', deliveryDate: '2024-02-06', paymentMethod: 'Cash', phone: '234-567-8901', email: 'jane@example.com' },
  ];

  useEffect(() => {
    setOrders(mockOrders);
  }, []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      const matchesDateFrom = !dateFrom || order.date >= dateFrom;
      const matchesDateTo = !dateTo || order.date <= dateTo;
      return matchesStatus && matchesDateFrom && matchesDateTo;
    });
  }, [orders, statusFilter, dateFrom, dateTo]);

  const handleRowClick = (order) => {
    setSelectedOrder(order);
    setIsDetailModalOpen(true);
  };

  const handleCreateOrder = () => {
    setEditingOrder(null);
    setSelectedCustomer(null);
    setSelectedVehicle(null);
    methods.reset();
    setIsFormModalOpen(true);
  };

  const handleEditOrder = (order) => {
    setEditingOrder(order);
    const customer = mockCustomers.find((c) => c.id === order.customerId);
    const vehicle = mockVehicles.find((v) => v.id === order.vehicleId);
    setSelectedCustomer(customer);
    setSelectedVehicle(vehicle);
    methods.reset({
      customer: customer?.name,
      vehicle: vehicle?.model,
      qty: order.qty,
      paymentMethod: order.paymentMethod,
      discount: order.discount,
    });
    setIsFormModalOpen(true);
  };

  const handleStatusUpdate = (newStatus) => {
    setStatusError(null);
    setApprovalLimitError(null);
    
    // Check if status transition is allowed
    const transitionCheck = canTransitionStatus(
      selectedOrder.status, 
      newStatus, 
      currentUser?.role
    );
    
    if (!transitionCheck.allowed) {
      setStatusError(transitionCheck.reason);
      return;
    }
    
    // Check approval limits when confirming
    if (newStatus === 'confirmed' && selectedOrder.status === 'pending') {
      const approvalCheck = checkApprovalLimits(currentUser?.id, approvals);
      if (!approvalCheck.allowed) {
        setApprovalLimitError(approvalCheck.reason);
        return;
      }
      
      // Check auto-approve conditions
      const shouldAutoApprove = !APPROVAL_RULES.AUTO_APPROVE.ENABLED 
        ? false
        : selectedOrder.total <= APPROVAL_RULES.AUTO_APPROVE.CONDITIONS.MAX_AMOUNT;
      
      if (shouldAutoApprove) {
        // Auto-approve logic
        console.log('Auto-approved order:', selectedOrder.id);
      }
      
      // Track approval
      setApprovals((prev) => [
        ...prev,
        {
          approverId: currentUser?.id,
          orderId: selectedOrder.id,
          date: new Date().toISOString().split('T')[0],
        },
      ]);
      
      // Process inventory deduction
      const inventoryResult = processInventoryDeduction(selectedOrder, inventory);
      if (!inventoryResult.success) {
        setStatusError(inventoryResult.error);
        return;
      }
      setInventory((prev) =>
        prev.map((inv) =>
          inv.vehicleId === selectedOrder.vehicleId
            ? { ...inv, available: inventoryResult.newStock }
            : inv
        )
      );
    }
    
    // Restore inventory when cancelled
    if (newStatus === 'cancelled' && selectedOrder.status === 'confirmed') {
      const restoreResult = restoreInventory(selectedOrder, inventory);
      if (restoreResult.success) {
        setInventory((prev) =>
          prev.map((inv) =>
            inv.vehicleId === selectedOrder.vehicleId
              ? { ...inv, available: restoreResult.newStock }
              : inv
          )
        );
      }
    }
    
    setOrders((prev) =>
      prev.map((o) => (o.id === selectedOrder.id ? { ...o, status: newStatus } : o))
    );
    setSelectedOrder({ ...selectedOrder, status: newStatus });
  };

  const handleFormSubmit = (data) => {
    const vehicle = mockVehicles.find((v) => v.model === data.vehicle);
    const customer = mockCustomers.find((c) => c.name === data.customer);
    const subtotal = vehicle.price * data.qty;
    const discountAmount = (subtotal * data.discount) / 100;
    const total = subtotal - discountAmount;

    const orderData = {
      id: editingOrder ? editingOrder.id : `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      customerId: customer.id,
      customer: customer.name,
      vehicleId: vehicle.id,
      vehicle: vehicle.model,
      qty: data.qty,
      unitPrice: vehicle.price,
      discount: data.discount || 0,
      total,
      status: editingOrder ? editingOrder.status : 'Pending',
      date: editingOrder ? editingOrder.date : new Date().toISOString().split('T')[0],
      deliveryDate: editingOrder ? editingOrder.deliveryDate : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      paymentMethod: data.paymentMethod,
      phone: customer.phone,
      email: customer.email,
    };

    if (editingOrder) {
      setOrders((prev) => prev.map((o) => (o.id === editingOrder.id ? orderData : o)));
    } else {
      setOrders((prev) => [...prev, orderData]);
    }

    setIsFormModalOpen(false);
    setEditingOrder(null);
    methods.reset();
  };

  const orderColumns = [
    { key: 'id', label: 'Order ID', sortable: true },
    { key: 'customer', label: 'Customer', sortable: true },
    { key: 'vehicle', label: 'Vehicle', sortable: true },
    { key: 'qty', label: 'Qty', sortable: true },
    {
      key: 'total',
      label: 'Total Price',
      sortable: true,
      render: (value) => `$${value.toLocaleString()}`,
    },
    {
      key: 'status',
      label: 'Status',
      sortable: true,
      render: (value) => <Badge status={value.toLowerCase()} />,
    },
    { key: 'date', label: 'Date', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={() => handleEditOrder(row)}>
            Edit
          </Button>
        </div>
      ),
    },
  ];

  const canUpdateStatus = currentUser?.role === 'Admin' || currentUser?.role === 'Manager';

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Order Management</h1>
        <Button variant="primary" size="lg" onClick={handleCreateOrder}>
          <FiPlus className="inline mr-2" />
          Create New Order
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            >
              <option value="all">All</option>
              <option value="Pending">Pending</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date From</label>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date To</label>
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
          <div className="flex items-end">
            <Button
              variant="outline"
              onClick={() => {
                setStatusFilter('all');
                setDateFrom('');
                setDateTo('');
              }}
              className="w-full"
            >
              Reset Filters
            </Button>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card>
        <Table columns={orderColumns} data={filteredOrders} onRowClick={handleRowClick} />
      </Card>

      {/* Order Details Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Order Details - ${selectedOrder?.id}`}
        size="lg"
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Customer</p>
                <p className="font-semibold">{selectedOrder.customer}</p>
                <p className="text-sm text-gray-500">{selectedOrder.phone}</p>
                <p className="text-sm text-gray-500">{selectedOrder.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Vehicle</p>
                <p className="font-semibold">{selectedOrder.vehicle}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Quantity</p>
                <p className="font-semibold">{selectedOrder.qty}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Unit Price</p>
                <p className="font-semibold">${selectedOrder.unitPrice.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Discount</p>
                <p className="font-semibold">{selectedOrder.discount}%</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Price</p>
                <p className="font-semibold text-blue-600">${selectedOrder.total.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Payment Method</p>
                <p className="font-semibold">{selectedOrder.paymentMethod}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Order Date</p>
                <p className="font-semibold">{selectedOrder.date}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Expected Delivery</p>
                <p className="font-semibold">{selectedOrder.deliveryDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <Badge status={selectedOrder.status.toLowerCase()} />
              </div>
            </div>

            {canUpdateStatus && (
              <div className="pt-4 border-t">
                <label className="block text-sm font-medium text-gray-700 mb-2">Update Status (Approval)</label>
                {statusError && (
                  <div className="mb-2 p-2 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-2 text-red-700 text-sm">
                      <FiAlertCircle size={16} />
                      <span>{statusError}</span>
                    </div>
                  </div>
                )}
                {approvalLimitError && (
                  <div className="mb-2 p-2 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-center space-x-2 text-orange-700 text-sm">
                      <FiAlertCircle size={16} />
                      <span>{approvalLimitError}</span>
                    </div>
                  </div>
                )}
                <div className="mb-2 p-2 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs text-blue-700">
                    <strong>Approval Limits:</strong> Max {APPROVAL_RULES.LIMITS.MAX_APPROVALS_PER_DAY} approvals/day | 
                    Max ${APPROVAL_RULES.LIMITS.MAX_AMOUNT_PER_ORDER.toLocaleString()}/order
                  </p>
                  <p className="text-xs text-blue-600 mt-1">
                    Today: {approvals.filter(a => a.date === new Date().toISOString().split('T')[0]).length} / {APPROVAL_RULES.LIMITS.MAX_APPROVALS_PER_DAY}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <select
                    value={selectedOrder.status}
                    onChange={(e) => handleStatusUpdate(e.target.value)}
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  >
                    <option value="Pending">Pending (Reviewing)</option>
                    <option value="Confirmed">Confirmed (Approve)</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Workflow: Pending (Staff) → Reviewing (Manager) → Confirmed
                </p>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Create/Edit Order Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingOrder(null);
          methods.reset();
        }}
        title={editingOrder ? 'Edit Order' : 'Create New Order'}
        size="lg"
      >
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(handleFormSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Customer</label>
              <SearchInput
                placeholder="Search customer..."
                results={mockCustomers.map((c) => ({ id: c.id, name: c.name }))}
                onSelect={(item) => {
                  const customer = mockCustomers.find((c) => c.id === item.id);
                  setSelectedCustomer(customer);
                  methods.setValue('customer', customer.name);
                }}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Vehicle</label>
              <SearchInput
                placeholder="Search vehicle..."
                results={mockVehicles.map((v) => ({ id: v.id, name: `${v.model} - $${v.price.toLocaleString()} (Stock: ${v.stock})` }))}
                onSelect={(item) => {
                  const vehicle = mockVehicles.find((v) => v.id === item.id);
                  setSelectedVehicle(vehicle);
                  methods.setValue('vehicle', vehicle.model);
                }}
              />
            </div>

            <TextInput name="qty" label="Quantity" type="number" required />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="Cash"
                    {...methods.register('paymentMethod', { required: true })}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>Cash</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    value="Installment"
                    {...methods.register('paymentMethod', { required: true })}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span>Installment</span>
                </label>
              </div>
            </div>

            <TextInput name="discount" label="Discount (%)" type="number" />

            <div className="flex space-x-4">
              <Button type="submit" variant="primary" className="flex-1">
                {editingOrder ? 'Update' : 'Create'}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setIsFormModalOpen(false);
                  setEditingOrder(null);
                  methods.reset();
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </FormProvider>
      </Modal>
    </div>
  );
};

export default OrderPage;

