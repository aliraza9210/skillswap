import { Router } from 'express';
import * as reportController from '../controllers/report.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createReportSchema } from '../validators/review.validator';

const router = Router();

router.use(verifyJWT);
router.post('/', validate(createReportSchema), reportController.createReport);

export default router;
