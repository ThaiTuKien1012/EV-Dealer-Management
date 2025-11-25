import mongoose from 'mongoose';
import { PROMOTION_STATUS } from '../utils/constants.js';

const promotionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(PROMOTION_STATUS),
      default: PROMOTION_STATUS.ACTIVE,
    },
    appliesToModels: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'VehicleModel',
      },
    ],
    appliesToVariants: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'VehicleVariant',
      },
    ],
    appliesToDealerships: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Dealership',
      },
    ],
    discountPercent: {
      type: Number,
      min: 0,
      max: 100,
    },
    discountAmount: {
      type: Number,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

promotionSchema.index({ status: 1 });
promotionSchema.index({ startDate: 1, endDate: 1 });

const Promotion = mongoose.model('Promotion', promotionSchema);

export default Promotion;

