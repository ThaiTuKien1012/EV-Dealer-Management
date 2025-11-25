import Promotion from '../models/Promotion.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, PROMOTION_STATUS } from '../utils/constants.js';

/**
 * Get all promotions
 * GET /api/promotions
 */
export const getPromotions = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const query = {};

    // Filter by dealership if manager/staff
    if (req.user.role === USER_ROLES.MANAGER || req.user.role === USER_ROLES.STAFF) {
      query.$or = [
        { appliesToDealerships: { $in: [req.user.dealership] } },
        { appliesToDealerships: { $size: 0 } }, // Applies to all
      ];
    }

    if (status) {
      query.status = status;
    } else {
      // By default, show active promotions
      query.status = PROMOTION_STATUS.ACTIVE;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [promotions, total] = await Promise.all([
      Promotion.find(query)
        .populate('appliesToModels', 'brand modelName')
        .populate('appliesToVariants', 'variantName')
        .populate('appliesToDealerships', 'name code')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Promotion.countDocuments(query),
    ]);

    return sendSuccess(res, promotions, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch promotions', [error.message]);
  }
};

/**
 * Get promotion by ID
 * GET /api/promotions/:id
 */
export const getPromotionById = async (req, res) => {
  try {
    const { id } = req.params;

    const promotion = await Promotion.findById(id)
      .populate('appliesToModels', 'brand modelName category')
      .populate('appliesToVariants', 'variantName model priceRetail')
      .populate('appliesToDealerships', 'name code address');

    if (!promotion) {
      return sendError(res, 404, 'Promotion not found');
    }

    // Check if promotion applies to user's dealership
    if (req.user.role === USER_ROLES.MANAGER || req.user.role === USER_ROLES.STAFF) {
      const appliesToAll = promotion.appliesToDealerships.length === 0;
      const appliesToDealership = promotion.appliesToDealerships.some(
        (d) => d._id.toString() === req.user.dealership
      );
      if (!appliesToAll && !appliesToDealership) {
        return sendError(res, 403, 'Promotion does not apply to your dealership');
      }
    }

    return sendSuccess(res, promotion);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch promotion', [error.message]);
  }
};

/**
 * Create promotion (Admin only)
 * POST /api/promotions
 */
export const createPromotion = async (req, res) => {
  try {
    const {
      title,
      description,
      startDate,
      endDate,
      status,
      appliesToModels,
      appliesToVariants,
      appliesToDealerships,
      discountPercent,
      discountAmount,
    } = req.body;

    if (!title || !startDate || !endDate) {
      return sendError(res, 400, 'Title, start date, and end date are required');
    }

    if (discountPercent === undefined && discountAmount === undefined) {
      return sendError(res, 400, 'Either discount percent or discount amount is required');
    }

    const promotion = new Promotion({
      title,
      description,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      status: status || PROMOTION_STATUS.ACTIVE,
      appliesToModels: appliesToModels || [],
      appliesToVariants: appliesToVariants || [],
      appliesToDealerships: appliesToDealerships || [],
      discountPercent: discountPercent || null,
      discountAmount: discountAmount || null,
    });

    await promotion.save();

    const populatedPromotion = await Promotion.findById(promotion._id)
      .populate('appliesToModels', 'brand modelName')
      .populate('appliesToVariants', 'variantName')
      .populate('appliesToDealerships', 'name code');

    return sendSuccess(res, populatedPromotion, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create promotion', [error.message]);
  }
};

/**
 * Update promotion (Admin only)
 * PATCH /api/promotions/:id
 */
export const updatePromotion = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      startDate,
      endDate,
      status,
      appliesToModels,
      appliesToVariants,
      appliesToDealerships,
      discountPercent,
      discountAmount,
    } = req.body;

    const promotion = await Promotion.findById(id);

    if (!promotion) {
      return sendError(res, 404, 'Promotion not found');
    }

    if (title) promotion.title = title;
    if (description !== undefined) promotion.description = description;
    if (startDate) promotion.startDate = new Date(startDate);
    if (endDate) promotion.endDate = new Date(endDate);
    if (status) promotion.status = status;
    if (appliesToModels !== undefined) promotion.appliesToModels = appliesToModels;
    if (appliesToVariants !== undefined) promotion.appliesToVariants = appliesToVariants;
    if (appliesToDealerships !== undefined) promotion.appliesToDealerships = appliesToDealerships;
    if (discountPercent !== undefined) promotion.discountPercent = discountPercent;
    if (discountAmount !== undefined) promotion.discountAmount = discountAmount;

    await promotion.save();

    const populatedPromotion = await Promotion.findById(promotion._id)
      .populate('appliesToModels', 'brand modelName')
      .populate('appliesToVariants', 'variantName')
      .populate('appliesToDealerships', 'name code');

    return sendSuccess(res, populatedPromotion);
  } catch (error) {
    return sendError(res, 500, 'Failed to update promotion', [error.message]);
  }
};

