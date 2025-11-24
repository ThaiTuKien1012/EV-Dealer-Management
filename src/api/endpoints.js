// API Endpoints constants
export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  
  // Vehicles
  VEHICLES: '/vehicles',
  VEHICLE_BY_ID: (id) => `/vehicles/${id}`,
  
  // Orders
  ORDERS: '/orders',
  ORDER_BY_ID: (id) => `/orders/${id}`,
  
  // Customers
  CUSTOMERS: '/customers',
  CUSTOMER_BY_ID: (id) => `/customers/${id}`,
  
  // Reports
  REPORTS_SALES: '/reports/sales',
  REPORTS_INVENTORY: '/reports/inventory',
  REPORTS_FORECAST: '/reports/forecast',
  REPORTS_DEBT: '/reports/debt',
  
  // Dealerships
  DEALERSHIPS: '/dealerships',
  DEALERSHIP_BY_ID: (id) => `/dealerships/${id}`,
  
  // Inventory
  INVENTORY: '/inventory',
  INVENTORY_BY_DEALERSHIP: (id) => `/inventory/dealership/${id}`,
};

