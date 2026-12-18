import express from 'express';
import {
  getPublicProfile,
  getUserFictions,
  updateProfile,
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Protected routes MUST come before wildcard /:username routes
// otherwise Express would treat "profile" as a username param
router.put('/profile', protect, updateProfile);

// Public routes
router.get('/:username', getPublicProfile);
router.get('/:username/fictions', getUserFictions);

export default router;

