// Data Service Layer with Role-Based Filtering
// This service provides role-aware data access methods

import { mockVehicles, mockCustomers, mockOrders, mockStaff, mockManagers, mockUsers, mockDealerships, mockInventory } from './mockData';

/**
 * Get vehicles based on role
 * @param {string} role - User role (Admin, Manager, Staff)
 * @param {string} dealership - Dealership name (for Manager/Staff)
 * @returns {Array} Filtered vehicles
 */
export const getVehicles = (role, dealership = null) => {
  if (role === 'Admin') {
    // Admin sees all vehicles
    return mockVehicles;
  } else if (role === 'Manager' || role === 'Staff') {
    // Manager/Staff see all vehicles (read-only)
    return mockVehicles;
  }
  return [];
};

/**
 * Get orders based on role and user ID
 * @param {string} role - User role
 * @param {number} userId - Current user ID
 * @param {string} dealership - Dealership name (for Manager)
 * @returns {Array} Filtered orders
 */
export const getOrders = (role, userId, dealership = null) => {
  if (role === 'Admin') {
    // Admin sees all orders
    return mockOrders;
  } else if (role === 'Manager') {
    // Manager sees all orders in their dealership
    if (dealership) {
      return mockOrders.filter(order => order.dealership === dealership);
    }
    return mockOrders;
  } else if (role === 'Staff') {
    // Staff only sees their own orders
    return mockOrders.filter(order => order.staffId === userId);
  }
  return [];
};

/**
 * Get customers based on role and user ID
 * @param {string} role - User role
 * @param {number} userId - Current user ID
 * @param {string} dealership - Dealership name (for Manager)
 * @returns {Array} Filtered customers
 */
export const getCustomers = (role, userId, dealership = null) => {
  if (role === 'Admin') {
    // Admin sees all customers
    return mockCustomers;
  } else if (role === 'Manager') {
    // Manager sees all customers in their dealership
    if (dealership) {
      return mockCustomers.filter(customer => customer.dealership === dealership);
    }
    return mockCustomers;
  } else if (role === 'Staff') {
    // Staff only sees customers they created/manage
    // Find customers linked to staff's orders
    const staffOrders = mockOrders.filter(order => order.staffId === userId);
    const customerIds = [...new Set(staffOrders.map(order => order.customerId))];
    return mockCustomers.filter(customer => customerIds.includes(customer.id));
  }
  return [];
};

/**
 * Get staff members (for Manager)
 * @param {string} dealership - Dealership name
 * @returns {Array} Staff members
 */
export const getStaff = (dealership = null) => {
  if (dealership) {
    return mockStaff.filter(staff => staff.dealership === dealership);
  }
  return mockStaff;
};

/**
 * Get user by ID (for finding user details)
 * @param {number} userId - User ID
 * @returns {Object|null} User object
 */
export const getUserById = (userId) => {
  return mockUsers.find(u => u.id === userId) || null;
};

/**
 * Get inventory based on role
 * @param {string} role - User role
 * @param {number} vehicleId - Vehicle ID (optional)
 * @param {string} dealership - Dealership name (for Manager/Staff)
 * @returns {Array} Inventory data
 */
export const getInventory = (role, vehicleId = null, dealership = null) => {
  let inventory = mockInventory;

  // Filter by vehicle if specified
  if (vehicleId) {
    inventory = inventory.filter(inv => inv.vehicleId === vehicleId);
  }

  // Filter by dealership for Manager/Staff
  if ((role === 'Manager' || role === 'Staff') && dealership) {
    const dealershipId = mockDealerships.find(d => d.name === dealership)?.id;
    if (dealershipId) {
      inventory = inventory.filter(inv => inv.dealershipId === dealershipId);
    }
  }

  return inventory;
};

/**
 * Get vehicle by ID
 * @param {number} vehicleId - Vehicle ID
 * @returns {Object|null} Vehicle object
 */
export const getVehicleById = (vehicleId) => {
  return mockVehicles.find(v => v.id === vehicleId) || null;
};

/**
 * Get customer by ID
 * @param {number} customerId - Customer ID
 * @returns {Object|null} Customer object
 */
