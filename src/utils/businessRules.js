// Business Rules Constants and Utilities

// ========== ADMIN RULES ==========

// Vehicle Management Rules
export const VEHICLE_RULES = {
  DELETE_ORDER_REFERENCE: {
    // Khi delete vehicle, orders reference nó xử lý thế nào?
    ACTION: 'block', // 'block' | 'cascade' | 'soft_delete'
    MESSAGE: 'Cannot delete vehicle with existing orders. Please cancel or complete related orders first.',
  },
  VALIDATION: {
    PRICE_MIN: 0,
    MODEL_UNIQUE: true,
    REQUIRED_FIELDS: ['model', 'variant', 'price', 'status'],
  },
  WORKFLOW: {
    STAGES: ['draft', 'review', 'published'],
    AUTO_PUBLISH: false, // Cần review trước khi publish
  },
};

// Order Management Rules
export const ORDER_RULES = {
  INVENTORY_DEDUCT: {
    AUTO_DEDUCT_ON: 'confirmed', // 'confirmed' | 'delivered'
    RESTORE_ON_CANCEL: true,
  },
  PERMISSIONS: {
    CANCEL_ORDER: ['Admin', 'Manager'], // Ai có quyền cancel
    CAN_EDIT_AFTER_CONFIRM: false,
  },
  WORKFLOW: {
    STAGES: ['pending', 'confirmed', 'delivered', 'archived'],
    AUTO_ARCHIVE_DAYS: 90, // Tự động archive sau 90 ngày
  },
  VALIDATION: {
    CUSTOMER_VERIFIED_REQUIRED: true,
    MIN_QUANTITY: 1,
    MAX_QUANTITY: 10,
  },
};

// Reports Rules
export const REPORT_RULES = {
  DEBT: {
    OVERDUE_THRESHOLD_DAYS: 30,
    CRITICAL_THRESHOLD_DAYS: 60,
    INTEREST_RATE: 0.02, // 2% per month
  },
  FORECAST: {
    ALGORITHM: 'linear_regression', // 'linear_regression' | 'moving_average' | 'exponential_smoothing'
    PERIODS: 3, // 3 months forecast
    CONFIDENCE_LEVEL: 0.85,
  },
  INVENTORY: {
    LOW_STOCK_THRESHOLD: 5, // Alert khi stock < 5
    CRITICAL_STOCK_THRESHOLD: 2,
    OVERSTOCK_THRESHOLD: 50,
  },
};

// ========== MANAGER RULES ==========

// Order Approval Rules
export const APPROVAL_RULES = {
  AUTO_APPROVE: {
    ENABLED: false, // Manual approval required
    CONDITIONS: {
      MAX_AMOUNT: 50000, // Auto-approve nếu < $50k
      STAFF_LEVEL: 'senior', // Senior staff có thể auto-approve
    },
  },
  LIMITS: {
    MAX_APPROVALS_PER_DAY: 50,
    MAX_AMOUNT_PER_ORDER: 200000,
  },
  WORKFLOW: {
    STAGES: ['pending', 'reviewing', 'confirmed', 'rejected'],
    REVIEW_TIME_LIMIT_HOURS: 24, // Phải review trong 24h
  },
};

// Staff Performance Rules
export const PERFORMANCE_RULES = {
  BONUS: {
    CALCULATION_TYPE: 'percentage', // 'percentage' | 'fixed' | 'tiered'
    BASE_PERCENTAGE: 0.05, // 5% of sales
    TARGET_BONUS: 0.02, // Thêm 2% nếu đạt target
    TIERS: [
      { min: 0, max: 50000, bonus: 0.03 },
      { min: 50000, max: 100000, bonus: 0.05 },
      { min: 100000, max: Infinity, bonus: 0.08 },
    ],
  },
  METRICS: {
    TRACK: ['orders', 'revenue', 'customer_satisfaction', 'conversion_rate'],
    WEIGHTS: {
      orders: 0.2,
      revenue: 0.5,
      customer_satisfaction: 0.2,
      conversion_rate: 0.1,
    },
  },
  TARGETS: {
    DEFAULT_MONTHLY_ORDERS: 15,
    DEFAULT_MONTHLY_REVENUE: 100000,
    ADJUSTMENT_FREQUENCY: 'quarterly', // 'monthly' | 'quarterly' | 'yearly'
  },
};

