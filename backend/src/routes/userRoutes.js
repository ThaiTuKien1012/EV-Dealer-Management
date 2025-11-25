import express from 'express';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/userController.js';
import { authenticate } from '../middleware/auth.js';
import { requireAdmin } from '../middleware/roles.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Get all users
router.get('/', getUsers);

// Get user by ID
router.get('/:id', getUserById);

// Create user (Admin only)
router.post('/', requireAdmin, createUser);

// Update user
router.patch('/:id', updateUser);

// Delete user (Admin only)
router.delete('/:id', requireAdmin, deleteUser);

export default router;

