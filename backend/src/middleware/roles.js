import { sendError } from '../utils/response.js';
import { USER_ROLES } from '../utils/constants.js';

/**
 * Middleware to check if user has required role(s)
 * @param {...string} roles - Allowed roles
 */
export const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendError(res, 401, 'Authentication required');
    }

    if (!roles.includes(req.user.role)) {
      return sendError(res, 403, 'Insufficient permissions');
    }

    next();
  };
};

/**
 * Middleware to check if user is ADMIN
 */
export const requireAdmin = requireRole(USER_ROLES.ADMIN);

/**
 * Middleware to check if user is MANAGER or ADMIN
 */
export const requireManager = requireRole(USER_ROLES.ADMIN, USER_ROLES.MANAGER);

/**
 * Middleware to check if user is MANAGER (only)
 */
export const requireManagerOnly = requireRole(USER_ROLES.MANAGER);

