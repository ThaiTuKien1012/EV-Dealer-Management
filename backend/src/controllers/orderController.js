import Order from '../models/Order.js';
import VehicleVariant from '../models/VehicleVariant.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, ORDER_STATUS } from '../utils/constants.js';
import * as inventoryService from '../services/inventoryService.js';

/**
 * Generate unique order code
 */
const generateOrderCode = async () => {
  const count = await Order.countDocuments();
  const code = `ORD${String(count + 1).padStart(6, '0')}`;
  const exists = await Order.findOne({ orderCode: code });
  if (exists) {
    return generateOrderCode();
  }
  return code;
};

/**
 * Get all orders with role-based filtering
 * GET /api/orders
 */
export const getOrders = async (req, res) => {
  try {
    const { status, fromDate, toDate, dealershipId, staffId, customerId, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.ADMIN) {
      if (dealershipId) query.dealership = dealershipId;
      if (staffId) query.salesStaff = staffId;
    } else if (req.user.role === USER_ROLES.MANAGER) {
      query.dealership = req.user.dealership;
      if (staffId) query.salesStaff = staffId;
    } else if (req.user.role === USER_ROLES.STAFF) {
      query.salesStaff = req.user.id;
    }

    if (status) query.status = status;
    if (customerId) query.customer = customerId;
    if (fromDate || toDate) {
      query.createdAt = {};
      if (fromDate) query.createdAt.$gte = new Date(fromDate);
      if (toDate) query.createdAt.$lte = new Date(toDate);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [orders, total] = await Promise.all([
      Order.find(query)
        .populate('customer', 'fullName phone email')
        .populate('dealership', 'name code')
        .populate('salesStaff', 'name email')
        .populate('items.vehicleVariant', 'variantName priceRetail priceWholesale')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Order.countDocuments(query),
    ]);

    return sendSuccess(res, orders, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch orders', [error.message]);
  }
};

/**
 * Get order by ID
 * GET /api/orders/:id
 */
export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await Order.findById(id)
      .populate('customer', 'fullName phone email address')
      .populate('dealership', 'name code address phone')
      .populate('salesStaff', 'name email role')
      .populate('items.vehicleVariant', 'variantName model batteryCapacity rangeKm priceRetail priceWholesale');

    if (!order) {
      return sendError(res, 404, 'Order not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (order.dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (order.salesStaff._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, order);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch order', [error.message]);
  }
};

/**
 * Create order
 * POST /api/orders
 */
export const createOrder = async (req, res) => {
  try {
    const { customer, items, dealership, salesStaff, discount } = req.body;

    if (!customer || !items || !Array.isArray(items) || items.length === 0) {
      return sendError(res, 400, 'Customer and items are required');
    }

    // Determine dealership and sales staff
    let orderDealership = dealership;
    let orderSalesStaff = salesStaff;

    if (req.user.role === USER_ROLES.MANAGER || req.user.role === USER_ROLES.STAFF) {
      orderDealership = req.user.dealership;
    }

    if (req.user.role === USER_ROLES.STAFF) {
      orderSalesStaff = req.user.id;
    }

    if (!orderDealership || !orderSalesStaff) {
      return sendError(res, 400, 'Dealership and sales staff are required');
    }

    // Validate and calculate items
    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      const { vehicleVariant: variantId, quantity } = item;

      if (!variantId || !quantity || quantity <= 0) {
        return sendError(res, 400, 'Each item must have vehicleVariant and quantity > 0');
      }

      // Get variant details
      const variant = await VehicleVariant.findById(variantId);
      if (!variant) {
        return sendError(res, 404, `Vehicle variant ${variantId} not found`);
      }

      // Check inventory
      const stockCheck = await inventoryService.checkStock(orderDealership, variantId, quantity);
      if (!stockCheck.available) {
        return sendError(res, 400, `Insufficient stock for variant ${variant.variantName}. Available: ${stockCheck.availableStock}`);
      }

      const unitPrice = variant.priceRetail;
      const subtotal = unitPrice * quantity;
      totalAmount += subtotal;

      orderItems.push({
        vehicleVariant: variantId,
        quantity,
        unitPrice,
        subtotal,
      });
    }

    // Apply discount
    const discountAmount = discount || 0;
    totalAmount = Math.max(0, totalAmount - discountAmount);

    // Generate order code
    const orderCode = await generateOrderCode();

    // Create order
    const order = new Order({
      orderCode,
      customer,
      dealership: orderDealership,
      salesStaff: orderSalesStaff,
      status: ORDER_STATUS.DRAFT,
      items: orderItems,
      discount: discountAmount,
      totalAmount,
    });

    await order.save();

    // Reserve stock for each item
    for (const item of orderItems) {
      await inventoryService.reserveStock(orderDealership, item.vehicleVariant, item.quantity);
    }

    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'fullName phone email')
      .populate('dealership', 'name code')
      .populate('salesStaff', 'name email')
      .populate('items.vehicleVariant', 'variantName priceRetail');

    return sendSuccess(res, populatedOrder, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create order', [error.message]);
  }
};

