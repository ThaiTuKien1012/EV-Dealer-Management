import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { sendError } from '../utils/response.js';
import User from '../models/User.js';

/**
 * Middleware to verify JWT token and attach user to request
 */
export const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(res, 401, 'No token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    try {
      const decoded = jwt.verify(token, config.jwtSecret);
      
      // Fetch user from database to ensure they still exist and are active
      const user = await User.findById(decoded.id).select('-passwordHash');
      
      if (!user) {
        return sendError(res, 401, 'User not found');
      }

      if (user.status !== 'ACTIVE') {
        return sendError(res, 401, 'User account is inactive');
      }

      // Attach user info to request
      req.user = {
        id: user._id.toString(),
        role: user.role,
        dealership: user.dealership ? user.dealership.toString() : null,
        email: user.email,
        name: user.name,
      };

      next();
    } catch (error) {
      if (error.name === 'TokenExpiredError') {
        return sendError(res, 401, 'Token expired');
      }
      if (error.name === 'JsonWebTokenError') {
        return sendError(res, 401, 'Invalid token');
      }
      throw error;
    }
  } catch (error) {
    return sendError(res, 500, 'Authentication error', [error.message]);
  }
};

