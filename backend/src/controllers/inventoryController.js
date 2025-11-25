import Inventory from '../models/Inventory.js';
import * as inventoryService from '../services/inventoryService.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES } from '../utils/constants.js';

/**
 * Get inventory
 * GET /api/inventory
 */
export const getInventory = async (req, res) => {
  try {
    const { dealershipId, vehicleVariantId } = req.query;

    // Role-based filtering
    let targetDealershipId = dealershipId;
    if (req.user.role === USER_ROLES.MANAGER || req.user.role === USER_ROLES.STAFF) {
      targetDealershipId = req.user.dealership;
    }

    if (!targetDealershipId) {
      return sendError(res, 400, 'Dealership ID is required');
    }

    const inventory = await inventoryService.getInventory(targetDealershipId, vehicleVariantId);

    return sendSuccess(res, inventory);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch inventory', [error.message]);
  }
};

/**
 * Update inventory (Admin only for manual updates)
 * PATCH /api/inventory/:id
 */
export const updateInventory = async (req, res) => {
  try {
    const { id } = req.params;
    const { stockOnHand, stockReserved, stockInTransit } = req.body;

    // Get inventory item by ID
    const inventoryItem = await Inventory.findById(id)
      .populate('dealership', '_id')
      .populate('vehicleVariant', '_id');

    if (!inventoryItem) {
      return sendError(res, 404, 'Inventory item not found');
    }

    // Only admin can manually update inventory
    if (req.user.role !== USER_ROLES.ADMIN) {
      return sendError(res, 403, 'Only admin can manually update inventory');
    }

    const updated = await inventoryService.updateInventory(
      inventoryItem.dealership._id,
      inventoryItem.vehicleVariant._id,
      stockOnHand,
      stockReserved,
      stockInTransit
    );

    const populated = await inventoryService.getInventory(updated.dealership, updated.vehicleVariant);

    return sendSuccess(res, populated[0] || updated);
  } catch (error) {
    return sendError(res, 500, 'Failed to update inventory', [error.message]);
  }
};

