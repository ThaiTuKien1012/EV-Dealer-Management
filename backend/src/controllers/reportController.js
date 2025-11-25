import Order from '../models/Order.js';
import Inventory from '../models/Inventory.js';
import Dealership from '../models/Dealership.js';
import VehicleVariant from '../models/VehicleVariant.js';
import TestDrive from '../models/TestDrive.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { USER_ROLES, ORDER_STATUS, TEST_DRIVE_STATUS } from '../utils/constants.js';

/**
 * Admin reports - System-wide overview
 * GET /api/reports/admin
 */
export const getAdminReports = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;

    const dateFilter = {};
    if (fromDate || toDate) {
      dateFilter.createdAt = {};
      if (fromDate) dateFilter.createdAt.$gte = new Date(fromDate);
      if (toDate) dateFilter.createdAt.$lte = new Date(toDate);
    }

    // Total revenue by month
    const revenueByMonth = await Order.aggregate([
      { $match: { ...dateFilter, status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] } } },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          totalRevenue: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
    ]);

    // Top dealerships by revenue
    const topDealerships = await Order.aggregate([
      { $match: { ...dateFilter, status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] } } },
      {
        $group: {
          _id: '$dealership',
          totalRevenue: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 10 },
    ]);

    // Populate dealership names
    const dealershipIds = topDealerships.map((d) => d._id);
    const dealerships = await Dealership.find({ _id: { $in: dealershipIds } });
    const dealershipMap = {};
    dealerships.forEach((d) => {
      dealershipMap[d._id.toString()] = d;
    });

    const topDealershipsWithNames = topDealerships.map((d) => ({
      dealership: dealershipMap[d._id.toString()] || { name: 'Unknown' },
      totalRevenue: d.totalRevenue,
      orderCount: d.orderCount,
    }));

    // Top vehicle variants by sales
    const topVariants = await Order.aggregate([
      { $match: { ...dateFilter, status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] } } },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.vehicleVariant',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.subtotal' },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 },
    ]);

    const variantIds = topVariants.map((v) => v._id);
    const variants = await VehicleVariant.find({ _id: { $in: variantIds } }).populate('model', 'brand modelName');
    const variantMap = {};
    variants.forEach((v) => {
      variantMap[v._id.toString()] = v;
    });

    const topVariantsWithNames = topVariants.map((v) => ({
      variant: variantMap[v._id.toString()] || { variantName: 'Unknown' },
      totalQuantity: v.totalQuantity,
      totalRevenue: v.totalRevenue,
    }));

    // Total inventory summary
    const inventorySummary = await Inventory.aggregate([
      {
        $group: {
          _id: null,
          totalStockOnHand: { $sum: '$stockOnHand' },
          totalStockReserved: { $sum: '$stockReserved' },
          totalStockInTransit: { $sum: '$stockInTransit' },
        },
      },
    ]);

    // Total orders summary
    const ordersSummary = await Order.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const statusCounts = {};
    ordersSummary.forEach((s) => {
      statusCounts[s._id] = s.count;
    });

    return sendSuccess(res, {
      revenueByMonth,
      topDealerships: topDealershipsWithNames,
      topVariants: topVariantsWithNames,
      inventorySummary: inventorySummary[0] || {
        totalStockOnHand: 0,
        totalStockReserved: 0,
        totalStockInTransit: 0,
      },
      ordersByStatus: statusCounts,
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to generate admin reports', [error.message]);
  }
};

/**
 * Manager reports - Dealership-specific
 * GET /api/reports/manager
 */
