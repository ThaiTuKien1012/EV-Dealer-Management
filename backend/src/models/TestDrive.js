import mongoose from 'mongoose';
import { TEST_DRIVE_STATUS } from '../utils/constants.js';

const testDriveSchema = new mongoose.Schema(
  {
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
    scheduledAt: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(TEST_DRIVE_STATUS),
      default: TEST_DRIVE_STATUS.BOOKED,
    },
    location: {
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

testDriveSchema.index({ customer: 1 });
testDriveSchema.index({ salesStaff: 1 });
testDriveSchema.index({ dealership: 1 });
testDriveSchema.index({ scheduledAt: 1 });
testDriveSchema.index({ status: 1 });

const TestDrive = mongoose.model('TestDrive', testDriveSchema);

export default TestDrive;

