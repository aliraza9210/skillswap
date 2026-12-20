import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Review } from '../models/Review.model';
import { Agreement } from '../models/Agreement.model';
import { User } from '../models/User.model';
import { notificationService } from '../services/notification.service';

export const createReview = asyncHandler(async (req: Request, res: Response) => {
  const { agreementId, revieweeId, ratings, comment } = req.body;
  const reviewerId = req.user!._id;

  if (reviewerId === revieweeId) throw new ApiError(400, 'Cannot review yourself');

  const agreement = await Agreement.findById(agreementId);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (agreement.status !== 'completed') {
    throw new ApiError(400, 'Can only submit reviews for completed exchanges');
  }

  const isParticipant = agreement.participants.some((p) => String(p.user) === reviewerId);
  const isRevieweeParticipant = agreement.participants.some((p) => String(p.user) === revieweeId);

  if (!isParticipant || !isRevieweeParticipant) {
    throw new ApiError(403, 'Both users must be participants in the agreement');
  }

  const existing = await Review.findOne({ agreement: agreementId, reviewer: reviewerId });
  if (existing) throw new ApiError(409, 'You have already submitted a review for this exchange');

  const review = await Review.create({
    agreement: agreementId,
    reviewer: reviewerId,
    reviewee: revieweeId,
    ratings,
    comment,
  });

  // Recalculate target user average rating
  const userReviews = await Review.find({ reviewee: revieweeId });
  const avgRating =
    userReviews.length > 0
      ? userReviews.reduce((acc, r) => acc + (r.ratings?.overall || 0), 0) / userReviews.length
      : ratings.overall;

  await User.findByIdAndUpdate(revieweeId, {
    'stats.rating': Math.round(avgRating * 10) / 10,
    'stats.totalReviews': userReviews.length,
  });

  const reviewer = await User.findById(reviewerId).lean();
  notificationService.create(
    revieweeId,
    'review_received',
    'New Review Received ⭐',
    `${reviewer?.profile?.fullName || 'Someone'} left you a ${ratings.overall}★ review!`,
    { reviewId: (review as any)._id, agreementId },
    `/profile`
  ).catch(() => {});

  const populated = await review.populate('reviewer', 'profile username');
  res.status(201).json(new ApiResponse(201, { review: populated }, 'Review submitted successfully'));
});

export const getUserReviews = asyncHandler(async (req: Request, res: Response) => {
  const { userId } = req.params;

  const reviews = await Review.find({ reviewee: userId as any, isPublic: true })
    .populate('reviewer', 'profile username stats')
    .populate('agreement', 'title')
    .sort({ createdAt: -1 })
    .lean();

  res.json(new ApiResponse(200, { reviews }, 'Reviews retrieved'));
});
