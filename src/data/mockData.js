// Centralized Mock Data for EV Dealer Management System

// ========== VEHICLES DATA ==========
export const mockVehicles = [
  { id: 1, model: 'Tesla Model 3', variant: 'Standard', color: 'Red', price: 35000, status: 'active', engine: 'Electric', power: '250 kW', battery: '60 kWh', range: '400 km', acceleration: '5.3s', inventory: { 'Dealership A': 5, 'Dealership B': 3, 'Dealership C': 2 }, length: '4694 mm', width: '1850 mm', height: '1443 mm', wheelbase: '2875 mm', weight: '1611 kg', seats: 5, transmission: 'Single Speed', efficiency: '15.6 kWh/100km', interior: 'Premium', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Autopilot'], warranty: '4 years / 80,000 km', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+3' },
  { id: 2, model: 'Tesla Model 3', variant: 'Long Range', color: 'Blue', price: 45000, status: 'active', engine: 'Electric', power: '300 kW', battery: '75 kWh', range: '500 km', acceleration: '4.4s', inventory: { 'Dealership A': 3, 'Dealership B': 4, 'Dealership C': 1 }, length: '4694 mm', width: '1850 mm', height: '1443 mm', wheelbase: '2875 mm', weight: '1752 kg', seats: 5, transmission: 'Single Speed', efficiency: '15.0 kWh/100km', interior: 'Premium', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Autopilot', 'Premium Sound'], warranty: '4 years / 80,000 km', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+3+LR' },
  { id: 3, model: 'Tesla Model Y', variant: 'Performance', color: 'White', price: 55000, status: 'active', engine: 'Electric', power: '350 kW', battery: '75 kWh', range: '480 km', acceleration: '3.7s', inventory: { 'Dealership A': 2, 'Dealership B': 5, 'Dealership C': 3 }, length: '4750 mm', width: '1921 mm', height: '1624 mm', wheelbase: '2890 mm', weight: '2003 kg', seats: 7, transmission: 'Single Speed', efficiency: '15.6 kWh/100km', interior: 'Premium', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Autopilot', 'Premium Sound', 'Panoramic Roof'], warranty: '4 years / 80,000 km', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+Y' },
  { id: 4, model: 'Tesla Model S', variant: 'Plaid', color: 'Black', price: 95000, status: 'active', engine: 'Electric', power: '750 kW', battery: '100 kWh', range: '600 km', acceleration: '2.1s', inventory: { 'Dealership A': 1, 'Dealership B': 2, 'Dealership C': 1 }, length: '4970 mm', width: '1964 mm', height: '1445 mm', wheelbase: '2960 mm', weight: '2069 kg', seats: 5, transmission: 'Single Speed', efficiency: '16.7 kWh/100km', interior: 'Luxury', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Autopilot', 'Premium Sound', 'Panoramic Roof', 'Yoke Steering'], warranty: '4 years / 80,000 km', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+S' },
  { id: 5, model: 'Tesla Model X', variant: 'Long Range', color: 'Silver', price: 105000, status: 'active', engine: 'Electric', power: '500 kW', battery: '100 kWh', range: '560 km', acceleration: '3.9s', inventory: { 'Dealership A': 2, 'Dealership B': 1, 'Dealership C': 2 }, length: '5037 mm', width: '1999 mm', height: '1684 mm', wheelbase: '2965 mm', weight: '2359 kg', seats: 7, transmission: 'Single Speed', efficiency: '17.8 kWh/100km', interior: 'Luxury', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Autopilot', 'Premium Sound', 'Panoramic Roof', 'Falcon Doors'], warranty: '4 years / 80,000 km', image: 'https://via.placeholder.com/300x200?text=Tesla+Model+X' },
  { id: 6, model: 'Audi e-tron', variant: 'Premium', color: 'Blue', price: 65000, status: 'active', engine: 'Electric', power: '300 kW', battery: '95 kWh', range: '400 km', acceleration: '5.7s', inventory: { 'Dealership A': 4, 'Dealership B': 3, 'Dealership C': 2 }, length: '4901 mm', width: '1935 mm', height: '1629 mm', wheelbase: '2928 mm', weight: '2490 kg', seats: 5, transmission: 'Single Speed', efficiency: '23.7 kWh/100km', interior: 'Premium', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise'], warranty: '3 years / 100,000 km', image: 'https://via.placeholder.com/300x200?text=Audi+e-tron' },
  { id: 7, model: 'BMW iX', variant: 'xDrive50', color: 'White', price: 85000, status: 'active', engine: 'Electric', power: '385 kW', battery: '111.5 kWh', range: '630 km', acceleration: '4.6s', inventory: { 'Dealership A': 3, 'Dealership B': 2, 'Dealership C': 4 }, length: '4953 mm', width: '1967 mm', height: '1696 mm', wheelbase: '3000 mm', weight: '2585 kg', seats: 5, transmission: 'Single Speed', efficiency: '17.7 kWh/100km', interior: 'Luxury', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Premium Sound', 'Panoramic Roof'], warranty: '4 years / 100,000 km', image: 'https://via.placeholder.com/300x200?text=BMW+iX' },
  { id: 8, model: 'Porsche Taycan', variant: 'Turbo S', color: 'Red', price: 120000, status: 'active', engine: 'Electric', power: '560 kW', battery: '93.4 kWh', range: '412 km', acceleration: '2.8s', inventory: { 'Dealership A': 1, 'Dealership B': 1, 'Dealership C': 1 }, length: '4963 mm', width: '1966 mm', height: '1378 mm', wheelbase: '2900 mm', weight: '2295 kg', seats: 4, transmission: '2-Speed', efficiency: '22.6 kWh/100km', interior: 'Luxury', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Premium Sound', 'Sport Mode'], warranty: '4 years / 100,000 km', image: 'https://via.placeholder.com/300x200?text=Porsche+Taycan' },
  { id: 9, model: 'Ford Mustang Mach-E', variant: 'GT', color: 'Black', price: 60000, status: 'active', engine: 'Electric', power: '358 kW', battery: '88 kWh', range: '450 km', acceleration: '3.7s', inventory: { 'Dealership A': 5, 'Dealership B': 4, 'Dealership C': 3 }, length: '4724 mm', width: '1881 mm', height: '1600 mm', wheelbase: '2972 mm', weight: '2239 kg', seats: 5, transmission: 'Single Speed', efficiency: '19.6 kWh/100km', interior: 'Premium', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise', 'Sport Mode'], warranty: '3 years / 100,000 km', image: 'https://via.placeholder.com/300x200?text=Ford+Mustang+Mach-E' },
  { id: 10, model: 'Hyundai IONIQ 5', variant: 'Limited', color: 'Silver', price: 50000, status: 'active', engine: 'Electric', power: '225 kW', battery: '77.4 kWh', range: '480 km', acceleration: '5.2s', inventory: { 'Dealership A': 6, 'Dealership B': 5, 'Dealership C': 4 }, length: '4635 mm', width: '1890 mm', height: '1605 mm', wheelbase: '3000 mm', weight: '1985 kg', seats: 5, transmission: 'Single Speed', efficiency: '16.1 kWh/100km', interior: 'Premium', features: ['WiFi', 'Touchscreen', 'Camera', 'Adaptive Cruise'], warranty: '5 years / 100,000 km', image: 'https://via.placeholder.com/300x200?text=Hyundai+IONIQ+5' },
];

// ========== CUSTOMERS DATA ==========
export const mockCustomers = [
  { id: 1, name: 'John Doe', phone: '123-456-7890', email: 'john@example.com', verified: true, dealership: 'Dealership A', createdAt: '2023-01-15', lastOrderDate: '2024-01-15' },
  { id: 2, name: 'Jane Smith', phone: '234-567-8901', email: 'jane@example.com', verified: true, dealership: 'Dealership A', createdAt: '2023-02-20', lastOrderDate: '2024-01-14' },
  { id: 3, name: 'Bob Johnson', phone: '345-678-9012', email: 'bob@example.com', verified: true, dealership: 'Dealership B', createdAt: '2023-03-10', lastOrderDate: '2024-01-13' },
  { id: 4, name: 'Alice Brown', phone: '456-789-0123', email: 'alice@example.com', verified: true, dealership: 'Dealership B', createdAt: '2023-04-05', lastOrderDate: '2024-01-12' },
  { id: 5, name: 'Charlie Wilson', phone: '567-890-1234', email: 'charlie@example.com', verified: false, dealership: 'Dealership C', createdAt: '2024-01-10', lastOrderDate: null },
  { id: 6, name: 'Diana Prince', phone: '678-901-2345', email: 'diana@example.com', verified: true, dealership: 'Dealership A', createdAt: '2023-05-15', lastOrderDate: '2024-01-11' },
  { id: 7, name: 'Edward Lee', phone: '789-012-3456', email: 'edward@example.com', verified: true, dealership: 'Dealership C', createdAt: '2023-06-20', lastOrderDate: '2024-01-09' },
  { id: 8, name: 'Fiona Chen', phone: '890-123-4567', email: 'fiona@example.com', verified: false, dealership: 'Dealership B', createdAt: '2024-01-08', lastOrderDate: null },
];

// ========== MANAGERS DATA ==========
export const mockManagers = [
  { id: 201, name: 'Manager A', email: 'manager@test.com', role: 'Manager', dealership: 'Dealership A', phone: '201-201-2001', status: 'active', hireDate: '2022-01-01' },
  { id: 202, name: 'Manager B', email: 'manager2@example.com', role: 'Manager', dealership: 'Dealership B', phone: '202-202-2002', status: 'active', hireDate: '2022-02-01' },
  { id: 203, name: 'Manager C', email: 'manager3@example.com', role: 'Manager', dealership: 'Dealership C', phone: '203-203-2003', status: 'active', hireDate: '2022-03-01' },
];

// ========== STAFF DATA ==========
export const mockStaff = [
  { id: 101, name: 'Staff One', email: 'staff@test.com', role: 'Staff', dealership: 'Dealership A', phone: '111-111-1111', status: 'active', hireDate: '2023-01-01' },
  { id: 102, name: 'Staff Two', email: 'staff2@example.com', role: 'Staff', dealership: 'Dealership A', phone: '111-111-1112', status: 'active', hireDate: '2023-02-01' },
  { id: 103, name: 'Staff Three', email: 'staff3@example.com', role: 'Staff', dealership: 'Dealership B', phone: '111-111-1113', status: 'active', hireDate: '2023-03-01' },
  { id: 104, name: 'Staff Four', email: 'staff4@example.com', role: 'Staff', dealership: 'Dealership B', phone: '111-111-1114', status: 'active', hireDate: '2023-04-01' },
  { id: 105, name: 'Staff Five', email: 'staff5@example.com', role: 'Staff', dealership: 'Dealership C', phone: '111-111-1115', status: 'active', hireDate: '2023-05-01' },
];

// Combined staff and managers for easy lookup
export const mockUsers = [...mockManagers, ...mockStaff];

// ========== ORDERS DATA ==========
// Note: staffId links to mockStaff, customerId links to mockCustomers, vehicleId links to mockVehicles
export const mockOrders = [
  { id: 'ORD-001', customerId: 1, customer: 'John Doe', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 1, unitPrice: 35000, discount: 0, total: 35000, status: 'Pending', date: '2024-01-15', deliveryDate: '2024-02-15', paymentMethod: 'Cash', phone: '123-456-7890', email: 'john@example.com', staffId: 101, dealership: 'Dealership A', createdAt: '2024-01-15T10:00:00Z' },
  { id: 'ORD-002', customerId: 2, customer: 'Jane Smith', vehicleId: 2, vehicle: 'Tesla Model 3', qty: 1, unitPrice: 45000, discount: 5, total: 42750, status: 'Confirmed', date: '2024-01-14', deliveryDate: '2024-02-14', paymentMethod: 'Installment', phone: '234-567-8901', email: 'jane@example.com', staffId: 101, dealership: 'Dealership A', createdAt: '2024-01-14T11:00:00Z' },
  { id: 'ORD-003', customerId: 3, customer: 'Bob Johnson', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 2, unitPrice: 35000, discount: 0, total: 70000, status: 'Delivered', date: '2024-01-13', deliveryDate: '2024-02-13', paymentMethod: 'Cash', phone: '345-678-9012', email: 'bob@example.com', staffId: 103, dealership: 'Dealership B', createdAt: '2024-01-13T09:00:00Z' },
  { id: 'ORD-004', customerId: 4, customer: 'Alice Brown', vehicleId: 4, vehicle: 'Tesla Model S', qty: 1, unitPrice: 95000, discount: 10, total: 85500, status: 'Pending', date: '2024-01-12', deliveryDate: '2024-02-12', paymentMethod: 'Installment', phone: '456-789-0123', email: 'alice@example.com', staffId: 103, dealership: 'Dealership B', createdAt: '2024-01-12T14:00:00Z' },
  { id: 'ORD-005', customerId: 1, customer: 'John Doe', vehicleId: 3, vehicle: 'Tesla Model Y', qty: 1, unitPrice: 55000, discount: 0, total: 55000, status: 'Cancelled', date: '2024-01-11', deliveryDate: '2024-02-11', paymentMethod: 'Cash', phone: '123-456-7890', email: 'john@example.com', staffId: 101, dealership: 'Dealership A', createdAt: '2024-01-11T08:00:00Z' },
  { id: 'ORD-006', customerId: 2, customer: 'Jane Smith', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 3, unitPrice: 35000, discount: 0, total: 105000, status: 'Confirmed', date: '2024-01-10', deliveryDate: '2024-02-10', paymentMethod: 'Installment', phone: '234-567-8901', email: 'jane@example.com', staffId: 102, dealership: 'Dealership A', createdAt: '2024-01-10T15:00:00Z' },
  { id: 'ORD-007', customerId: 3, customer: 'Bob Johnson', vehicleId: 3, vehicle: 'Tesla Model Y', qty: 1, unitPrice: 55000, discount: 0, total: 55000, status: 'Delivered', date: '2024-01-09', deliveryDate: '2024-02-09', paymentMethod: 'Cash', phone: '345-678-9012', email: 'bob@example.com', staffId: 103, dealership: 'Dealership B', createdAt: '2024-01-09T10:00:00Z' },
  { id: 'ORD-008', customerId: 4, customer: 'Alice Brown', vehicleId: 1, vehicle: 'Tesla Model 3', qty: 1, unitPrice: 35000, discount: 0, total: 35000, status: 'Pending', date: '2024-01-08', deliveryDate: '2024-02-08', paymentMethod: 'Cash', phone: '456-789-0123', email: 'alice@example.com', staffId: 104, dealership: 'Dealership B', createdAt: '2024-01-08T13:00:00Z' },
  { id: 'ORD-009', customerId: 1, customer: 'John Doe', vehicleId: 4, vehicle: 'Tesla Model S', qty: 1, unitPrice: 95000, discount: 5, total: 90250, status: 'Confirmed', date: '2024-01-07', deliveryDate: '2024-02-07', paymentMethod: 'Installment', phone: '123-456-7890', email: 'john@example.com', staffId: 101, dealership: 'Dealership A', createdAt: '2024-01-07T11:00:00Z' },
  { id: 'ORD-010', customerId: 2, customer: 'Jane Smith', vehicleId: 3, vehicle: 'Tesla Model Y', qty: 2, unitPrice: 55000, discount: 0, total: 110000, status: 'Delivered', date: '2024-01-06', deliveryDate: '2024-02-06', paymentMethod: 'Cash', phone: '234-567-8901', email: 'jane@example.com', staffId: 102, dealership: 'Dealership A', createdAt: '2024-01-06T09:00:00Z' },
  { id: 'ORD-011', customerId: 6, customer: 'Diana Prince', vehicleId: 6, vehicle: 'Audi e-tron', qty: 1, unitPrice: 65000, discount: 0, total: 65000, status: 'Confirmed', date: '2024-01-11', deliveryDate: '2024-02-11', paymentMethod: 'Installment', phone: '678-901-2345', email: 'diana@example.com', staffId: 101, dealership: 'Dealership A', createdAt: '2024-01-11T12:00:00Z' },
  { id: 'ORD-012', customerId: 7, customer: 'Edward Lee', vehicleId: 7, vehicle: 'BMW iX', qty: 1, unitPrice: 85000, discount: 3, total: 82450, status: 'Pending', date: '2024-01-05', deliveryDate: '2024-02-05', paymentMethod: 'Cash', phone: '789-012-3456', email: 'edward@example.com', staffId: 105, dealership: 'Dealership C', createdAt: '2024-01-05T16:00:00Z' },
];

// ========== DEALERSHIPS DATA ==========
export const mockDealerships = [
  { id: 1, name: 'Dealership A', address: '123 Main St, City A', phone: '111-111-1111', email: 'dealerA@example.com', managerId: 201, status: 'active' },
  { id: 2, name: 'Dealership B', address: '456 Oak Ave, City B', phone: '222-222-2222', email: 'dealerB@example.com', managerId: 202, status: 'active' },
  { id: 3, name: 'Dealership C', address: '789 Pine Rd, City C', phone: '333-333-3333', email: 'dealerC@example.com', managerId: 203, status: 'active' },
];

// ========== INVENTORY DATA ==========
export const mockInventory = [
  { vehicleId: 1, dealershipId: 1, available: 5, reserved: 2, total: 7 },
  { vehicleId: 1, dealershipId: 2, available: 3, reserved: 1, total: 4 },
  { vehicleId: 1, dealershipId: 3, available: 2, reserved: 0, total: 2 },
  { vehicleId: 2, dealershipId: 1, available: 3, reserved: 1, total: 4 },
  { vehicleId: 2, dealershipId: 2, available: 4, reserved: 0, total: 4 },
  { vehicleId: 2, dealershipId: 3, available: 1, reserved: 0, total: 1 },
  { vehicleId: 3, dealershipId: 1, available: 2, reserved: 1, total: 3 },
  { vehicleId: 3, dealershipId: 2, available: 5, reserved: 2, total: 7 },
  { vehicleId: 3, dealershipId: 3, available: 3, reserved: 0, total: 3 },
];

// ========== PROMOTIONS DATA ==========
export const mockPromotions = [
  { id: 1, name: 'Summer Sale', discount: 10, vehicle: 'All Models', dealership: 'All', validFrom: '2024-06-01', validTo: '2024-08-31', status: 'Active', description: 'Summer promotion for all vehicles' },
  { id: 2, name: 'Tesla Special', discount: 15, vehicle: 'Tesla Model 3', dealership: 'Dealership A', validFrom: '2024-01-01', validTo: '2024-12-31', status: 'Active', description: 'Special discount for Tesla Model 3' },
  { id: 3, name: 'New Year', discount: 20, vehicle: 'All Models', dealership: 'All', validFrom: '2024-01-01', validTo: '2024-01-31', status: 'Expired', description: 'New Year promotion' },
];

// ========== TEST DRIVE BOOKINGS DATA ==========
export const mockTestDriveBookings = [
  { id: 'TD-001', customerName: 'John Doe', customerEmail: 'john@example.com', customerPhone: '123-456-7890', vehicleId: 1, vehicle: 'Tesla Model 3', date: '2024-01-20', time: '09:00-10:00', location: 'Dealership A', status: 'Confirmed', notes: '', createdAt: '2024-01-15T10:00:00Z' },
  { id: 'TD-002', customerName: 'Jane Smith', customerEmail: 'jane@example.com', customerPhone: '234-567-8901', vehicleId: 2, vehicle: 'Tesla Model Y', date: '2024-01-20', time: '14:00-15:00', location: 'Dealership A', status: 'Completed', notes: 'Customer was satisfied', createdAt: '2024-01-14T11:00:00Z' },
  { id: 'TD-003', customerName: 'Bob Johnson', customerEmail: 'bob@example.com', customerPhone: '345-678-9012', vehicleId: 3, vehicle: 'Tesla Model S', date: '2024-01-21', time: '10:00-11:00', location: 'Dealership B', status: 'Confirmed', notes: '', createdAt: '2024-01-13T09:00:00Z' },
];

// ========== QUOTATIONS DATA ==========
export const mockQuotations = [
  { id: 'QT-001', customerId: 1, customerName: 'John Doe', vehicleId: 1, vehicleModel: 'Tesla Model 3', quantity: 1, unitPrice: 35000, discount: 5, tax: 10, taxIncluded: false, subtotal: 35000, discountAmount: 1750, taxAmount: 3325, total: 36575, status: 'Draft', createdDate: '2024-01-15', expireDate: '2024-02-14', salesperson: 'Staff One', notes: 'Customer requested special color', staffId: 101 },
  { id: 'QT-002', customerId: 2, customerName: 'Jane Smith', vehicleId: 2, vehicleModel: 'Tesla Model Y', quantity: 1, unitPrice: 55000, discount: 0, tax: 10, taxIncluded: false, subtotal: 55000, discountAmount: 0, taxAmount: 5500, total: 60500, status: 'Sent', createdDate: '2024-01-14', expireDate: '2024-02-13', salesperson: 'Staff One', notes: '', staffId: 101 },
  { id: 'QT-003', customerId: 3, customerName: 'Bob Johnson', vehicleId: 3, vehicleModel: 'Tesla Model S', quantity: 1, unitPrice: 95000, discount: 10, tax: 10, taxIncluded: false, subtotal: 95000, discountAmount: 9500, taxAmount: 8550, total: 94050, status: 'Accepted', createdDate: '2024-01-10', expireDate: '2024-02-09', salesperson: 'Staff Three', notes: 'Bulk order discount', staffId: 103 },
];

// ========== CONTRACTS DATA ==========
export const mockContracts = [
  { id: 'CT-001', customerId: 1, customerName: 'John Doe', vehicleId: 1, vehicleModel: 'Tesla Model 3', vin: '5YJ3E1EA1KF123456', amount: 35000, status: 'Draft', createdDate: '2024-01-15', signedDate: null, paymentMethod: 'Cash', staffId: 101 },
  { id: 'CT-002', customerId: 2, customerName: 'Jane Smith', vehicleId: 2, vehicleModel: 'Tesla Model Y', vin: '5YJ3E1EA2KF789012', amount: 55000, status: 'Signed', createdDate: '2024-01-10', signedDate: '2024-01-12', paymentMethod: 'Installment', staffId: 101 },
];

// ========== FEEDBACK/COMPLAINTS DATA ==========
export const mockFeedback = [
  { id: 'FB-001', type: 'Feedback', customerName: 'John Doe', customerEmail: 'john@example.com', subject: 'Great service', message: 'Very satisfied with the purchase process', status: 'Resolved', date: '2024-01-15', resolvedDate: '2024-01-16' },
  { id: 'FB-002', type: 'Complaint', customerName: 'Jane Smith', customerEmail: 'jane@example.com', subject: 'Delivery delay', message: 'Order was delayed by 2 weeks', status: 'Pending', date: '2024-01-14', resolvedDate: null },
];

