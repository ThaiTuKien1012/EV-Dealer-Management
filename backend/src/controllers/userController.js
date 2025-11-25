import bcrypt from 'bcrypt';
import User from '../models/User.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, USER_STATUS } from '../utils/constants.js';

/**
 * Get all users with role-based filtering
 * GET /api/users
 */
export const getUsers = async (req, res) => {
  try {
    const { role, dealership, status, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.MANAGER) {
      // Manager can only see staff in their dealership
      query.dealership = req.user.dealership;
      if (role) query.role = role;
    } else if (req.user.role === USER_ROLES.STAFF) {
      // Staff can only see themselves
      query._id = req.user.id;
    } else if (req.user.role === USER_ROLES.ADMIN) {
      // Admin can see all, apply filters if provided
      if (role) query.role = role;
      if (dealership) query.dealership = dealership;
    }

    if (status) {
      query.status = status;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [users, total] = await Promise.all([
      User.find(query)
        .select('-passwordHash')
        .populate('dealership', 'name code')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      User.countDocuments(query),
    ]);

    return sendSuccess(res, users, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch users', [error.message]);
  }
};

/**
 * Get user by ID
 * GET /api/users/:id
 */
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id).select('-passwordHash').populate('dealership', 'name code address phone region');

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (user.dealership?.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (user._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, user);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch user', [error.message]);
  }
};

/**
 * Create new user (Admin only)
 * POST /api/users
 */
export const createUser = async (req, res) => {
  try {
    const { name, email, password, role, dealership, status } = req.body;

    if (!name || !email || !password || !role) {
      return sendError(res, 400, 'Name, email, password, and role are required');
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return sendError(res, 409, 'Email already exists');
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email: email.toLowerCase(),
      passwordHash,
      role,
      dealership: dealership || null,
      status: status || USER_STATUS.ACTIVE,
    });

    await user.save();

    const userData = await User.findById(user._id).select('-passwordHash').populate('dealership', 'name code');

    return sendSuccess(res, userData, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create user', [error.message]);
  }
};

/**
 * Update user
 * PATCH /api/users/:id
 */
export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, role, dealership, status, password } = req.body;

    const user = await User.findById(id);

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (user.dealership?.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
      // Manager cannot change role or dealership
      delete req.body.role;
      delete req.body.dealership;
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (user._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
      // Staff can only update their own name
      delete req.body.role;
      delete req.body.dealership;
      delete req.body.status;
    }

    // Update fields
    if (name) user.name = name;
    if (email && email !== user.email) {
      const existingUser = await User.findOne({ email: email.toLowerCase() });
      if (existingUser) {
        return sendError(res, 409, 'Email already exists');
      }
      user.email = email.toLowerCase();
    }
    if (role && req.user.role === USER_ROLES.ADMIN) user.role = role;
    if (dealership !== undefined && req.user.role === USER_ROLES.ADMIN) {
      user.dealership = dealership || null;
    }
    if (status && req.user.role === USER_ROLES.ADMIN) user.status = status;
    if (password) {
      user.passwordHash = await bcrypt.hash(password, 10);
    }

    await user.save();

    const userData = await User.findById(user._id).select('-passwordHash').populate('dealership', 'name code');

    return sendSuccess(res, userData);
  } catch (error) {
    return sendError(res, 500, 'Failed to update user', [error.message]);
  }
};

/**
 * Delete user (soft delete by setting status to INACTIVE)
 * DELETE /api/users/:id
 */
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    // Only admin can delete
    if (req.user.role !== USER_ROLES.ADMIN) {
      return sendError(res, 403, 'Access denied');
    }

    // Soft delete
    user.status = USER_STATUS.INACTIVE;
    await user.save();

    return sendSuccess(res, { message: 'User deactivated successfully' });
  } catch (error) {
    return sendError(res, 500, 'Failed to delete user', [error.message]);
  }
};

