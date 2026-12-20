import { Router } from 'express';
import * as meetingController from '../controllers/meeting.controller';
import { verifyJWT } from '../middlewares/auth.middleware';

const router = Router();

router.use(verifyJWT);

router.post('/create', meetingController.createMeeting);
router.get('/providers', meetingController.getMeetingProviders);
router.get('/whatsapp/:sessionId', meetingController.generateWhatsAppShare);

export default router;
