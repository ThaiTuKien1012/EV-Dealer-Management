// Dealerships Service
// Handles all dealership-related data operations

import { mockDealerships } from '../data/mockData';

/**
 * Fetch all dealerships
 * @returns {Promise<Array>} List of dealerships
 */
export const fetchDealerships = async () => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return Promise.resolve([...mockDealerships]);
};

/**
 * Get dealership by ID
 * @param {number} id - Dealership ID
 * @returns {Promise<Object|null>} Dealership object or null
 */
export const getDealershipById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const dealership = mockDealerships.find(d => d.id === id);
  return Promise.resolve(dealership || null);
};

/**
 * Create a new dealership
 * @param {Object} dealershipData - Dealership data
 * @returns {Promise<Object>} Created dealership
 */
export const createDealership = async (dealershipData) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const newDealership = {
    ...dealershipData,
    id: Math.max(...mockDealerships.map(d => d.id), 0) + 1,
    status: dealershipData.status || 'active',
  };
  mockDealerships.push(newDealership);
  return Promise.resolve(newDealership);
};

/**
 * Update a dealership
 * @param {number} id - Dealership ID
 * @param {Object} updates - Dealership updates
 * @returns {Promise<Object|null>} Updated dealership or null
 */
export const updateDealership = async (id, updates) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const index = mockDealerships.findIndex(d => d.id === id);
  if (index !== -1) {
    mockDealerships[index] = { ...mockDealerships[index], ...updates };
    return Promise.resolve(mockDealerships[index]);
  }
  return Promise.resolve(null);
};

/**
 * Delete a dealership
 * @param {number} id - Dealership ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteDealership = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const index = mockDealerships.findIndex(d => d.id === id);
  if (index !== -1) {
    mockDealerships.splice(index, 1);
    return Promise.resolve(true);
  }
  return Promise.resolve(false);
};

