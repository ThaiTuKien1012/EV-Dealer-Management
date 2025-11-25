import express from 'express';
import {
  getFeedback,
  getFeedbackById,
  createFeedback,
  updateFeedback,
} from '../controllers/feedbackController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getFeedback);
router.get('/:id', getFeedbackById);
router.post('/', createFeedback);
router.patch('/:id', updateFeedback);

export default router;

