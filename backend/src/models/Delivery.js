import mongoose from 'mongoose';
import { DELIVERY_STATUS } from '../utils/constants.js';

const deliverySchema = new mongoose.Schema(
  {
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    vinNumber: {
      type: String,
      trim: true,
    },
    plannedDeliveryDate: {
      type: Date,
      required: true,
    },
    actualDeliveryDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: Object.values(DELIVERY_STATUS),
      default: DELIVERY_STATUS.PENDING,
    },
    shippingProvider: {
      type: String,
      trim: true,
    },
    trackingNumber: {
      type: String,
      trim: true,
    },
    notes: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

deliverySchema.index({ order: 1 });
deliverySchema.index({ status: 1 });
deliverySchema.index({ trackingNumber: 1 });

const Delivery = mongoose.model('Delivery', deliverySchema);

export default Delivery;

