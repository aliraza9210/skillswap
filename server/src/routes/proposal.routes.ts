import { Router } from 'express';
import * as proposalController from '../controllers/proposal.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createProposalSchema } from '../validators/proposal.validator';

const router = Router();

router.use(verifyJWT);

router.post('/', validate(createProposalSchema), proposalController.createProposal);
router.get('/', proposalController.getProposals);
router.get('/:id', proposalController.getProposal);
router.patch('/:id/accept', proposalController.acceptProposal);
router.patch('/:id/reject', proposalController.rejectProposal);
router.patch('/:id/cancel', proposalController.cancelProposal);

export default router;
