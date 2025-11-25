import express from 'express';
import {
  getTestDrives,
  getTestDriveById,
  createTestDrive,
  updateTestDrive,
} from '../controllers/testDriveController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getTestDrives);
router.get('/:id', getTestDriveById);
router.post('/', createTestDrive);
router.patch('/:id', updateTestDrive);

export default router;

