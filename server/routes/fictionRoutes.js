import express from 'express';
import {
    getFictions,
    getFictionById,
    getMyFictions,
    createFiction,
    updateFiction,
    deleteFiction,
} from '../controllers/fictionController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getFictions);
router.get('/my', protect, getMyFictions);
router.get('/:id', getFictionById);
router.post('/', protect, createFiction);
router.put('/:id', protect, updateFiction);
router.delete('/:id', protect, deleteFiction);

export default router;
