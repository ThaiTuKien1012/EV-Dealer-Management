import express from 'express';
import {
  getSalesTargets,
  getSalesTargetById,
  createSalesTarget,
  updateSalesTarget,
} from '../controllers/salesTargetController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getSalesTargets);
router.get('/:id', getSalesTargetById);
router.post('/', createSalesTarget);
router.patch('/:id', updateSalesTarget);

export default router;

