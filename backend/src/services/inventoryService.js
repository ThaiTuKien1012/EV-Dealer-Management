import Inventory from '../models/Inventory.js';
import { ORDER_STATUS } from '../utils/constants.js';

/**
 * Check if there's enough stock for a vehicle variant
 * @param {string} dealershipId
 * @param {string} vehicleVariantId
 * @param {number} quantity
 * @returns {Promise<{available: boolean, stockOnHand: number}>}
 */
export const checkStock = async (dealershipId, vehicleVariantId, quantity) => {
  const inventory = await Inventory.findOne({
    dealership: dealershipId,
    vehicleVariant: vehicleVariantId,
  });

  if (!inventory) {
    return { available: false, stockOnHand: 0 };
  }

  const availableStock = inventory.stockOnHand - inventory.stockReserved;
  return {
    available: availableStock >= quantity,
    stockOnHand: inventory.stockOnHand,
    stockReserved: inventory.stockReserved,
    availableStock,
  };
};

/**
 * Reserve stock for an order
 * @param {string} dealershipId
 * @param {string} vehicleVariantId
 * @param {number} quantity
 */
export const reserveStock = async (dealershipId, vehicleVariantId, quantity) => {
  const inventory = await Inventory.findOneAndUpdate(
    {
      dealership: dealershipId,
      vehicleVariant: vehicleVariantId,
    },
    {
      $inc: { stockReserved: quantity },
    },
    { new: true, upsert: true }
  );

  return inventory;
};

/**
 * Release reserved stock (when order is cancelled)
 * @param {string} dealershipId
 * @param {string} vehicleVariantId
 * @param {number} quantity
 */
export const releaseStock = async (dealershipId, vehicleVariantId, quantity) => {
  const inventory = await Inventory.findOneAndUpdate(
    {
      dealership: dealershipId,
      vehicleVariant: vehicleVariantId,
    },
    {
      $inc: { stockReserved: -quantity },
    },
    { new: true }
  );

  if (inventory && inventory.stockReserved < 0) {
    // Should not happen, but fix it
    inventory.stockReserved = 0;
    await inventory.save();
  }

  return inventory;
};

/**
 * Deduct stock when order is approved
 * @param {string} dealershipId
 * @param {string} vehicleVariantId
 * @param {number} quantity
 */
export const deductStock = async (dealershipId, vehicleVariantId, quantity) => {
  const inventory = await Inventory.findOneAndUpdate(
    {
      dealership: dealershipId,
      vehicleVariant: vehicleVariantId,
    },
    {
      $inc: {
        stockOnHand: -quantity,
        stockReserved: -quantity,
      },
    },
    { new: true }
  );

  if (inventory && inventory.stockOnHand < 0) {
    inventory.stockOnHand = 0;
    await inventory.save();
  }

  if (inventory && inventory.stockReserved < 0) {
    inventory.stockReserved = 0;
    await inventory.save();
  }

  return inventory;
};

/**
 * Update inventory manually (for admin)
 * @param {string} dealershipId
 * @param {string} vehicleVariantId
 * @param {number} stockOnHand
 * @param {number} stockReserved
 * @param {number} stockInTransit
 */
export const updateInventory = async (dealershipId, vehicleVariantId, stockOnHand, stockReserved, stockInTransit) => {
  const inventory = await Inventory.findOneAndUpdate(
    {
      dealership: dealershipId,
      vehicleVariant: vehicleVariantId,
    },
    {
      stockOnHand: stockOnHand || 0,
      stockReserved: stockReserved || 0,
      stockInTransit: stockInTransit || 0,
    },
    { new: true, upsert: true }
  );

  return inventory;
};

/**
 * Get inventory for a dealership
 * @param {string} dealershipId
 * @param {string} vehicleVariantId
 */
export const getInventory = async (dealershipId, vehicleVariantId = null) => {
  const query = { dealership: dealershipId };
  if (vehicleVariantId) {
    query.vehicleVariant = vehicleVariantId;
  }

  return await Inventory.find(query)
    .populate('vehicleVariant', 'variantName model priceRetail priceWholesale')
    .populate('dealership', 'name code');
};

