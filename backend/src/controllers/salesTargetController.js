import SalesTarget from '../models/SalesTarget.js';
import Order from '../models/Order.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, SALES_TARGET_TYPE, ORDER_STATUS } from '../utils/constants.js';

/**
 * Get all sales targets
 * GET /api/sales-targets
 */
export const getSalesTargets = async (req, res) => {
  try {
    const { targetType, dealership, staff, month, year, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.MANAGER) {
      query.dealership = req.user.dealership;
      query.targetType = SALES_TARGET_TYPE.DEALERSHIP;
    } else if (req.user.role === USER_ROLES.STAFF) {
      query.staff = req.user.id;
      query.targetType = SALES_TARGET_TYPE.STAFF;
    }

    if (targetType) query.targetType = targetType;
    if (dealership && req.user.role === USER_ROLES.ADMIN) query.dealership = dealership;
    if (staff && (req.user.role === USER_ROLES.ADMIN || req.user.role === USER_ROLES.MANAGER)) {
      query.staff = staff;
    }
    if (month) query.month = parseInt(month);
    if (year) query.year = parseInt(year);

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [targets, total] = await Promise.all([
      SalesTarget.find(query)
        .populate('dealership', 'name code')
        .populate('staff', 'name email')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ year: -1, month: -1 }),
      SalesTarget.countDocuments(query),
    ]);

    return sendSuccess(res, targets, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch sales targets', [error.message]);
  }
};

/**
 * Get sales target by ID
 * GET /api/sales-targets/:id
 */
export const getSalesTargetById = async (req, res) => {
  try {
    const { id } = req.params;

    const target = await SalesTarget.findById(id)
      .populate('dealership', 'name code')
      .populate('staff', 'name email');

    if (!target) {
      return sendError(res, 404, 'Sales target not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (target.dealership?._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (target.staff?._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, target);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch sales target', [error.message]);
  }
};

/**
 * Create sales target
 * POST /api/sales-targets
 */
export const createSalesTarget = async (req, res) => {
  try {
    const { targetType, dealership, staff, month, year, targetUnits, targetRevenue } = req.body;

    if (!targetType || !month || !year || targetUnits === undefined || targetRevenue === undefined) {
      return sendError(res, 400, 'Target type, month, year, target units, and target revenue are required');
    }

    if (targetType === SALES_TARGET_TYPE.DEALERSHIP && !dealership) {
      return sendError(res, 400, 'Dealership is required for dealership target');
    }

    if (targetType === SALES_TARGET_TYPE.STAFF && !staff) {
      return sendError(res, 400, 'Staff is required for staff target');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (targetType !== SALES_TARGET_TYPE.DEALERSHIP || dealership !== req.user.dealership) {
        return sendError(res, 403, 'Manager can only create targets for their dealership');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      return sendError(res, 403, 'Staff cannot create sales targets');
    }

    // Check if target already exists
    const existingQuery = {
      targetType,
      month: parseInt(month),
      year: parseInt(year),
    };
    if (targetType === SALES_TARGET_TYPE.DEALERSHIP) {
      existingQuery.dealership = dealership;
    } else {
      existingQuery.staff = staff;
    }

    const existing = await SalesTarget.findOne(existingQuery);
    if (existing) {
      return sendError(res, 409, 'Sales target already exists for this period');
    }

    const target = new SalesTarget({
      targetType,
      dealership: targetType === SALES_TARGET_TYPE.DEALERSHIP ? dealership : null,
      staff: targetType === SALES_TARGET_TYPE.STAFF ? staff : null,
      month: parseInt(month),
      year: parseInt(year),
      targetUnits: parseFloat(targetUnits),
      targetRevenue: parseFloat(targetRevenue),
      achievedUnits: 0,
      achievedRevenue: 0,
    });

    await target.save();

    // Calculate achieved values
    await updateAchievedValues(target);

    const populatedTarget = await SalesTarget.findById(target._id)
      .populate('dealership', 'name code')
      .populate('staff', 'name email');

    return sendSuccess(res, populatedTarget, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create sales target', [error.message]);
  }
};

/**
 * Update sales target
 * PATCH /api/sales-targets/:id
 */
export const updateSalesTarget = async (req, res) => {
  try {
    const { id } = req.params;
    const { targetUnits, targetRevenue } = req.body;

    const target = await SalesTarget.findById(id);

    if (!target) {
      return sendError(res, 404, 'Sales target not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (target.dealership?.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      return sendError(res, 403, 'Staff cannot update sales targets');
    }

    if (targetUnits !== undefined) target.targetUnits = parseFloat(targetUnits);
    if (targetRevenue !== undefined) target.targetRevenue = parseFloat(targetRevenue);

    await target.save();

    // Recalculate achieved values
    await updateAchievedValues(target);

    const populatedTarget = await SalesTarget.findById(target._id)
      .populate('dealership', 'name code')
      .populate('staff', 'name email');

    return sendSuccess(res, populatedTarget);
  } catch (error) {
    return sendError(res, 500, 'Failed to update sales target', [error.message]);
  }
};

/**
 * Helper function to update achieved values based on orders
 */
const updateAchievedValues = async (target) => {
  const startDate = new Date(target.year, target.month - 1, 1);
  const endDate = new Date(target.year, target.month, 0, 23, 59, 59);

  let query = {
    status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] },
    createdAt: {
      $gte: startDate,
      $lte: endDate,
    },
  };

  if (target.targetType === SALES_TARGET_TYPE.DEALERSHIP) {
    query.dealership = target.dealership;
  } else {
    query.salesStaff = target.staff;
  }

  const orders = await Order.find(query);

  let achievedUnits = 0;
  let achievedRevenue = 0;

  for (const order of orders) {
    achievedUnits += order.items.reduce((sum, item) => sum + item.quantity, 0);
    achievedRevenue += order.totalAmount;
  }

  target.achievedUnits = achievedUnits;
  target.achievedRevenue = achievedRevenue;
  await target.save();
};