export const getCustomerById = (customerId) => {
  return mockCustomers.find(c => c.id === customerId) || null;
};

/**
 * Get order by ID
 * @param {string} orderId - Order ID
 * @returns {Object|null} Order object
 */
export const getOrderById = (orderId) => {
  return mockOrders.find(o => o.id === orderId) || null;
};

/**
 * Create a new order
 * @param {Object} orderData - Order data
 * @param {number} userId - Current user ID (staffId)
 * @returns {Object} Created order
 */
export const createOrder = (orderData, userId) => {
  const newOrder = {
    ...orderData,
    id: `ORD-${String(mockOrders.length + 1).padStart(3, '0')}`,
    staffId: userId,
    date: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString(),
    status: 'Pending', // New orders start as Pending
  };
  
  // Add to mockOrders (in real app, this would be an API call)
  mockOrders.push(newOrder);
  return newOrder;
};

/**
 * Update an order
 * @param {string} orderId - Order ID
 * @param {Object} updates - Order updates
 * @returns {Object|null} Updated order
 */
export const updateOrder = (orderId, updates) => {
  const index = mockOrders.findIndex(o => o.id === orderId);
  if (index !== -1) {
    mockOrders[index] = { ...mockOrders[index], ...updates };
    return mockOrders[index];
  }
  return null;
};

/**
 * Create a new customer
 * @param {Object} customerData - Customer data
 * @param {number} userId - Current user ID (for Staff tracking)
 * @returns {Object} Created customer
 */
export const createCustomer = (customerData, userId) => {
  const newCustomer = {
    ...customerData,
    id: mockCustomers.length + 1,
    verified: false, // New customers need verification
    createdAt: new Date().toISOString().split('T')[0],
    lastOrderDate: null,
  };
  
  // Add to mockCustomers (in real app, this would be an API call)
  mockCustomers.push(newCustomer);
  return newCustomer;
};

/**
 * Update a customer
 * @param {number} customerId - Customer ID
 * @param {Object} updates - Customer updates
 * @returns {Object|null} Updated customer
 */
export const updateCustomer = (customerId, updates) => {
  const index = mockCustomers.findIndex(c => c.id === customerId);
  if (index !== -1) {
    mockCustomers[index] = { ...mockCustomers[index], ...updates };
    return mockCustomers[index];
  }
  return null;
};

/**
 * Get dealership for user
 * @param {number} userId - User ID
 * @param {string} role - User role
 * @returns {string|null} Dealership name
 */
export const getUserDealership = (userId, role) => {
  if (role === 'Staff') {
    const staff = mockStaff.find(s => s.id === userId);
    return staff?.dealership || null;
  } else if (role === 'Manager') {
    const manager = mockManagers.find(m => m.id === userId);
    return manager?.dealership || null;
  }
  return null;
};

/**
 * Check if user can access resource
 * @param {string} role - User role
 * @param {number} userId - User ID
 * @param {Object} resource - Resource object (order, customer, etc.)
 * @param {string} resourceType - Type of resource ('order', 'customer')
 * @returns {boolean} Can access
 */
export const canAccessResource = (role, userId, resource, resourceType) => {
  if (role === 'Admin') {
    return true; // Admin can access everything
  }

  if (resourceType === 'order') {
    if (role === 'Manager') {
      // Manager can access orders in their dealership
      const userDealership = getUserDealership(userId, role);
      return resource.dealership === userDealership;
    } else if (role === 'Staff') {
      // Staff can only access their own orders
      return resource.staffId === userId;
    }
  }

  if (resourceType === 'customer') {
    if (role === 'Manager') {
      // Manager can access customers in their dealership
      const userDealership = getUserDealership(userId, role);
      return resource.dealership === userDealership;
    } else if (role === 'Staff') {
      // Staff can only access customers they manage (linked through orders)
      const staffOrders = mockOrders.filter(order => order.staffId === userId);
      const customerIds = [...new Set(staffOrders.map(order => order.customerId))];
      return customerIds.includes(resource.id);
    }
  }

  return false;
};

