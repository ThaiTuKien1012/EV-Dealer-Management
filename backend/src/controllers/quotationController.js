import Quotation from '../models/Quotation.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, QUOTATION_STATUS } from '../utils/constants.js';

/**
 * Generate unique quotation code
 */
const generateQuotationCode = async () => {
  const count = await Quotation.countDocuments();
  const code = `QUO${String(count + 1).padStart(6, '0')}`;
  const exists = await Quotation.findOne({ quotationCode: code });
  if (exists) {
    return generateQuotationCode();
  }
  return code;
};

/**
 * Get all quotations
 * GET /api/quotations
 */
export const getQuotations = async (req, res) => {
  try {
    const { customer, staff, status, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.MANAGER) {
      query.dealership = req.user.dealership;
      if (staff) query.salesStaff = staff;
    } else if (req.user.role === USER_ROLES.STAFF) {
      query.salesStaff = req.user.id;
    }

    if (customer) query.customer = customer;
    if (status) query.status = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [quotations, total] = await Promise.all([
      Quotation.find(query)
        .populate('customer', 'fullName phone email')
        .populate('vehicleVariant', 'variantName priceRetail')
        .populate('dealership', 'name code')
        .populate('salesStaff', 'name email')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Quotation.countDocuments(query),
    ]);

    return sendSuccess(res, quotations, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch quotations', [error.message]);
  }
};

/**
 * Get quotation by ID
 * GET /api/quotations/:id
 */
export const getQuotationById = async (req, res) => {
  try {
    const { id } = req.params;

    const quotation = await Quotation.findById(id)
      .populate('customer', 'fullName phone email address')
      .populate('vehicleVariant', 'variantName model batteryCapacity rangeKm priceRetail priceWholesale')
      .populate('dealership', 'name code')
      .populate('salesStaff', 'name email');

    if (!quotation) {
      return sendError(res, 404, 'Quotation not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (quotation.dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (quotation.salesStaff._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, quotation);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch quotation', [error.message]);
  }
};

/**
 * Create quotation
 * POST /api/quotations
 */
export const createQuotation = async (req, res) => {
  try {
    const { customer, vehicleVariant, dealership, salesStaff, price, discount, validUntil } = req.body;

    if (!customer || !vehicleVariant || !price || !validUntil) {
      return sendError(res, 400, 'Customer, vehicle variant, price, and valid until date are required');
    }

    // Determine dealership and sales staff
    let quotationDealership = dealership;
    let quotationSalesStaff = salesStaff;

    if (req.user.role === USER_ROLES.MANAGER || req.user.role === USER_ROLES.STAFF) {
      quotationDealership = req.user.dealership;
    }

    if (req.user.role === USER_ROLES.STAFF) {
      quotationSalesStaff = req.user.id;
    }

    if (!quotationDealership || !quotationSalesStaff) {
      return sendError(res, 400, 'Dealership and sales staff are required');
    }

    const quotationCode = await generateQuotationCode();
    const discountAmount = discount || 0;
    const totalAmount = Math.max(0, price - discountAmount);

    const quotation = new Quotation({
      quotationCode,
      customer,
      vehicleVariant,
      dealership: quotationDealership,
      salesStaff: quotationSalesStaff,
      price,
      discount: discountAmount,
      totalAmount,
      validUntil: new Date(validUntil),
      status: QUOTATION_STATUS.DRAFT,
    });

    await quotation.save();

    const populatedQuotation = await Quotation.findById(quotation._id)
      .populate('customer', 'fullName phone email')
      .populate('vehicleVariant', 'variantName priceRetail')
      .populate('dealership', 'name code')
      .populate('salesStaff', 'name email');

    return sendSuccess(res, populatedQuotation, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create quotation', [error.message]);
  }
};

/**
 * Update quotation
 * PATCH /api/quotations/:id
 */
export const updateQuotation = async (req, res) => {
  try {
    const { id } = req.params;
    const { price, discount, validUntil, status } = req.body;

    const quotation = await Quotation.findById(id);

    if (!quotation) {
      return sendError(res, 404, 'Quotation not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (quotation.dealership.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (quotation.salesStaff.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    if (price !== undefined) quotation.price = price;
    if (discount !== undefined) quotation.discount = discount;
    if (validUntil) quotation.validUntil = new Date(validUntil);
    if (status) quotation.status = status;

    // Recalculate total
    const totalAmount = Math.max(0, quotation.price - quotation.discount);
    quotation.totalAmount = totalAmount;

    // Auto-expire if past validUntil
    if (quotation.status !== QUOTATION_STATUS.EXPIRED && new Date() > quotation.validUntil) {
      quotation.status = QUOTATION_STATUS.EXPIRED;
    }

    await quotation.save();

    const populatedQuotation = await Quotation.findById(quotation._id)
      .populate('customer', 'fullName phone email')
      .populate('vehicleVariant', 'variantName priceRetail')
      .populate('dealership', 'name code')
      .populate('salesStaff', 'name email');

    return sendSuccess(res, populatedQuotation);
  } catch (error) {
    return sendError(res, 500, 'Failed to update quotation', [error.message]);
  }
};

