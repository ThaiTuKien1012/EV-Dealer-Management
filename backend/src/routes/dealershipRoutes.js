import express from 'express';
import {
  getDealerships,
  getDealershipById,
  createDealership,
  updateDealership,
} from '../controllers/dealershipController.js';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get all dealerships
router.get('/', getDealerships);

// Get dealership by ID
router.get('/:id', getDealershipById);

// Create dealership (Admin only)
router.post('/', requireAdmin, createDealership);

// Update dealership
router.patch('/:id', updateDealership);

export default router;