export const getManagerReports = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;
    const dealershipId = req.user.dealership;

    if (!dealershipId) {
      return sendError(res, 400, 'User is not associated with a dealership');
    }

    const dateFilter = { dealership: dealershipId };
    if (fromDate || toDate) {
      dateFilter.createdAt = {};
      if (fromDate) dateFilter.createdAt.$gte = new Date(fromDate);
      if (toDate) dateFilter.createdAt.$lte = new Date(toDate);
    }

    // Revenue by month for this dealership
    const revenueByMonth = await Order.aggregate([
      {
        $match: {
          ...dateFilter,
          status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          totalRevenue: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
    ]);

    // Top staff by sales
    const topStaff = await Order.aggregate([
      {
        $match: {
          ...dateFilter,
          status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] },
        },
      },
      {
        $group: {
          _id: '$salesStaff',
          totalRevenue: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { totalRevenue: -1 } },
      { $limit: 10 },
    ]);

    // Top vehicle variants for this dealership
    const topVariants = await Order.aggregate([
      {
        $match: {
          ...dateFilter,
          status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] },
        },
      },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.vehicleVariant',
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.subtotal' },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: 10 },
    ]);

    // Inventory for this dealership
    const inventory = await Inventory.find({ dealership: dealershipId })
      .populate('vehicleVariant', 'variantName model priceRetail')
      .sort({ stockOnHand: -1 });

    // Orders by status
    const ordersByStatus = await Order.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const statusCounts = {};
    ordersByStatus.forEach((s) => {
      statusCounts[s._id] = s.count;
    });

    return sendSuccess(res, {
      revenueByMonth,
      topStaff,
      topVariants,
      inventory,
      ordersByStatus: statusCounts,
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to generate manager reports', [error.message]);
  }
};

/**
 * Staff reports - Individual performance
 * GET /api/reports/staff
 */
export const getStaffReports = async (req, res) => {
  try {
    const { fromDate, toDate } = req.query;
    const staffId = req.user.id;

    const dateFilter = { salesStaff: staffId };
    if (fromDate || toDate) {
      dateFilter.createdAt = {};
      if (fromDate) dateFilter.createdAt.$gte = new Date(fromDate);
      if (toDate) dateFilter.createdAt.$lte = new Date(toDate);
    }

    // Orders summary
    const ordersSummary = await Order.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalRevenue: { $sum: '$totalAmount' },
        },
      },
    ]);

    const statusCounts = {};
    let totalRevenue = 0;
    ordersSummary.forEach((s) => {
      statusCounts[s._id] = s.count;
      if (s._id === ORDER_STATUS.APPROVED || s._id === ORDER_STATUS.DELIVERED) {
        totalRevenue += s.totalRevenue;
      }
    });

    // Total orders
    const totalOrders = Object.values(statusCounts).reduce((sum, count) => sum + count, 0);

    // Test drives
    const testDriveFilter = { salesStaff: staffId };
    if (fromDate || toDate) {
      testDriveFilter.scheduledAt = {};
      if (fromDate) testDriveFilter.scheduledAt.$gte = new Date(fromDate);
      if (toDate) testDriveFilter.scheduledAt.$lte = new Date(toDate);
    }

    const testDrivesSummary = await TestDrive.aggregate([
      { $match: testDriveFilter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
        },
      },
    ]);

    const testDriveCounts = {};
    testDrivesSummary.forEach((td) => {
      testDriveCounts[td._id] = td.count;
    });

    const totalTestDrives = Object.values(testDriveCounts).reduce((sum, count) => sum + count, 0);
    const completedTestDrives = testDriveCounts[TEST_DRIVE_STATUS.COMPLETED] || 0;

    // Conversion rate (orders / test drives)
    const conversionRate = totalTestDrives > 0 ? (totalOrders / totalTestDrives) * 100 : 0;

    // Revenue by month
    const revenueByMonth = await Order.aggregate([
      {
        $match: {
          ...dateFilter,
          status: { $in: [ORDER_STATUS.APPROVED, ORDER_STATUS.DELIVERED] },
        },
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' },
          },
          totalRevenue: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': -1, '_id.month': -1 } },
    ]);

    return sendSuccess(res, {
      ordersByStatus: statusCounts,
      totalOrders,
      totalRevenue,
      testDrivesByStatus: testDriveCounts,
      totalTestDrives,
      completedTestDrives,
      conversionRate: conversionRate.toFixed(2),
      revenueByMonth,
    });
  } catch (error) {
    return sendError(res, 500, 'Failed to generate staff reports', [error.message]);
  }
};

