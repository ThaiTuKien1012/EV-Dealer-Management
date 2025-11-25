// Promotions Service
// Handles all promotion-related data operations

import { mockPromotions } from '../data/mockData';

/**
 * Fetch all promotions
 * @param {Object} filters - Optional filters (status, dealership)
 * @returns {Promise<Array>} List of promotions
 */
export const fetchPromotions = async (filters = {}) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  let promotions = [...mockPromotions];

  if (filters.status) {
    promotions = promotions.filter(p => p.status.toLowerCase() === filters.status.toLowerCase());
  }

  if (filters.dealership && filters.dealership !== 'All') {
    promotions = promotions.filter(p => p.dealership === filters.dealership || p.dealership === 'All');
  }

  return Promise.resolve(promotions);
};

/**
 * Get promotion by ID
 * @param {number} id - Promotion ID
 * @returns {Promise<Object|null>} Promotion object or null
 */
export const getPromotionById = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 100));
  const promotion = mockPromotions.find(p => p.id === id);
  return Promise.resolve(promotion || null);
};

/**
 * Create a new promotion
 * @param {Object} promotionData - Promotion data
 * @returns {Promise<Object>} Created promotion
 */
export const createPromotion = async (promotionData) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const newPromotion = {
    ...promotionData,
    id: Math.max(...mockPromotions.map(p => p.id), 0) + 1,
    status: promotionData.status || 'Active',
  };
  mockPromotions.push(newPromotion);
  return Promise.resolve(newPromotion);
};

/**
 * Update a promotion
 * @param {number} id - Promotion ID
 * @param {Object} updates - Promotion updates
 * @returns {Promise<Object|null>} Updated promotion or null
 */
export const updatePromotion = async (id, updates) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const index = mockPromotions.findIndex(p => p.id === id);
  if (index !== -1) {
    mockPromotions[index] = { ...mockPromotions[index], ...updates };
    return Promise.resolve(mockPromotions[index]);
  }
  return Promise.resolve(null);
};

/**
 * Delete a promotion
 * @param {number} id - Promotion ID
 * @returns {Promise<boolean>} Success status
 */
export const deletePromotion = async (id) => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const index = mockPromotions.findIndex(p => p.id === id);
  if (index !== -1) {
    mockPromotions.splice(index, 1);
    return Promise.resolve(true);
  }
  return Promise.resolve(false);
};

