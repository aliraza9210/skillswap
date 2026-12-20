import { Router } from 'express';
import * as agreementController from '../controllers/agreement.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import {
  createAgreementSchema,
  cancelAgreementSchema,
} from '../validators/agreement.validator';

const router = Router();

router.use(verifyJWT);

router.post('/', validate(createAgreementSchema), agreementController.createAgreement);
router.get('/', agreementController.getAgreements);
router.get('/:id', agreementController.getAgreement);
router.patch('/:id/accept', agreementController.acceptAgreement);
router.patch('/:id/complete', agreementController.completeAgreement);
router.patch('/:id/cancel', validate(cancelAgreementSchema), agreementController.cancelAgreement);

export default router;
