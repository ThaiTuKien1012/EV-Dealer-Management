import mongoose from 'mongoose';
import { SALES_TARGET_TYPE } from '../utils/constants.js';

const salesTargetSchema = new mongoose.Schema(
  {
    targetType: {
      type: String,
      enum: Object.values(SALES_TARGET_TYPE),
      required: true,
    },
    dealership: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dealership',
    },
    staff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    month: {
      type: Number,
      required: true,
      min: 1,
      max: 12,
    },
    year: {
      type: Number,
      required: true,
      min: 2000,
    },
    targetUnits: {
      type: Number,
      required: true,
      min: 0,
    },
    targetRevenue: {
      type: Number,
      required: true,
      min: 0,
    },
    achievedUnits: {
      type: Number,
      default: 0,
      min: 0,
    },
    achievedRevenue: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

salesTargetSchema.index({ targetType: 1 });
salesTargetSchema.index({ dealership: 1 });
salesTargetSchema.index({ staff: 1 });
salesTargetSchema.index({ month: 1, year: 1 });

const SalesTarget = mongoose.model('SalesTarget', salesTargetSchema);

export default SalesTarget;

