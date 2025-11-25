import Dealership from '../models/Dealership.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES } from '../utils/constants.js';

/**
 * Get all dealerships
 * GET /api/dealerships
 */
export const getDealerships = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};

    // Manager can only see their own dealership
    if (req.user.role === USER_ROLES.MANAGER) {
      query._id = req.user.dealership;
    }

    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [dealerships, total] = await Promise.all([
      Dealership.find(query).skip(skip).limit(parseInt(limit)).sort({ createdAt: -1 }),
      Dealership.countDocuments(query),
    ]);

    return sendSuccess(res, dealerships, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch dealerships', [error.message]);
  }
};

/**
 * Get dealership by ID
 * GET /api/dealerships/:id
 */
export const getDealershipById = async (req, res) => {
  try {
    const { id } = req.params;

    const dealership = await Dealership.findById(id);

    if (!dealership) {
      return sendError(res, 404, 'Dealership not found');
    }

    // Manager can only see their own dealership
    if (req.user.role === USER_ROLES.MANAGER) {
      if (dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, dealership);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch dealership', [error.message]);
  }
};

/**
 * Create dealership (Admin only)
 * POST /api/dealerships
 */
export const createDealership = async (req, res) => {
  try {
    const { name, code, address, phone, region, status } = req.body;

    if (!name || !code) {
      return sendError(res, 400, 'Name and code are required');
    }

    // Check if code already exists
    const existingDealership = await Dealership.findOne({ code: code.toUpperCase() });
    if (existingDealership) {
      return sendError(res, 409, 'Dealership code already exists');
    }

    const dealership = new Dealership({
      name,
      code: code.toUpperCase(),
      address,
      phone,
      region,
      status: status || 'ACTIVE',
    });

    await dealership.save();

    return sendSuccess(res, dealership, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create dealership', [error.message]);
  }
};

/**
 * Update dealership
 * PATCH /api/dealerships/:id
 */
export const updateDealership = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, code, address, phone, region, status } = req.body;

    const dealership = await Dealership.findById(id);

    if (!dealership) {
      return sendError(res, 404, 'Dealership not found');
    }

    // Manager can only update their own dealership (limited fields)
    if (req.user.role === USER_ROLES.MANAGER) {
      if (dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
      // Manager cannot change code or status
      delete req.body.code;
      delete req.body.status;
    }

    // Update fields
    if (name) dealership.name = name;
    if (code && req.user.role === USER_ROLES.ADMIN) {
      const existingDealership = await Dealership.findOne({ code: code.toUpperCase() });
      if (existingDealership && existingDealership._id.toString() !== id) {
        return sendError(res, 409, 'Dealership code already exists');
      }
      dealership.code = code.toUpperCase();
    }
    if (address !== undefined) dealership.address = address;
    if (phone !== undefined) dealership.phone = phone;
    if (region !== undefined) dealership.region = region;
    if (status && req.user.role === USER_ROLES.ADMIN) dealership.status = status;

    await dealership.save();

    return sendSuccess(res, dealership);
  } catch (error) {
    return sendError(res, 500, 'Failed to update dealership', [error.message]);
  }
};

