import mongoose from 'mongoose';

const vehicleModelSchema = new mongoose.Schema(
  {
    brand: {
      type: String,
      required: true,
      trim: true,
    },
    modelName: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

vehicleModelSchema.index({ brand: 1, modelName: 1 });
vehicleModelSchema.index({ category: 1 });

const VehicleModel = mongoose.model('VehicleModel', vehicleModelSchema);

export default VehicleModel;

