import { Router } from 'express';
import * as lectureController from '../controllers/lecture.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { videoUpload, handleMulterError } from '../middlewares/upload.middleware';
import { uploadLimiter } from '../middlewares/rateLimit.middleware';

const router = Router();

router.use(verifyJWT);

router.post('/', uploadLimiter, videoUpload, handleMulterError, lectureController.uploadLecture);
router.get('/', lectureController.getLectures);
router.get('/:id', lectureController.getLecture);
router.patch('/:id/progress', lectureController.updateProgress);
router.delete('/:id', lectureController.deleteLecture);

export default router;
