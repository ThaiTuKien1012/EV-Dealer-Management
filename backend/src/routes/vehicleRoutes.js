import express from 'express';
import {
  getVehicleModels,
  getVehicleModelById,
  createVehicleModel,
  updateVehicleModel,
  getVehicleVariants,
  getVehicleVariantById,
  createVehicleVariant,
  updateVehicleVariant,
  compareVariants,
} from '../controllers/vehicleController.js';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';

const router = express.Router();

// Public routes (no auth required for viewing)
router.get('/models', getVehicleModels);
router.get('/models/:id', getVehicleModelById);
router.get('/variants', getVehicleVariants);
router.get('/variants/:id', getVehicleVariantById);
router.post('/compare', compareVariants);

// Protected routes (Admin only for create/update)
router.use(authenticate);

router.post('/models', requireAdmin, createVehicleModel);
router.patch('/models/:id', requireAdmin, updateVehicleModel);
router.post('/variants', requireAdmin, createVehicleVariant);
router.patch('/variants/:id', requireAdmin, updateVehicleVariant);

export default router;

