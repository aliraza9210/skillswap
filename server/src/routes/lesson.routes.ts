import { Router } from 'express';
import * as lessonController from '../controllers/lesson.controller';
import { verifyJWT } from '../middlewares/auth.middleware';

const router = Router();

router.use(verifyJWT);

router.post('/', lessonController.createLesson);
router.get('/', lessonController.getLessons);
router.patch('/:id', lessonController.updateLesson);
router.delete('/:id', lessonController.deleteLesson);

export default router;
