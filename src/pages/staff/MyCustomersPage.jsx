import { useState, useMemo, useEffect } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Modal from '../../components/Modal';
import Table from '../../components/Table';
import TextInput from '../../components/TextInput';
import Textarea from '../../components/Textarea';
import Select from '../../components/Select';
import { validateCustomer } from '../../utils/validation';
import { CUSTOMER_RULES } from '../../utils/businessRules';
import { FiPlus, FiEdit, FiTrash2, FiAlertCircle } from 'react-icons/fi';

const CustomerPage = () => {
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);

  const methods = useForm();

  const mockCustomers = [
    { id: 1, name: 'John Nguyen', phone: '0901234567', email: 'john@example.com', dealership: 'Dealership A', staffId: currentUser?.id, createdDate: '2023-01-15', totalPurchases: 5, totalSpent: 250000, lastVisit: '2024-01-10', purchaseHistory: [
      { orderId: 'ORD-001', vehicle: 'Tesla Model 3', qty: 1, price: 35000, date: '2024-01-10', status: 'Delivered' },
      { orderId: 'ORD-002', vehicle: 'Tesla Model Y', qty: 1, price: 55000, date: '2023-12-15', status: 'Delivered' },
    ] },
    { id: 2, name: 'Jane Smith', phone: '0912345678', email: 'jane@example.com', dealership: 'Dealership B', staffId: currentUser?.id, createdDate: '2023-02-20', totalPurchases: 3, totalSpent: 165000, lastVisit: '2024-01-08', purchaseHistory: [
      { orderId: 'ORD-003', vehicle: 'Tesla Model S', qty: 1, price: 95000, date: '2024-01-08', status: 'Confirmed' },
    ] },
    { id: 3, name: 'Bob Johnson', phone: '0923456789', email: 'bob@example.com', dealership: 'Dealership C', staffId: currentUser?.id, createdDate: '2023-03-10', totalPurchases: 8, totalSpent: 420000, lastVisit: '2024-01-12', purchaseHistory: [] },
    { id: 4, name: 'Alice Brown', phone: '0934567890', email: 'alice@example.com', dealership: 'Dealership A', staffId: 999, createdDate: '2023-04-05', totalPurchases: 2, totalSpent: 110000, lastVisit: '2023-12-20', purchaseHistory: [] }, // Different staff
    { id: 5, name: 'Charlie Wilson', phone: '0945678901', email: 'charlie@example.com', dealership: 'Dealership B', staffId: currentUser?.id, createdDate: '2023-05-15', totalPurchases: 12, totalSpent: 580000, lastVisit: '2024-01-14', purchaseHistory: [] },
  ];

  useEffect(() => {
    setCustomers(mockCustomers);
  }, []);

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      // Business Rule: Staff chỉ thấy customers của mình (không share)
      if (!CUSTOMER_RULES.SHARING.SHARE_ACROSS_STAFF && customer.staffId !== currentUser?.id) {
        return false;
      }
      
      const query = searchQuery.toLowerCase();
      return (
        customer.name.toLowerCase().includes(query) ||
        customer.phone.includes(query) ||
        customer.email.toLowerCase().includes(query)
      );
    });
  }, [customers, searchQuery, currentUser]);

  const handleViewDetails = (customer) => {
    setSelectedCustomer(customer);
    setIsDetailModalOpen(true);
  };

  const handleEdit = (customer) => {
    // Business Rule: Staff không thể edit customer của colleague
    if (!CUSTOMER_RULES.PERMISSIONS.CAN_EDIT_COLLEAGUE_CUSTOMER && customer.staffId !== currentUser?.id) {
      setValidationErrors(['You can only edit your own customers']);
      return;
    }
    
    setEditingCustomer(customer);
    methods.reset(customer);
    setIsFormModalOpen(true);
  };

  const handleDelete = (customer) => {
    setSelectedCustomer(customer);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    setCustomers((prev) => prev.filter((c) => c.id !== selectedCustomer.id));
    setIsDeleteModalOpen(false);
    setSelectedCustomer(null);
  };

  const handleFormSubmit = (data) => {
    setValidationErrors([]);
    
    // Validate customer
    const validation = validateCustomer(data, customers);
    if (!validation.valid) {
      setValidationErrors(validation.errors);
      return;
    }
    
    if (editingCustomer) {
      // Check permissions
      if (!CUSTOMER_RULES.PERMISSIONS.CAN_EDIT_COLLEAGUE_CUSTOMER && editingCustomer.staffId !== currentUser?.id) {
        setValidationErrors(['You can only edit your own customers']);
        return;
      }
      
      setCustomers((prev) =>
        prev.map((c) => (c.id === editingCustomer.id ? { ...c, ...data } : c))
      );
    } else {
      const newCustomer = {
        ...data,
        id: customers.length + 1,
        staffId: currentUser?.id, // Assign to current staff
        createdDate: new Date().toISOString().split('T')[0],
        totalPurchases: 0,
        totalSpent: 0,
        lastVisit: null,
        purchaseHistory: [],
      };
      setCustomers((prev) => [...prev, newCustomer]);
    }
    setIsFormModalOpen(false);
    setEditingCustomer(null);
    methods.reset();
    setValidationErrors([]);
  };

  const customerColumns = [
    { key: 'name', label: 'Name', sortable: true },
    { key: 'phone', label: 'Phone', sortable: true },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'totalPurchases', label: 'Total Purchases', sortable: true },
    {
      key: 'totalSpent',
      label: 'Total Spent',
      sortable: true,
      render: (value) => `$${value.toLocaleString()}`,
    },
    { key: 'lastVisit', label: 'Last Visit', sortable: true },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex space-x-2">
          <Button variant="outline" size="sm" onClick={() => handleViewDetails(row)}>
            View
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleEdit(row)}>
            <FiEdit />
          </Button>
          <Button variant="danger" size="sm" onClick={() => handleDelete(row)}>
            <FiTrash2 />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Customer Management</h1>
        <Button variant="primary" onClick={() => setIsFormModalOpen(true)}>
          <FiPlus className="inline mr-2" />
          Add New Customer
        </Button>
      </div>

      {/* Search Bar */}
      <Card>
        <input
          type="text"
          placeholder="Search by name, phone, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
      </Card>

      {/* Customers Table */}
      <Card>
        <Table columns={customerColumns} data={filteredCustomers} onRowClick={handleViewDetails} />
      </Card>

      {/* Customer Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`Customer Details - ${selectedCustomer?.name}`}
        size="lg"
      >
        {selectedCustomer && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Name</p>
                <p className="font-semibold text-lg">{selectedCustomer.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Phone</p>
                <p className="font-semibold">{selectedCustomer.phone}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold">{selectedCustomer.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Dealership</p>
                <p className="font-semibold">{selectedCustomer.dealership}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Account Created</p>
                <p className="font-semibold">{selectedCustomer.createdDate}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Last Visit</p>
                <p className="font-semibold">{selectedCustomer.lastVisit || 'N/A'}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t">
              <div>
                <p className="text-sm text-gray-600">Total Purchases</p>
                <p className="font-semibold text-xl">{selectedCustomer.totalPurchases}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Spent</p>
                <p className="font-semibold text-xl text-blue-600">
                  ${selectedCustomer.totalSpent.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t">
              <h3 className="font-semibold mb-4">Purchase History</h3>
              {selectedCustomer.purchaseHistory && selectedCustomer.purchaseHistory.length > 0 ? (
                <div className="space-y-2">
                  {selectedCustomer.purchaseHistory.map((order, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded">
                      <div className="flex justify-between">
                        <span className="font-semibold">{order.orderId}</span>
                        <span className="text-sm text-gray-600">{order.date}</span>
                      </div>
                      <p className="text-sm">{order.vehicle} x {order.qty}</p>
                      <p className="text-sm font-semibold">${order.price.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No purchase history</p>
              )}
            </div>

            <div className="flex space-x-4">
              <Button variant="primary" onClick={() => handleEdit(selectedCustomer)} className="flex-1">
                Edit
              </Button>
              <Button variant="danger" onClick={() => handleDelete(selectedCustomer)} className="flex-1">
                Delete
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add/Edit Customer Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingCustomer(null);
          methods.reset();
        }}
        title={editingCustomer ? 'Edit Customer' : 'Add New Customer'}
        size="md"
      >
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(handleFormSubmit)} className="space-y-4">
            <TextInput name="name" label="Full Name" required />
            <TextInput name="phone" label="Phone Number" required />
            <TextInput name="email" label="Email" type="email" required />
            <Select
              name="dealership"
              label="Dealership"
              options={[
                { value: 'Dealership A', label: 'Dealership A' },
                { value: 'Dealership B', label: 'Dealership B' },
                { value: 'Dealership C', label: 'Dealership C' },
              ]}
              required
            />
            <Textarea name="notes" label="Notes" rows={3} />
            
            {validationErrors.length > 0 && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-2 text-red-700 mb-2">
                  <FiAlertCircle size={16} />
                  <span className="font-semibold">Validation Errors:</span>
                </div>
                <ul className="list-disc list-inside text-sm text-red-600 space-y-1">
                  {validationErrors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-xs text-blue-800">
                <strong>Customer Rules:</strong> {CUSTOMER_RULES.SHARING.SHARE_ACROSS_STAFF ? 'Shared across staff' : 'Personal customers only'} | 
                Email must be unique
              </p>
            </div>
            
            <div className="flex space-x-4">
              <Button type="submit" variant="primary" className="flex-1">
                {editingCustomer ? 'Update' : 'Create'}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setIsFormModalOpen(false);
                  setEditingCustomer(null);
                  methods.reset();
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </FormProvider>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title="Confirm Delete"
        size="sm"
      >
        <p className="mb-4">
          Are you sure you want to delete {selectedCustomer?.name}? This action cannot be undone.
        </p>
        <div className="flex space-x-4">
          <Button variant="danger" onClick={handleDeleteConfirm} className="flex-1">
            Delete
          </Button>
          <Button
            variant="outline"
            onClick={() => setIsDeleteModalOpen(false)}
            className="flex-1"
          >
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CustomerPage;

