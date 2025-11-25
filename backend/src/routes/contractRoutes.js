import express from 'express';
import {
  getContracts,
  getContractById,
  createContract,
  updateContract,
} from '../controllers/contractController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate);

router.get('/', getContracts);
router.get('/:id', getContractById);
router.post('/', createContract);
router.patch('/:id', updateContract);

export default router;

