import Customer from '../models/Customer.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES } from '../utils/constants.js';

/**
 * Get all customers with role-based filtering
 * GET /api/customers
 */
export const getCustomers = async (req, res) => {
  try {
    const { type, dealership, assignedStaff, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.ADMIN) {
      // Admin can see all, apply filters if provided
      if (dealership) query.dealership = dealership;
      if (assignedStaff) query.assignedStaff = assignedStaff;
    } else if (req.user.role === USER_ROLES.MANAGER) {
      // Manager can only see customers in their dealership
      query.dealership = req.user.dealership;
      if (assignedStaff) query.assignedStaff = assignedStaff;
    } else if (req.user.role === USER_ROLES.STAFF) {
      // Staff can only see customers assigned to them
      query.assignedStaff = req.user.id;
    }

    if (type) {
      query.type = type;
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [customers, total] = await Promise.all([
      Customer.find(query)
        .populate('dealership', 'name code')
        .populate('assignedStaff', 'name email')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ createdAt: -1 }),
      Customer.countDocuments(query),
    ]);

    return sendSuccess(res, customers, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch customers', [error.message]);
  }
};

/**
 * Get customer by ID
 * GET /api/customers/:id
 */
export const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id)
      .populate('dealership', 'name code address phone region')
      .populate('assignedStaff', 'name email role');

    if (!customer) {
      return sendError(res, 404, 'Customer not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (customer.dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (customer.assignedStaff?._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, customer);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch customer', [error.message]);
  }
};

/**
 * Create customer
 * POST /api/customers
 */
export const createCustomer = async (req, res) => {
  try {
    const { fullName, phone, email, address, type, dealership, assignedStaff, note } = req.body;

    if (!fullName || !phone) {
      return sendError(res, 400, 'Full name and phone are required');
    }

    // Determine dealership
    let customerDealership = dealership;
    if (req.user.role === USER_ROLES.MANAGER || req.user.role === USER_ROLES.STAFF) {
      customerDealership = req.user.dealership;
    }

    if (!customerDealership) {
      return sendError(res, 400, 'Dealership is required');
    }

    // Determine assigned staff
    let customerAssignedStaff = assignedStaff;
    if (req.user.role === USER_ROLES.STAFF) {
      customerAssignedStaff = req.user.id;
    }

    const customer = new Customer({
      fullName,
      phone,
      email: email?.toLowerCase(),
      address,
      type: type || 'LEAD',
      dealership: customerDealership,
      assignedStaff: customerAssignedStaff,
      note,
    });

    await customer.save();

    const populatedCustomer = await Customer.findById(customer._id)
      .populate('dealership', 'name code')
      .populate('assignedStaff', 'name email');

    return sendSuccess(res, populatedCustomer, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create customer', [error.message]);
  }
};

/**
 * Update customer
 * PATCH /api/customers/:id
 */
export const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { fullName, phone, email, address, type, dealership, assignedStaff, note } = req.body;

    const customer = await Customer.findById(id);

    if (!customer) {
      return sendError(res, 404, 'Customer not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (customer.dealership.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
      // Manager cannot change dealership
      delete req.body.dealership;
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (customer.assignedStaff?.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
      // Staff cannot change dealership or assignedStaff
      delete req.body.dealership;
      delete req.body.assignedStaff;
    }

    // Update fields
    if (fullName) customer.fullName = fullName;
    if (phone) customer.phone = phone;
    if (email !== undefined) customer.email = email?.toLowerCase();
    if (address !== undefined) customer.address = address;
    if (type) customer.type = type;
    if (dealership && req.user.role === USER_ROLES.ADMIN) customer.dealership = dealership;
    if (assignedStaff && (req.user.role === USER_ROLES.ADMIN || req.user.role === USER_ROLES.MANAGER)) {
      customer.assignedStaff = assignedStaff;
    }
    if (note !== undefined) customer.note = note;

    await customer.save();

    const populatedCustomer = await Customer.findById(customer._id)
      .populate('dealership', 'name code')
      .populate('assignedStaff', 'name email');

    return sendSuccess(res, populatedCustomer);
  } catch (error) {
    return sendError(res, 500, 'Failed to update customer', [error.message]);
  }
};

