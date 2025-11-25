import Contract from '../models/Contract.js';
import Order from '../models/Order.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, CONTRACT_STATUS, ORDER_STATUS } from '../utils/constants.js';

/**
 * Generate unique contract code
 */
const generateContractCode = async () => {
  const count = await Contract.countDocuments();
  const code = `CON${String(count + 1).padStart(6, '0')}`;
  const exists = await Contract.findOne({ contractCode: code });
  if (exists) {
    return generateContractCode();
  }
  return code;
};

/**
 * Get all contracts
 * GET /api/contracts
 */
export const getContracts = async (req, res) => {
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

    const [contracts, total] = await Promise.all([
      Contract.find(query)
        .populate({
          path: 'order',
          populate: [
            { path: 'customer', select: 'fullName phone email' },
            { path: 'dealership', select: 'name code' },
            { path: 'salesStaff', select: 'name email' },
          ],
        })
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Contract.countDocuments(query),
    ]);

    return sendSuccess(res, contracts, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch contracts', [error.message]);
  }
};

/**
 * Get contract by ID
 * GET /api/contracts/:id
 */
export const getContractById = async (req, res) => {
  try {
    const { id } = req.params;

    const contract = await Contract.findById(id).populate({
      path: 'order',
      populate: [
        { path: 'customer', select: 'fullName phone email address' },
        { path: 'dealership', select: 'name code address phone' },
        { path: 'salesStaff', select: 'name email' },
        { path: 'items.vehicleVariant', select: 'variantName priceRetail' },
      ],
    });

    if (!contract) {
      return sendError(res, 404, 'Contract not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (contract.order.dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (contract.order.salesStaff._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, contract);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch contract', [error.message]);
  }
};

/**
 * Create contract
 * POST /api/contracts
 */
export const createContract = async (req, res) => {
  try {
    const { order, signDate, fileUrl, notes } = req.body;

    if (!order) {
      return sendError(res, 400, 'Order is required');
    }

    // Verify order exists and is approved
    const orderDoc = await Order.findById(order);
    if (!orderDoc) {
      return sendError(res, 404, 'Order not found');
    }

    if (orderDoc.status !== ORDER_STATUS.APPROVED) {
      return sendError(res, 400, 'Contract can only be created for approved orders');
    }

    // Check if contract already exists for this order
    const existingContract = await Contract.findOne({ order });
    if (existingContract) {
      return sendError(res, 409, 'Contract already exists for this order');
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

    const contractCode = await generateContractCode();

    const contract = new Contract({
      contractCode,
      order,
      signDate: signDate ? new Date(signDate) : null,
      status: CONTRACT_STATUS.DRAFT,
      fileUrl,
      notes,
    });

    await contract.save();

    const populatedContract = await Contract.findById(contract._id).populate({
      path: 'order',
      populate: [
        { path: 'customer', select: 'fullName phone email' },
        { path: 'dealership', select: 'name code' },
        { path: 'salesStaff', select: 'name email' },
      ],
    });

    return sendSuccess(res, populatedContract, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create contract', [error.message]);
  }
};

/**
 * Update contract
 * PATCH /api/contracts/:id
 */
export const updateContract = async (req, res) => {
  try {
    const { id } = req.params;
    const { signDate, status, fileUrl, notes } = req.body;

    const contract = await Contract.findById(id).populate('order');

    if (!contract) {
      return sendError(res, 404, 'Contract not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (contract.order.dealership.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (contract.order.salesStaff.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    if (signDate !== undefined) contract.signDate = signDate ? new Date(signDate) : null;
    if (status) contract.status = status;
    if (fileUrl !== undefined) contract.fileUrl = fileUrl;
    if (notes !== undefined) contract.notes = notes;

    await contract.save();

    const populatedContract = await Contract.findById(contract._id).populate({
      path: 'order',
      populate: [
        { path: 'customer', select: 'fullName phone email' },
        { path: 'dealership', select: 'name code' },
        { path: 'salesStaff', select: 'name email' },
      ],
    });

    return sendSuccess(res, populatedContract);
  } catch (error) {
    return sendError(res, 500, 'Failed to update contract', [error.message]);
  }
};

