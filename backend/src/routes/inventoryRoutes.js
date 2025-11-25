import express from 'express';
import { getInventory, updateInventory } from '../controllers/inventoryController.js';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getInventory);
router.patch('/:id', requireAdmin, updateInventory);

export default router;