/**
 * Update order
 * PATCH /api/orders/:id
 */
export const updateOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, items, discount } = req.body;

    const order = await Order.findById(id);

    if (!order) {
      return sendError(res, 404, 'Order not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (order.dealership.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (order.salesStaff.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    const oldStatus = order.status;

    // Update status
    if (status && status !== oldStatus) {
      // Validate status transition
      const validTransitions = {
        [ORDER_STATUS.DRAFT]: [ORDER_STATUS.PENDING, ORDER_STATUS.CANCELLED],
        [ORDER_STATUS.PENDING]: [ORDER_STATUS.APPROVED, ORDER_STATUS.CANCELLED],
        [ORDER_STATUS.APPROVED]: [ORDER_STATUS.DELIVERED, ORDER_STATUS.CANCELLED],
        [ORDER_STATUS.CANCELLED]: [],
        [ORDER_STATUS.DELIVERED]: [],
      };

      if (!validTransitions[oldStatus]?.includes(status)) {
        return sendError(res, 400, `Invalid status transition from ${oldStatus} to ${status}`);
      }

      order.status = status;

      // Handle status changes
      if (status === ORDER_STATUS.APPROVED && oldStatus !== ORDER_STATUS.APPROVED) {
        // Deduct stock
        for (const item of order.items) {
          await inventoryService.deductStock(order.dealership, item.vehicleVariant, item.quantity);
        }
      } else if (status === ORDER_STATUS.CANCELLED && oldStatus !== ORDER_STATUS.CANCELLED) {
        // Release reserved stock
        for (const item of order.items) {
          await inventoryService.releaseStock(order.dealership, item.vehicleVariant, item.quantity);
        }
      }
    }

    // Update items (only if status is DRAFT or PENDING)
    if (items && Array.isArray(items) && (order.status === ORDER_STATUS.DRAFT || order.status === ORDER_STATUS.PENDING)) {
      // Release old reserved stock
      for (const oldItem of order.items) {
        await inventoryService.releaseStock(order.dealership, oldItem.vehicleVariant, oldItem.quantity);
      }

      // Calculate new items
      const orderItems = [];
      let totalAmount = 0;

      for (const item of items) {
        const { vehicleVariant: variantId, quantity } = item;

        if (!variantId || !quantity || quantity <= 0) {
          return sendError(res, 400, 'Each item must have vehicleVariant and quantity > 0');
        }

        const variant = await VehicleVariant.findById(variantId);
        if (!variant) {
          return sendError(res, 404, `Vehicle variant ${variantId} not found`);
        }

        const stockCheck = await inventoryService.checkStock(order.dealership, variantId, quantity);
        if (!stockCheck.available) {
          return sendError(res, 400, `Insufficient stock for variant ${variant.variantName}`);
        }

        const unitPrice = variant.priceRetail;
        const subtotal = unitPrice * quantity;
        totalAmount += subtotal;

        orderItems.push({
          vehicleVariant: variantId,
          quantity,
          unitPrice,
          subtotal,
        });
      }

      // Reserve new stock
      for (const item of orderItems) {
        await inventoryService.reserveStock(order.dealership, item.vehicleVariant, item.quantity);
      }

      order.items = orderItems;
      order.totalAmount = Math.max(0, totalAmount - (discount || order.discount || 0));
    }

    // Update discount
    if (discount !== undefined) {
      order.discount = discount;
      // Recalculate total if items exist
      if (order.items.length > 0) {
        const itemsTotal = order.items.reduce((sum, item) => sum + item.subtotal, 0);
        order.totalAmount = Math.max(0, itemsTotal - discount);
      }
    }

    await order.save();

    const populatedOrder = await Order.findById(order._id)
      .populate('customer', 'fullName phone email')
      .populate('dealership', 'name code')
      .populate('salesStaff', 'name email')
      .populate('items.vehicleVariant', 'variantName priceRetail');

    return sendSuccess(res, populatedOrder);
  } catch (error) {
    return sendError(res, 500, 'Failed to update order', [error.message]);
  }
};

