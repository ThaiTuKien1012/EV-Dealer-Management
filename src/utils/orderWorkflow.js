// Order Workflow Management

import { ORDER_RULES, APPROVAL_RULES } from './businessRules';

// Order Status Transitions
export const ORDER_STATUS_TRANSITIONS = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['delivered', 'cancelled'],
  delivered: ['archived'],
  cancelled: [],
  archived: [],
};

// Check if status transition is allowed
export const canTransitionStatus = (currentStatus, newStatus, userRole) => {
  const allowedTransitions = ORDER_STATUS_TRANSITIONS[currentStatus] || [];
  
  if (!allowedTransitions.includes(newStatus)) {
    return {
      allowed: false,
      reason: `Cannot transition from ${currentStatus} to ${newStatus}`,
    };
  }
  
  // Check permissions
  if (newStatus === 'cancelled') {
    if (!ORDER_RULES.PERMISSIONS.CANCEL_ORDER.includes(userRole)) {
      return {
        allowed: false,
        reason: 'You do not have permission to cancel orders',
      };
    }
  }
  
  return { allowed: true };
};

// Auto-deduct inventory when order confirmed
export const processInventoryDeduction = (order, inventory) => {
  if (ORDER_RULES.INVENTORY_DEDUCT.AUTO_DEDUCT_ON === 'confirmed' && order.status === 'confirmed') {
    const vehicleInventory = inventory.find(inv => inv.vehicleId === order.vehicleId);
    if (vehicleInventory) {
      const newStock = vehicleInventory.available - order.qty;
      if (newStock < 0) {
        return {
          success: false,
          error: 'Insufficient inventory',
        };
      }
      return {
        success: true,
        newStock,
      };
    }
  }
  return { success: true };
};

// Restore inventory when order cancelled
export const restoreInventory = (order, inventory) => {
  if (ORDER_RULES.INVENTORY_DEDUCT.RESTORE_ON_CANCEL && order.status === 'cancelled') {
    const vehicleInventory = inventory.find(inv => inv.vehicleId === order.vehicleId);
    if (vehicleInventory) {
      return {
        success: true,
        restoredQty: order.qty,
        newStock: vehicleInventory.available + order.qty,
      };
    }
  }
  return { success: true };
};

// Check if order can be edited
export const canEditOrder = (order, userId, userRole) => {
  // Admin và Manager có thể edit bất kỳ order nào (trừ khi đã delivered)
  if (['Admin', 'Manager'].includes(userRole)) {
    if (order.status === 'delivered' || order.status === 'archived') {
      return {
        allowed: false,
        reason: 'Cannot edit delivered or archived orders',
      };
    }
    return { allowed: true };
  }
  
  // Staff chỉ có thể edit order của mình và chỉ khi pending
  if (order.staffId === userId) {
    if (order.status !== 'pending' && order.status !== 'draft') {
      return {
        allowed: false,
        reason: ORDER_RULES.PERMISSIONS.CAN_EDIT_AFTER_CONFIRM 
          ? 'Cannot edit confirmed orders' 
          : 'Can only edit pending orders',
      };
    }
    return { allowed: true };
  }
  
  return {
    allowed: false,
    reason: 'You can only edit your own orders',
  };
};

// Auto-archive old orders
export const shouldAutoArchive = (order) => {
  if (order.status !== 'delivered') return false;
  
  const deliveredDate = new Date(order.deliveredDate || order.date);
  const daysSinceDelivered = Math.floor(
    (new Date() - deliveredDate) / (1000 * 60 * 60 * 24)
  );
  
  return daysSinceDelivered >= ORDER_RULES.WORKFLOW.AUTO_ARCHIVE_DAYS;
};

