import express from 'express';
import {
  getPromotions,
  getPromotionById,
  createPromotion,
  updatePromotion,
} from '../controllers/promotionController.js';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';

const router = express.Router();

// Public routes (viewing promotions)
router.get('/', getPromotions);
router.get('/:id', getPromotionById);

// Protected routes (Admin only for create/update)
router.use(authenticate);

router.post('/', requireAdmin, createPromotion);
router.patch('/:id', requireAdmin, updatePromotion);

export default router;

