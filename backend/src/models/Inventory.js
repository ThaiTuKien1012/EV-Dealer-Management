import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema(
  {
    dealership: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Dealership',
      required: true,
    },
    vehicleVariant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'VehicleVariant',
      required: true,
    },
    stockOnHand: {
      type: Number,
      default: 0,
      min: 0,
    },
    stockReserved: {
      type: Number,
      default: 0,
      min: 0,
    },
    stockInTransit: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Compound unique index
inventorySchema.index({ dealership: 1, vehicleVariant: 1 }, { unique: true });
inventorySchema.index({ dealership: 1 });

const Inventory = mongoose.model('Inventory', inventorySchema);

export default Inventory;

