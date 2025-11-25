import Delivery from '../models/Delivery.js';
import Order from '../models/Order.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, DELIVERY_STATUS, ORDER_STATUS } from '../utils/constants.js';

/**
 * Get all deliveries
 * GET /api/deliveries
 */
export const getDeliveries = async (req, res) => {
  try {
    const { order, status, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.MANAGER) {
      // Get orders from manager's dealership
      const orders = await Order.find({ dealership: req.user.dealership }).select('_id');
      const orderIds = orders.map((o) => o._id);
      query.order = { $in: orderIds };
    } else if (req.user.role === USER_ROLES.STAFF) {
      // Get orders from staff
      const orders = await Order.find({ salesStaff: req.user.id }).select('_id');
      const orderIds = orders.map((o) => o._id);
      query.order = { $in: orderIds };
    }

    if (order) query.order = order;
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [deliveries, total] = await Promise.all([
      Delivery.find(query)
        .populate({
          path: 'order',
          populate: [
            { path: 'customer', select: 'fullName phone email address' },
            { path: 'dealership', select: 'name code address' },
            { path: 'salesStaff', select: 'name email' },
          ],
        })
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Delivery.countDocuments(query),
    ]);

    return sendSuccess(res, deliveries, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch deliveries', [error.message]);
  }
};

/**
 * Get delivery by ID
 * GET /api/deliveries/:id
 */
export const getDeliveryById = async (req, res) => {
  try {
    const { id } = req.params;

    const delivery = await Delivery.findById(id).populate({
      path: 'order',
      populate: [
        { path: 'customer', select: 'fullName phone email address' },
        { path: 'dealership', select: 'name code address phone' },
        { path: 'salesStaff', select: 'name email' },
        { path: 'items.vehicleVariant', select: 'variantName' },
      ],
    });

    if (!delivery) {
      return sendError(res, 404, 'Delivery not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (delivery.order.dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (delivery.order.salesStaff._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, delivery);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch delivery', [error.message]);
  }
};

/**
 * Create delivery
 * POST /api/deliveries
 */
export const createDelivery = async (req, res) => {
  try {
    const { order, vinNumber, plannedDeliveryDate, shippingProvider, trackingNumber, notes } = req.body;

    if (!order || !plannedDeliveryDate) {
      return sendError(res, 400, 'Order and planned delivery date are required');
    }

    // Verify order exists and is approved
    const orderDoc = await Order.findById(order);
    if (!orderDoc) {
      return sendError(res, 404, 'Order not found');
    }

    if (orderDoc.status !== ORDER_STATUS.APPROVED) {
      return sendError(res, 400, 'Delivery can only be created for approved orders');
    }

    // Check if delivery already exists for this order
    const existingDelivery = await Delivery.findOne({ order });
    if (existingDelivery) {
      return sendError(res, 409, 'Delivery already exists for this order');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (orderDoc.dealership.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (orderDoc.salesStaff.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    const delivery = new Delivery({
      order,
      vinNumber,
      plannedDeliveryDate: new Date(plannedDeliveryDate),
      shippingProvider,
      trackingNumber,
      notes,
      status: DELIVERY_STATUS.PENDING,
    });

    await delivery.save();

    const populatedDelivery = await Delivery.findById(delivery._id).populate({
      path: 'order',
      populate: [
        { path: 'customer', select: 'fullName phone email' },
        { path: 'dealership', select: 'name code' },
        { path: 'salesStaff', select: 'name email' },
      ],
    });

    return sendSuccess(res, populatedDelivery, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create delivery', [error.message]);
  }
};

/**
 * Update delivery
 * PATCH /api/deliveries/:id
 */
export const updateDelivery = async (req, res) => {
  try {
    const { id } = req.params;
    const { vinNumber, plannedDeliveryDate, actualDeliveryDate, status, shippingProvider, trackingNumber, notes } = req.body;

    const delivery = await Delivery.findById(id).populate('order');

    if (!delivery) {
      return sendError(res, 404, 'Delivery not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (delivery.order.dealership.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (delivery.order.salesStaff.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    const oldStatus = delivery.status;

    if (vinNumber !== undefined) delivery.vinNumber = vinNumber;
    if (plannedDeliveryDate) delivery.plannedDeliveryDate = new Date(plannedDeliveryDate);
    if (actualDeliveryDate !== undefined) {
      delivery.actualDeliveryDate = actualDeliveryDate ? new Date(actualDeliveryDate) : null;
    }
    if (status) delivery.status = status;
    if (shippingProvider !== undefined) delivery.shippingProvider = shippingProvider;
    if (trackingNumber !== undefined) delivery.trackingNumber = trackingNumber;
    if (notes !== undefined) delivery.notes = notes;

    // If status changed to DELIVERED, update order status
    if (status === DELIVERY_STATUS.DELIVERED && oldStatus !== DELIVERY_STATUS.DELIVERED) {
      delivery.actualDeliveryDate = delivery.actualDeliveryDate || new Date();
      const order = await Order.findById(delivery.order._id);
      if (order && order.status !== ORDER_STATUS.DELIVERED) {
        order.status = ORDER_STATUS.DELIVERED;
        await order.save();
      }
    }

    await delivery.save();

    const populatedDelivery = await Delivery.findById(delivery._id).populate({
      path: 'order',
      populate: [
        { path: 'customer', select: 'fullName phone email' },
        { path: 'dealership', select: 'name code' },
        { path: 'salesStaff', select: 'name email' },
      ],
    });

    return sendSuccess(res, populatedDelivery);
  } catch (error) {
    return sendError(res, 500, 'Failed to update delivery', [error.message]);
  }
};

