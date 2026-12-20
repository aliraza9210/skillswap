import { Router } from 'express';
import * as sessionController from '../controllers/session.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createSessionSchema,
  updateSessionSchema,
  cancelSessionSchema,
} from '../validators/session.validator';

const router = Router();

router.use(verifyJWT);

router.post('/', validate(createSessionSchema), sessionController.createSession);
router.get('/', sessionController.getSessions);
router.get('/:id', sessionController.getSession);
router.patch('/:id', validate(updateSessionSchema), sessionController.updateSession);
router.patch('/:id/complete', sessionController.completeSession);
router.patch('/:id/cancel', validate(cancelSessionSchema), sessionController.cancelSession);

export default router;