// Inventory Rules
export const INVENTORY_RULES = {
  REQUEST: {
    CAN_REQUEST_FROM_CENTRAL: true,
    MIN_REQUEST_QUANTITY: 1,
    MAX_REQUEST_QUANTITY: 20,
  },
  APPROVAL: {
    REQUIRED: true,
    APPROVER_ROLES: ['Admin', 'Manager'],
    AUTO_APPROVE_UNDER: 5, // Auto-approve nếu request < 5 units
  },
  ALERT: {
    LOW_STOCK_THRESHOLD: 5,
    CRITICAL_STOCK_THRESHOLD: 2,
    NOTIFY_ROLES: ['Manager', 'Admin'],
  },
};

// ========== STAFF RULES ==========

// Order Creation Rules
export const ORDER_CREATION_RULES = {
  LIMITS: {
    MAX_ORDERS_PER_DAY: 20,
    MAX_ORDERS_PER_MONTH: 500,
    MAX_AMOUNT_PER_ORDER: 100000, // Staff không thể tạo order > $100k
  },
  PERMISSIONS: {
    CAN_EDIT_AFTER_CONFIRM: false,
    CAN_CANCEL_OWN_ORDER: true, // Chỉ khi status = pending
    CAN_VIEW_OTHERS_ORDERS: false,
  },
  WORKFLOW: {
    STAGES: ['draft', 'pending', 'confirmed', 'delivered'],
    AUTO_SUBMIT: false, // Phải submit manually
    REQUIRES_MANAGER_APPROVAL: true,
  },
};

// Customer Management Rules
export const CUSTOMER_RULES = {
  SHARING: {
    SHARE_ACROSS_STAFF: false, // Mỗi staff quản lý customers riêng
    SHARE_ACROSS_DEALERSHIP: true, // Manager có thể xem tất cả
  },
  PERMISSIONS: {
    CAN_EDIT_COLLEAGUE_CUSTOMER: false,
    CAN_VIEW_COLLEAGUE_CUSTOMER: false, // Staff chỉ thấy customers của mình
    MANAGER_CAN_EDIT_ALL: true,
  },
  VALIDATION: {
    UNIQUE_PER_DEALERSHIP: false, // Customer có thể mua ở nhiều dealership
    UNIQUE_EMAIL: true,
    UNIQUE_PHONE: false,
  },
};

// Commission Rules
export const COMMISSION_RULES = {
  CALCULATION: {
    BASE_RATE: 0.03, // 3% base commission
    TIERED: true,
    TIERS: [
      { min: 0, max: 50000, rate: 0.02 }, // 2% for first $50k
      { min: 50000, max: 100000, rate: 0.03 }, // 3% for $50k-$100k
      { min: 100000, max: Infinity, rate: 0.05 }, // 5% for > $100k
    ],
  },
  PAYMENT: {
    FREQUENCY: 'monthly', // 'monthly' | 'quarterly' | 'yearly'
    SETTLEMENT_DAY: 5, // Ngày 5 hàng tháng
    MIN_PAYOUT: 100, // Minimum $100 để payout
  },
  REPORT: {
    PERSONAL_ONLY: true, // Staff chỉ thấy commission của mình
    SHOW_DETAILS: true, // Show chi tiết từng order
    SHOW_COMPARISON: false, // Không show so sánh với staff khác
  },
};

// ========== UTILITY FUNCTIONS ==========

// Check if can delete vehicle
export const canDeleteVehicle = (vehicleId, orders) => {
  const hasOrders = orders.some(order => 
    order.vehicleId === vehicleId && 
    !['cancelled', 'archived'].includes(order.status)
  );
  
  if (hasOrders && VEHICLE_RULES.DELETE_ORDER_REFERENCE.ACTION === 'block') {
    return {
      allowed: false,
      reason: VEHICLE_RULES.DELETE_ORDER_REFERENCE.MESSAGE,
    };
  }
  return { allowed: true };
};

