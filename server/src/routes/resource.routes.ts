import { Router } from 'express';
import * as resourceController from '../controllers/resource.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { resourceUpload, handleMulterError } from '../middlewares/upload.middleware';
import { uploadLimiter } from '../middlewares/rateLimit.middleware';

const router = Router();

router.use(verifyJWT);

router.post('/', uploadLimiter, resourceUpload, handleMulterError, resourceController.uploadResource);
router.get('/', resourceController.getResources);
router.delete('/:id', resourceController.deleteResource);

export default router;
