import mongoose from 'mongoose';
import { ORDER_STATUS } from '../utils/constants.js';

const orderItemSchema = new mongoose.Schema({
  vehicleVariant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'VehicleVariant',
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
    min: 1,
  },
  unitPrice: {
    type: Number,
    required: true,
    min: 0,
  },
  subtotal: {
    type: Number,
    required: true,
    min: 0,
  },
});

const orderSchema = new mongoose.Schema(
  {
    orderCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
    },
    dealership: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dealership',
      required: true,
    },
    salesStaff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(ORDER_STATUS),
      default: ORDER_STATUS.DRAFT,
    },
    items: [orderItemSchema],
    discount: {
      type: Number,
      default: 0,
      min: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

orderSchema.index({ orderCode: 1 });
orderSchema.index({ customer: 1 });
orderSchema.index({ dealership: 1 });
orderSchema.index({ salesStaff: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ createdAt: -1 });

const Order = mongoose.model('Order', orderSchema);

export default Order;

