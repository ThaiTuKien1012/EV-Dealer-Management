import mongoose from 'mongoose';
import { DEALERSHIP_STATUS } from '../utils/constants.js';

const dealershipSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    address: {
      type: String,
      trim: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    region: {
      type: String,
      trim: true,
    },
    status: {
      type: String,
      enum: Object.values(DEALERSHIP_STATUS),
      default: DEALERSHIP_STATUS.ACTIVE,
    },
  },
  {
    timestamps: true,
  }
);

dealershipSchema.index({ code: 1 });
dealershipSchema.index({ status: 1 });

const Dealership = mongoose.model('Dealership', dealershipSchema);

export default Dealership;

