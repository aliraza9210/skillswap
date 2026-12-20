import { Router } from 'express';
import * as reviewController from '../controllers/review.controller';
import { verifyJWT } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate.middleware';
import { createReviewSchema } from '../validators/review.validator';

const router = Router();

// Publicly viewable reviews
router.get('/user/:userId', reviewController.getUserReviews);

// Authenticated: submit review
router.post('/', verifyJWT, validate(createReviewSchema), reviewController.createReview);

export default router;
