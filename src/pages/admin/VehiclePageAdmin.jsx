import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useForm } from 'react-hook-form';
import { FormProvider } from 'react-hook-form';
import Card from '../../components/Card';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import Modal from '../../components/Modal';
import Input from '../../components/Input';
import PriceRangeSlider from '../../components/PriceRangeSlider';
import TextInput from '../../components/TextInput';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import Tabs from '../../components/ui/Tabs';
import CompareVehiclesTab from '../../components/CompareVehiclesTab';
import { canDeleteVehicle } from '../../utils/businessRules';
import { validateVehicle } from '../../utils/validation';
import { FiSearch, FiEdit, FiTrash2, FiPlus, FiAlertCircle } from 'react-icons/fi';

const VehiclePage = () => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColors, setSelectedColors] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 30000, max: 150000 });
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [validationErrors, setValidationErrors] = useState([]);
  
  // Mock orders data for delete validation
  const [orders] = useState([
    { id: 1, vehicleId: 1, status: 'confirmed' },
    { id: 2, vehicleId: 2, status: 'pending' },
    { id: 3, vehicleId: 3, status: 'delivered' },
  ]);

  const methods = useForm();

  // Mock vehicles data
  const mockVehicles = [
    { id: 1, model: 'Tesla Model 3', variant: 'Standard', color: 'Red', price: 35000, status: 'active', engine: 'Electric', power: '250 kW', battery: '60 kWh', range: '400 km', acceleration: '5.3s', inventory: { 'Dealership A': 5, 'Dealership B': 3, 'Dealership C': 2 } },
    { id: 2, model: 'Tesla Model 3', variant: 'Long Range', color: 'Blue', price: 45000, status: 'active', engine: 'Electric', power: '300 kW', battery: '75 kWh', range: '500 km', acceleration: '4.4s', inventory: { 'Dealership A': 3, 'Dealership B': 4, 'Dealership C': 1 } },
    { id: 3, model: 'Tesla Model Y', variant: 'Performance', color: 'White', price: 55000, status: 'active', engine: 'Electric', power: '350 kW', battery: '75 kWh', range: '480 km', acceleration: '3.7s', inventory: { 'Dealership A': 2, 'Dealership B': 5, 'Dealership C': 3 } },
    { id: 4, model: 'Tesla Model S', variant: 'Plaid', color: 'Black', price: 95000, status: 'active', engine: 'Electric', power: '750 kW', battery: '100 kWh', range: '600 km', acceleration: '2.1s', inventory: { 'Dealership A': 1, 'Dealership B': 2, 'Dealership C': 1 } },
    { id: 5, model: 'Tesla Model X', variant: 'Long Range', color: 'Silver', price: 105000, status: 'active', engine: 'Electric', power: '500 kW', battery: '100 kWh', range: '560 km', acceleration: '3.9s', inventory: { 'Dealership A': 2, 'Dealership B': 1, 'Dealership C': 2 } },
    { id: 6, model: 'Audi e-tron', variant: 'Premium', color: 'Blue', price: 65000, status: 'active', engine: 'Electric', power: '300 kW', battery: '95 kWh', range: '400 km', acceleration: '5.7s', inventory: { 'Dealership A': 4, 'Dealership B': 3, 'Dealership C': 2 } },
    { id: 7, model: 'BMW iX', variant: 'xDrive50', color: 'White', price: 85000, status: 'active', engine: 'Electric', power: '385 kW', battery: '111.5 kWh', range: '630 km', acceleration: '4.6s', inventory: { 'Dealership A': 3, 'Dealership B': 2, 'Dealership C': 4 } },
    { id: 8, model: 'Porsche Taycan', variant: 'Turbo S', color: 'Red', price: 120000, status: 'active', engine: 'Electric', power: '560 kW', battery: '93.4 kWh', range: '412 km', acceleration: '2.8s', inventory: { 'Dealership A': 1, 'Dealership B': 1, 'Dealership C': 1 } },
    { id: 9, model: 'Ford Mustang Mach-E', variant: 'GT', color: 'Black', price: 60000, status: 'active', engine: 'Electric', power: '358 kW', battery: '88 kWh', range: '450 km', acceleration: '3.7s', inventory: { 'Dealership A': 5, 'Dealership B': 4, 'Dealership C': 3 } },
    { id: 10, model: 'Hyundai IONIQ 5', variant: 'Limited', color: 'Silver', price: 50000, status: 'active', engine: 'Electric', power: '225 kW', battery: '77.4 kWh', range: '480 km', acceleration: '5.2s', inventory: { 'Dealership A': 6, 'Dealership B': 5, 'Dealership C': 4 } },
    { id: 11, model: 'Kia EV6', variant: 'GT', color: 'Blue', price: 58000, status: 'active', engine: 'Electric', power: '430 kW', battery: '77.4 kWh', range: '500 km', acceleration: '3.5s', inventory: { 'Dealership A': 4, 'Dealership B': 3, 'Dealership C': 5 } },
    { id: 12, model: 'Mercedes EQS', variant: '580', color: 'White', price: 110000, status: 'active', engine: 'Electric', power: '385 kW', battery: '107.8 kWh', range: '770 km', acceleration: '4.3s', inventory: { 'Dealership A': 2, 'Dealership B': 2, 'Dealership C': 1 } },
    { id: 13, model: 'Rivian R1T', variant: 'Adventure', color: 'Black', price: 75000, status: 'active', engine: 'Electric', power: '562 kW', battery: '135 kWh', range: '500 km', acceleration: '3.0s', inventory: { 'Dealership A': 3, 'Dealership B': 2, 'Dealership C': 2 } },
    { id: 14, model: 'Lucid Air', variant: 'Dream Range', color: 'Silver', price: 140000, status: 'active', engine: 'Electric', power: '828 kW', battery: '112 kWh', range: '830 km', acceleration: '2.5s', inventory: { 'Dealership A': 1, 'Dealership B': 1, 'Dealership C': 0 } },
    { id: 15, model: 'Nissan Leaf', variant: 'Plus', color: 'Red', price: 32000, status: 'discontinued', engine: 'Electric', power: '160 kW', battery: '62 kWh', range: '364 km', acceleration: '6.5s', inventory: { 'Dealership A': 0, 'Dealership B': 1, 'Dealership C': 0 } },
    { id: 16, model: 'Chevrolet Bolt', variant: 'EV', color: 'Blue', price: 31000, status: 'discontinued', engine: 'Electric', power: '150 kW', battery: '66 kWh', range: '416 km', acceleration: '6.5s', inventory: { 'Dealership A': 1, 'Dealership B': 0, 'Dealership C': 1 } },
    { id: 17, model: 'Volkswagen ID.4', variant: 'Pro', color: 'White', price: 40000, status: 'active', engine: 'Electric', power: '150 kW', battery: '82 kWh', range: '520 km', acceleration: '8.5s', inventory: { 'Dealership A': 4, 'Dealership B': 3, 'Dealership C': 4 } },
    { id: 18, model: 'Polestar 2', variant: 'Performance', color: 'Black', price: 63000, status: 'active', engine: 'Electric', power: '300 kW', battery: '78 kWh', range: '470 km', acceleration: '4.7s', inventory: { 'Dealership A': 2, 'Dealership B': 3, 'Dealership C': 2 } },
  ];

  useEffect(() => {
    setVehicles(mockVehicles);
  }, []);

  const colors = ['Red', 'Blue', 'White', 'Black', 'Silver'];

  const filteredVehicles = useMemo(() => {
    return vehicles.filter((vehicle) => {
      const matchesSearch = vehicle.model.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesColor = selectedColors.length === 0 || selectedColors.includes(vehicle.color);
      const matchesPrice = vehicle.price >= priceRange.min && vehicle.price <= priceRange.max;
      const matchesStatus = statusFilter === 'all' || vehicle.status === statusFilter;
      
      return matchesSearch && matchesColor && matchesPrice && matchesStatus;
    });
  }, [vehicles, searchQuery, selectedColors, priceRange, statusFilter]);

  const handleColorToggle = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedColors([]);
    setPriceRange({ min: 30000, max: 150000 });
    setStatusFilter('all');
  };

  const handleViewDetails = (vehicle) => {
    setSelectedVehicle(vehicle);
    setIsDetailModalOpen(true);
  };

  const handleEdit = (vehicle) => {
    setEditingVehicle(vehicle);
    methods.reset(vehicle);
    setIsFormModalOpen(true);
  };

  const handleDelete = (vehicle) => {
    setSelectedVehicle(vehicle);
    setDeleteError(null);
    
    // Check business rules: Can delete vehicle?
    const deleteCheck = canDeleteVehicle(vehicle.id, orders);
    if (!deleteCheck.allowed) {
      setDeleteError(deleteCheck.reason);
      setIsDeleteModalOpen(true);
      return;
    }
    
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    // Double check before deleting
    const deleteCheck = canDeleteVehicle(selectedVehicle.id, orders);
    if (!deleteCheck.allowed) {
      setDeleteError(deleteCheck.reason);
      return;
    }
    
    setVehicles((prev) => prev.filter((v) => v.id !== selectedVehicle.id));
    setIsDeleteModalOpen(false);
    setSelectedVehicle(null);
    setDeleteError(null);
  };

  const handleFormSubmit = (data) => {
    // Validate vehicle data
    const validation = validateVehicle(data, vehicles);
    if (!validation.valid) {
      setValidationErrors(validation.errors);
      return;
    }
    
    setValidationErrors([]);
    
    if (editingVehicle) {
      setVehicles((prev) =>
        prev.map((v) => (v.id === editingVehicle.id ? { ...v, ...data, workflowStatus: data.workflowStatus || v.workflowStatus || 'published' } : v))
      );
    } else {
      const newVehicle = {
        ...data,
        id: vehicles.length + 1,
        workflowStatus: 'draft', // New vehicles start as draft
        inventory: { 'Dealership A': 0, 'Dealership B': 0, 'Dealership C': 0 },
      };
      setVehicles((prev) => [...prev, newVehicle]);
    }
    setIsFormModalOpen(false);
    setEditingVehicle(null);
    methods.reset();
    setValidationErrors([]);
  };

  const isAdmin = currentUser?.role === 'Admin';

  // Vehicle List Content
  const VehicleListContent = () => (
    <div className="space-y-6">
      {/* Search Bar */}
      <div className="relative">
        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search vehicles..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filter Section */}
        <Card className="lg:col-span-1">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>
          
          {/* Color Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Color</h3>
            <div className="space-y-2">
              {colors.map((color) => (
                <label key={color} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedColors.includes(color)}
                    onChange={() => handleColorToggle(color)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{color}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Price Range</h3>
            <PriceRangeSlider
              min={30000}
              max={150000}
              step={1000}
              onChange={setPriceRange}
            />
          </div>

          {/* Status Filter */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 mb-2">Status</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="all"
                  checked={statusFilter === 'all'}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">All</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="active"
                  checked={statusFilter === 'active'}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Active</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="status"
                  value="discontinued"
                  checked={statusFilter === 'discontinued'}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Discontinued</span>
              </label>
            </div>
          </div>

          <Button variant="outline" onClick={handleResetFilters} className="w-full">
            Reset Filters
          </Button>
        </Card>

        {/* Vehicle Grid */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredVehicles.map((vehicle) => (
              <Card key={vehicle.id} className="hover:scale-105 transition-transform cursor-pointer">
                <div className="h-48 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-gray-400">Vehicle Image</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">{vehicle.model}</h3>
                <p className="text-xs text-gray-500 mb-2">{vehicle.variant}</p>
                <div className="flex items-center justify-between mb-3">
                  <Badge status={vehicle.status === 'active' ? 'active' : 'inactive'}>
                    {vehicle.color}
                  </Badge>
                  <span className="text-xl font-bold text-blue-600">
                    ${vehicle.price.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleViewDetails(vehicle)}
                    className="flex-1"
                  >
                    View Details
                  </Button>
                  {isAdmin && (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(vehicle)}
                      >
                        <FiEdit />
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => handleDelete(vehicle)}
                      >
                        <FiTrash2 />
                      </Button>
                    </>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const tabs = [
    {
      id: 'list',
      label: 'Danh sách',
      content: <VehicleListContent />,
    },
    {
      id: 'compare',
      label: 'So Sánh',
      content: <CompareVehiclesTab vehicles={vehicles} />,
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Vehicle Catalog</h1>
        {isAdmin && (
          <Button variant="primary" onClick={() => setIsFormModalOpen(true)}>
            <FiPlus className="inline mr-2" />
            Add New Vehicle
          </Button>
        )}
      </div>

      <Tabs tabs={tabs} defaultTab="list" />

      {/* Vehicle Detail Modal */}
      <Modal
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        title={`${selectedVehicle?.model} - ${selectedVehicle?.variant}`}
        size="lg"
      >
        {selectedVehicle && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Color</p>
                <p className="font-semibold">{selectedVehicle.color}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Price</p>
                <p className="font-semibold text-blue-600">${selectedVehicle.price.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Engine Type</p>
                <p className="font-semibold">{selectedVehicle.engine}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Power Output</p>
                <p className="font-semibold">{selectedVehicle.power}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Battery Capacity</p>
                <p className="font-semibold">{selectedVehicle.battery}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Range</p>
                <p className="font-semibold">{selectedVehicle.range}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Acceleration (0-100 km/h)</p>
                <p className="font-semibold">{selectedVehicle.acceleration}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <Badge status={selectedVehicle.status === 'active' ? 'active' : 'inactive'} />
              </div>
            </div>
            
            <div>
              <p className="text-sm text-gray-600 mb-2">Inventory by Dealership</p>
              <div className="space-y-2">
                {Object.entries(selectedVehicle.inventory).map(([dealer, stock]) => (
                  <div key={dealer} className="flex justify-between p-2 bg-gray-50 rounded">
                    <span>{dealer}</span>
                    <span className="font-semibold">{stock} units</span>
                  </div>
                ))}
              </div>
            </div>

            {currentUser?.role === 'Staff' && (
              <Button variant="primary" className="w-full" onClick={() => navigate('/orders')}>
                Add to Order
              </Button>
            )}
          </div>
        )}
      </Modal>

      {/* Add/Edit Vehicle Form Modal */}
      <Modal
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingVehicle(null);
          methods.reset();
        }}
        title={editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
        size="md"
      >
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(handleFormSubmit)} className="space-y-4">
            <TextInput name="model" label="Model" required />
            <TextInput name="variant" label="Variant" required />
            <Select
              name="color"
              label="Color"
              options={colors.map((c) => ({ value: c, label: c }))}
              required
            />
            <TextInput name="price" label="Price" type="number" required />
            <TextInput name="engine" label="Engine Type" required />
            <TextInput name="power" label="Power Output" required />
            <TextInput name="battery" label="Battery Capacity" required />
            <TextInput name="range" label="Range" required />
            <TextInput name="acceleration" label="Acceleration (0-100 km/h)" required />
            <Select
              name="status"
              label="Status"
              options={[
                { value: 'active', label: 'Active' },
                { value: 'discontinued', label: 'Discontinued' },
              ]}
              required
            />
            {editingVehicle && (
              <Select
                name="workflowStatus"
                label="Workflow Status"
                options={[
                  { value: 'draft', label: 'Draft' },
                  { value: 'review', label: 'Review' },
                  { value: 'published', label: 'Published' },
                ]}
              />
            )}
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
            <div className="flex space-x-4">
              <Button type="submit" variant="primary" className="flex-1">
                {editingVehicle ? 'Update' : 'Create'}
              </Button>
              <Button
                type="button"
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setIsFormModalOpen(false);
                  setEditingVehicle(null);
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
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeleteError(null);
        }}
        title="Confirm Delete"
        size="sm"
      >
        {deleteError ? (
          <div className="space-y-4">
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2 text-red-700">
                <FiAlertCircle size={20} />
                <span className="font-semibold">Cannot Delete</span>
              </div>
              <p className="mt-2 text-sm text-red-600">{deleteError}</p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setIsDeleteModalOpen(false);
                setDeleteError(null);
              }}
              className="w-full"
            >
              Close
            </Button>
          </div>
        ) : (
          <>
            <p className="mb-4">
              Are you sure you want to delete {selectedVehicle?.model}? This action cannot be undone.
            </p>
            <div className="flex space-x-4">
              <Button variant="danger" onClick={handleDeleteConfirm} className="flex-1">
                Delete
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setDeleteError(null);
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
};

export default VehiclePage;

