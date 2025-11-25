import mongoose from 'mongoose';
import { CONTRACT_STATUS } from '../utils/constants.js';

const contractSchema = new mongoose.Schema(
  {
    contractCode: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    signDate: {
      type: Date,
    },
    status: {
      type: String,
      enum: Object.values(CONTRACT_STATUS),
      default: CONTRACT_STATUS.DRAFT,
    },
    fileUrl: {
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

contractSchema.index({ contractCode: 1 });
contractSchema.index({ order: 1 });
contractSchema.index({ status: 1 });

const Contract = mongoose.model('Contract', contractSchema);

export default Contract;

