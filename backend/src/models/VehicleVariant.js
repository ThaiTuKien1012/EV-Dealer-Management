import mongoose from 'mongoose';
import { VEHICLE_STATUS } from '../utils/constants.js';

const vehicleVariantSchema = new mongoose.Schema(
  {
    model: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'VehicleModel',
      required: true,
    },
    variantName: {
      type: String,
      required: true,
      trim: true,
    },
    batteryCapacity: {
      type: Number,
      required: true,
    },
    rangeKm: {
      type: Number,
      required: true,
    },
    priceRetail: {
      type: Number,
      required: true,
      min: 0,
    },
    priceWholesale: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: Object.values(VEHICLE_STATUS),
      default: VEHICLE_STATUS.ACTIVE,
    },
  },
  {
    timestamps: true,
  }
);

vehicleVariantSchema.index({ model: 1 });
vehicleVariantSchema.index({ status: 1 });
vehicleVariantSchema.index({ priceRetail: 1 });

const VehicleVariant = mongoose.model('VehicleVariant', vehicleVariantSchema);

export default VehicleVariant;

