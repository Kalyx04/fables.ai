import express from 'express';
import {
  getChaptersByFiction,
  getChapterById,
  createChapter,
  updateDraft,
  publishChapter,
  deleteChapter,
} from '../controllers/chapterController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/fiction/:fictionId', getChaptersByFiction);
router.get('/:id', getChapterById);
router.post('/', protect, createChapter);
router.put('/:id/draft', protect, updateDraft);
router.put('/:id/publish', protect, publishChapter);
router.delete('/:id', protect, deleteChapter);

export default router;
