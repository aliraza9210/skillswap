import { Router } from 'express';
import * as matchController from '../controllers/match.controller';
import { verifyJWT } from '../middlewares/auth.middleware';

const router = Router();

router.use(verifyJWT);

router.get('/', matchController.getMatches);
router.get('/:userId', matchController.getMatchWithUser);

export default router;
