import express from 'express';
import { getAdminReports, getManagerReports, getStaffReports } from '../controllers/reportController.js';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin, requireManager } from '../middleware/roles.js';

const router = express.Router();

router.use(authenticate);

router.get('/admin', requireAdmin, getAdminReports);
router.get('/manager', requireManager, getManagerReports);
router.get('/staff', getStaffReports);

export default router;

