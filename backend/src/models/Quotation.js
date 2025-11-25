import mongoose from 'mongoose';
import { QUOTATION_STATUS } from '../utils/constants.js';

const quotationSchema = new mongoose.Schema(
  {
    quotationCode: {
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
    vehicleVariant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'VehicleVariant',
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
    price: {
      type: Number,
      required: true,
      min: 0,
    },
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
    validUntil: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(QUOTATION_STATUS),
      default: QUOTATION_STATUS.DRAFT,
    },
  },
  {
    timestamps: true,
  }
);

quotationSchema.index({ quotationCode: 1 });
quotationSchema.index({ customer: 1 });
quotationSchema.index({ salesStaff: 1 });
quotationSchema.index({ status: 1 });
quotationSchema.index({ validUntil: 1 });

const Quotation = mongoose.model('Quotation', quotationSchema);

export default Quotation;

