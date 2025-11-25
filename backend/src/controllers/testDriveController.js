import TestDrive from '../models/TestDrive.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, TEST_DRIVE_STATUS } from '../utils/constants.js';

/**
 * Get all test drives
 * GET /api/test-drives
 */
export const getTestDrives = async (req, res) => {
  try {
    const { customerId, staffId, fromDate, toDate, status, page = 1, limit = 20 } = req.query;
    const query = {};

    // Role-based filtering
    if (req.user.role === USER_ROLES.MANAGER) {
      query.dealership = req.user.dealership;
      if (staffId) query.salesStaff = staffId;
    } else if (req.user.role === USER_ROLES.STAFF) {
      query.salesStaff = req.user.id;
    }

    if (customerId) query.customer = customerId;
    if (status) query.status = status;
    if (fromDate || toDate) {
      query.scheduledAt = {};
      if (fromDate) query.scheduledAt.$gte = new Date(fromDate);
      if (toDate) query.scheduledAt.$lte = new Date(toDate);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [testDrives, total] = await Promise.all([
      TestDrive.find(query)
        .populate('customer', 'fullName phone email')
        .populate('vehicleVariant', 'variantName model')
        .populate('dealership', 'name code')
        .populate('salesStaff', 'name email')
        .skip(skip)
        .limit(parseInt(limit))
        .sort({ scheduledAt: 1 }),
      TestDrive.countDocuments(query),
    ]);

    return sendSuccess(res, testDrives, {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit)),
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch test drives', [error.message]);
  }
};

/**
 * Get test drive by ID
 * GET /api/test-drives/:id
 */
export const getTestDriveById = async (req, res) => {
  try {
    const { id } = req.params;

    const testDrive = await TestDrive.findById(id)
      .populate('customer', 'fullName phone email address')
      .populate('vehicleVariant', 'variantName model batteryCapacity rangeKm')
      .populate('dealership', 'name code address phone')
      .populate('salesStaff', 'name email');

    if (!testDrive) {
      return sendError(res, 404, 'Test drive not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (testDrive.dealership._id.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (testDrive.salesStaff._id.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    return sendSuccess(res, testDrive);
  } catch (error) {
    return sendError(res, 500, 'Failed to fetch test drive', [error.message]);
  }
};

/**
 * Create test drive
 * POST /api/test-drives
 */
export const createTestDrive = async (req, res) => {
  try {
    const { customer, vehicleVariant, dealership, salesStaff, scheduledAt, location, notes } = req.body;

    if (!customer || !vehicleVariant || !scheduledAt) {
      return sendError(res, 400, 'Customer, vehicle variant, and scheduled date are required');
    }

    // Determine dealership and sales staff
    let testDriveDealership = dealership;
    let testDriveSalesStaff = salesStaff;

    if (req.user.role === USER_ROLES.MANAGER || req.user.role === USER_ROLES.STAFF) {
      testDriveDealership = req.user.dealership;
    }

    if (req.user.role === USER_ROLES.STAFF) {
      testDriveSalesStaff = req.user.id;
    }

    if (!testDriveDealership || !testDriveSalesStaff) {
      return sendError(res, 400, 'Dealership and sales staff are required');
    }

    // Check for overlapping bookings (same dealership, same vehicle, same time slot)
    const scheduledDate = new Date(scheduledAt);
    const startTime = new Date(scheduledDate);
    startTime.setHours(startTime.getHours() - 1); // 1 hour before
    const endTime = new Date(scheduledDate);
    endTime.setHours(endTime.getHours() + 1); // 1 hour after

    const overlapping = await TestDrive.findOne({
      dealership: testDriveDealership,
      vehicleVariant,
      scheduledAt: {
        $gte: startTime,
        $lte: endTime,
      },
      status: { $ne: TEST_DRIVE_STATUS.CANCELLED },
    });

    if (overlapping) {
      return sendError(res, 409, 'Time slot is already booked for this vehicle');
    }

    const testDrive = new TestDrive({
      customer,
      vehicleVariant,
      dealership: testDriveDealership,
      salesStaff: testDriveSalesStaff,
      scheduledAt: scheduledDate,
      location,
      notes,
      status: TEST_DRIVE_STATUS.BOOKED,
    });

    await testDrive.save();

    const populatedTestDrive = await TestDrive.findById(testDrive._id)
      .populate('customer', 'fullName phone email')
      .populate('vehicleVariant', 'variantName model')
      .populate('dealership', 'name code')
      .populate('salesStaff', 'name email');

    return sendSuccess(res, populatedTestDrive, null, 201);
  } catch (error) {
    return sendError(res, 500, 'Failed to create test drive', [error.message]);
  }
};

/**
 * Update test drive
 * PATCH /api/test-drives/:id
 */
export const updateTestDrive = async (req, res) => {
  try {
    const { id } = req.params;
    const { scheduledAt, location, notes, status } = req.body;

    const testDrive = await TestDrive.findById(id);

    if (!testDrive) {
      return sendError(res, 404, 'Test drive not found');
    }

    // Role-based access control
    if (req.user.role === USER_ROLES.MANAGER) {
      if (testDrive.dealership.toString() !== req.user.dealership) {
        return sendError(res, 403, 'Access denied');
      }
    } else if (req.user.role === USER_ROLES.STAFF) {
      if (testDrive.salesStaff.toString() !== req.user.id) {
        return sendError(res, 403, 'Access denied');
      }
    }

    if (scheduledAt) {
      // Check for overlapping if rescheduling
      const scheduledDate = new Date(scheduledAt);
      const startTime = new Date(scheduledDate);
      startTime.setHours(startTime.getHours() - 1);
      const endTime = new Date(scheduledDate);
      endTime.setHours(endTime.getHours() + 1);

      const overlapping = await TestDrive.findOne({
        _id: { $ne: id },
        dealership: testDrive.dealership,
        vehicleVariant: testDrive.vehicleVariant,
        scheduledAt: {
          $gte: startTime,
          $lte: endTime,
        },
        status: { $ne: TEST_DRIVE_STATUS.CANCELLED },
      });

      if (overlapping) {
        return sendError(res, 409, 'Time slot is already booked for this vehicle');
      }

      testDrive.scheduledAt = scheduledDate;
    }
    if (location !== undefined) testDrive.location = location;
    if (notes !== undefined) testDrive.notes = notes;
    if (status) testDrive.status = status;

    await testDrive.save();

    const populatedTestDrive = await TestDrive.findById(testDrive._id)
      .populate('customer', 'fullName phone email')
      .populate('vehicleVariant', 'variantName model')
      .populate('dealership', 'name code')
      .populate('salesStaff', 'name email');

    return sendSuccess(res, populatedTestDrive);
  } catch (error) {
    return sendError(res, 500, 'Failed to update test drive', [error.message]);
  }
};

