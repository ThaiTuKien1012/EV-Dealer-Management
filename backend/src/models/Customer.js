import mongoose from 'mongoose';
import { CUSTOMER_TYPE } from '../utils/constants.js';

const customerSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
    },
    address: {
      type: String,
      trim: true,
    },
    type: {
      type: String,
      enum: Object.values(CUSTOMER_TYPE),
      default: CUSTOMER_TYPE.LEAD,
    },
    dealership: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dealership',
      required: true,
    },
    assignedStaff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    note: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

customerSchema.index({ dealership: 1 });
customerSchema.index({ assignedStaff: 1 });
customerSchema.index({ phone: 1 });
customerSchema.index({ email: 1 });

const Customer = mongoose.model('Customer', customerSchema);

export default Customer;

