// Validation Utilities

import { VEHICLE_RULES, ORDER_RULES, CUSTOMER_RULES } from './businessRules';

// Vehicle Validation
export const validateVehicle = (vehicle, existingVehicles = []) => {
  const errors = [];
  
  // Required fields
  for (const field of VEHICLE_RULES.VALIDATION.REQUIRED_FIELDS) {
    if (!vehicle[field]) {
      errors.push(`${field} is required`);
    }
  }
  
  // Price validation
  if (vehicle.price !== undefined) {
    if (vehicle.price <= VEHICLE_RULES.VALIDATION.PRICE_MIN) {
      errors.push(`Price must be greater than $${VEHICLE_RULES.VALIDATION.PRICE_MIN}`);
    }
  }
  
  // Model uniqueness
  if (VEHICLE_RULES.VALIDATION.MODEL_UNIQUE && vehicle.model) {
    const duplicate = existingVehicles.find(
      v => v.id !== vehicle.id && 
      v.model.toLowerCase() === vehicle.model.toLowerCase() &&
      v.variant === vehicle.variant
    );
    if (duplicate) {
      errors.push('Model and variant combination already exists');
    }
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
};

// Order Validation
export const validateOrder = (order, customer, vehicle, inventory) => {
  const errors = [];
  
  // Customer verification
  if (ORDER_RULES.VALIDATION.CUSTOMER_VERIFIED_REQUIRED && customer) {
    if (!customer.verified) {
      errors.push('Customer must be verified before creating order');
    }
  }
  
  // Quantity validation
  if (order.qty !== undefined) {
    if (order.qty < ORDER_RULES.VALIDATION.MIN_QUANTITY) {
      errors.push(`Minimum quantity is ${ORDER_RULES.VALIDATION.MIN_QUANTITY}`);
    }
    if (order.qty > ORDER_RULES.VALIDATION.MAX_QUANTITY) {
      errors.push(`Maximum quantity is ${ORDER_RULES.VALIDATION.MAX_QUANTITY}`);
    }
  }
  
  // Inventory check
  if (vehicle && inventory) {
    const vehicleInventory = inventory.find(inv => inv.vehicleId === vehicle.id);
    if (vehicleInventory) {
      if (order.qty > vehicleInventory.available) {
        errors.push(`Insufficient inventory. Available: ${vehicleInventory.available}`);
      }
    }
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
};

// Customer Validation
export const validateCustomer = (customer, existingCustomers = []) => {
  const errors = [];
  
  // Required fields
  if (!customer.name) errors.push('Name is required');
  if (!customer.email) errors.push('Email is required');
  if (!customer.phone) errors.push('Phone is required');
  
  // Email uniqueness
  if (CUSTOMER_RULES.VALIDATION.UNIQUE_EMAIL && customer.email) {
    const duplicate = existingCustomers.find(
      c => c.id !== customer.id && 
      c.email.toLowerCase() === customer.email.toLowerCase()
    );
    if (duplicate) {
      errors.push('Email already exists');
    }
  }
  
  // Email format
  if (customer.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customer.email)) {
      errors.push('Invalid email format');
    }
  }
  
  // Phone format (basic validation)
  if (customer.phone) {
    const phoneRegex = /^[0-9+\-\s()]+$/;
    if (!phoneRegex.test(customer.phone)) {
      errors.push('Invalid phone format');
    }
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
};

