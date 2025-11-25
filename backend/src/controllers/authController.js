import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import User from '../models/User.js';
import { sendSuccess, sendError } from '../utils/response.js';

/**
 * Login user
 * POST /api/auth/login
 */
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 400, 'Email and password are required');
    }

    // Find user by email
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return sendError(res, 401, 'Invalid email or password');
    }

    // Check if user is active
    if (user.status !== 'ACTIVE') {
      return sendError(res, 401, 'User account is inactive');
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

    if (!isPasswordValid) {
      return sendError(res, 401, 'Invalid email or password');
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: user._id.toString(), role: user.role },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn }
    );

    // Return user data (without password)
    const userData = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      dealership: user.dealership,
      status: user.status,
    };

    return sendSuccess(res, {
      token,
      user: userData,
    });
  } catch (error) {
    return sendError(res, 500, 'Login failed', [error.message]);
  }
};

/**
 * Get current user info
 * GET /api/auth/me
 */
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select('-passwordHash')
      .populate('dealership', 'name code address phone region');

    if (!user) {
      return sendError(res, 404, 'User not found');
    }

    return sendSuccess(res, user);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch user', [error.message]);
  }
};

