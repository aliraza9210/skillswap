import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { avatarUpload, handleMulterError } from '../middlewares/upload.middleware';
import { uploadLimiter } from '../middlewares/rateLimit.middleware';
import {
  updateProfileSchema,
  updateSkillsSchema,
  updateAvailabilitySchema,
} from '../validators/user.validator';

const router = Router();

router.use(verifyJWT);

router.get('/me', userController.getMe);
router.patch('/me', validate(updateProfileSchema), userController.updateMe);
router.patch('/me/avatar', uploadLimiter, avatarUpload, handleMulterError, userController.uploadAvatar);
router.patch('/me/skills', validate(updateSkillsSchema), userController.updateSkills);
router.patch('/me/availability', validate(updateAvailabilitySchema), userController.updateAvailability);
router.get('/discover', userController.discoverUsers);
router.get('/:id', userController.getUserById);

export default router;