// Calculate commission
export const calculateCommission = (salesAmount) => {
  if (!COMMISSION_RULES.CALCULATION.TIERED) {
    return salesAmount * COMMISSION_RULES.CALCULATION.BASE_RATE;
  }
  
  let commission = 0;
  let remaining = salesAmount;
  
  for (const tier of COMMISSION_RULES.CALCULATION.TIERS) {
    if (remaining <= 0) break;
    
    const tierAmount = Math.min(remaining, tier.max - tier.min);
    commission += tierAmount * tier.rate;
    remaining -= tierAmount;
  }
  
  return commission;
};

// Check order limits
export const checkOrderLimits = (staffId, orders, newOrderAmount) => {
  const today = new Date().toISOString().split('T')[0];
  const thisMonth = new Date().toISOString().slice(0, 7);
  
  const todayOrders = orders.filter(o => 
    o.staffId === staffId && o.date === today
  );
  const monthOrders = orders.filter(o => 
    o.staffId === staffId && o.date.startsWith(thisMonth)
  );
  
  const errors = [];
  
  if (todayOrders.length >= ORDER_CREATION_RULES.LIMITS.MAX_ORDERS_PER_DAY) {
    errors.push(`Daily limit reached (${ORDER_CREATION_RULES.LIMITS.MAX_ORDERS_PER_DAY} orders/day)`);
  }
  
  if (monthOrders.length >= ORDER_CREATION_RULES.LIMITS.MAX_ORDERS_PER_MONTH) {
    errors.push(`Monthly limit reached (${ORDER_CREATION_RULES.LIMITS.MAX_ORDERS_PER_MONTH} orders/month)`);
  }
  
  if (newOrderAmount > ORDER_CREATION_RULES.LIMITS.MAX_AMOUNT_PER_ORDER) {
    errors.push(`Order amount exceeds limit ($${ORDER_CREATION_RULES.LIMITS.MAX_AMOUNT_PER_ORDER.toLocaleString()})`);
  }
  
  return {
    allowed: errors.length === 0,
    errors,
  };
};

// Check approval limits
export const checkApprovalLimits = (managerId, approvals) => {
  const today = new Date().toISOString().split('T')[0];
  const todayApprovals = approvals.filter(a => 
    a.approverId === managerId && a.date === today
  );
  
  if (todayApprovals.length >= APPROVAL_RULES.LIMITS.MAX_APPROVALS_PER_DAY) {
    return {
      allowed: false,
      reason: `Daily approval limit reached (${APPROVAL_RULES.LIMITS.MAX_APPROVALS_PER_DAY} approvals/day)`,
    };
  }
  
  return { allowed: true };
};

// Calculate debt with interest
export const calculateDebt = (amount, daysOverdue) => {
  if (daysOverdue <= REPORT_RULES.DEBT.OVERDUE_THRESHOLD_DAYS) {
    return amount;
  }
  
  const monthsOverdue = Math.floor(daysOverdue / 30);
  const interest = amount * REPORT_RULES.DEBT.INTEREST_RATE * monthsOverdue;
  return amount + interest;
};

// Check inventory alert
export const getInventoryAlert = (stock) => {
  if (stock <= REPORT_RULES.INVENTORY.CRITICAL_STOCK_THRESHOLD) {
    return { level: 'critical', message: 'Critical stock level!' };
  }
  if (stock <= REPORT_RULES.INVENTORY.LOW_STOCK_THRESHOLD) {
    return { level: 'low', message: 'Low stock alert' };
  }
  if (stock >= REPORT_RULES.INVENTORY.OVERSTOCK_THRESHOLD) {
    return { level: 'overstock', message: 'Overstocked' };
  }
  return { level: 'normal', message: 'Stock level normal' };
};

