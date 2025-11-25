import Feedback from '../models/Feedback.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES } from '../utils/constants.js';

/**
 * Get all feedback/complaints
 * GET /api/feedback
 */
export const getFeedback = async (req, res) => {
  try {
    const { customer, order, type, status, handler, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.MANAGER) {
      // Manager can see feedback from their dealership's customers
      // This requires populating customer and checking dealership
      // For simplicity, we'll show all and filter in controller or use aggregation
    } else if (req.user.role === USER_ROLES.STAFF) {
      // Staff can see feedback they handle or from their customers
      query.$or = [
        { handler: req.user.id },
        // Note: This is simplified - in production, you'd need to join with Customer
      ];
    }

    if (customer) query.customer = customer;
    if (order) query.order = order;
    if (type) query.type = type;
    if (status) query.status = status;
    if (handler) query.handler = handler;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [feedbackList, total] = await Promise.all([
      Feedback.find(query)
        .populate('customer', 'fullName phone email')
        .populate('order', 'orderCode totalAmount')
        .populate('handler', 'name email')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Feedback.countDocuments(query),
    ]);

    return sendSuccess(res, feedbackList, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch feedback', [error.message]);
  }
};

/**
 * Get feedback by ID
 * GET /api/feedback/:id
 */
export const getFeedbackById = async (req, res) => {
  try {
    const { id } = req.params;

    const feedback = await Feedback.findById(id)
      .populate('customer', 'fullName phone email address')
      .populate('order', 'orderCode totalAmount status')
      .populate('handler', 'name email role');

    if (!feedback) {
      return sendError(res, 404, 'Feedback not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.STAFF) {
      if (feedback.handler?._id.toString() !== req.user.id) {
        // Check if staff is assigned to customer (simplified check)
        // In production, you'd check customer.assignedStaff
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, feedback);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch feedback', [error.message]);
  }
};

/**
 * Create feedback/complaint
 * POST /api/feedback
 */
export const createFeedback = async (req, res) => {
  try {
    const { customer, order, type, channel, content, rating } = req.body;

    if (!customer || !type || !channel || !content) {
      return sendError(res, 400, 'Customer, type, channel, and content are required');
    }

    const feedback = new Feedback({
      customer,
      order: order || null,
      type,
      channel,
      content,
      rating: rating || null,
      status: 'OPEN',
    });

    await feedback.save();

    const populatedFeedback = await Feedback.findById(feedback._id)
      .populate('customer', 'fullName phone email')
      .populate('order', 'orderCode');

    return sendSuccess(res, populatedFeedback, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create feedback', [error.message]);
  }
};

/**
 * Update feedback
 * PATCH /api/feedback/:id
 */
export const updateFeedback = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, handler, content, rating } = req.body;

    const feedback = await Feedback.findById(id);

    if (!feedback) {
      return sendError(res, 404, 'Feedback not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.STAFF) {
      if (feedback.handler?.toString() !== req.user.id && feedback.handler !== null) {
        return sendError(res, 403, 'Access denied');
      }
    }

    if (status) feedback.status = status;
    if (handler !== undefined) feedback.handler = handler;
    if (content) feedback.content = content;
    if (rating !== undefined) feedback.rating = rating;

    await feedback.save();

    const populatedFeedback = await Feedback.findById(feedback._id)
      .populate('customer', 'fullName phone email')
      .populate('order', 'orderCode')
      .populate('handler', 'name email');

    return sendSuccess(res, populatedFeedback);
  } catch (error) {
    return sendError(res, 500, 'Failed to update feedback', [error.message]);
  }
};

