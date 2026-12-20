"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserReviews = exports.createReview = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Review_model_1 = require("../models/Review.model");
const Agreement_model_1 = require("../models/Agreement.model");
const User_model_1 = require("../models/User.model");
const notification_service_1 = require("../services/notification.service");
exports.createReview = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { agreementId, revieweeId, ratings, comment } = req.body;
    const reviewerId = req.user._id;
    if (reviewerId === revieweeId)
        throw new ApiError_1.ApiError(400, 'Cannot review yourself');
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (agreement.status !== 'completed') {
        throw new ApiError_1.ApiError(400, 'Can only submit reviews for completed exchanges');
    }
    const isParticipant = agreement.participants.some((p) => String(p.user) === reviewerId);
    const isRevieweeParticipant = agreement.participants.some((p) => String(p.user) === revieweeId);
    if (!isParticipant || !isRevieweeParticipant) {
        throw new ApiError_1.ApiError(403, 'Both users must be participants in the agreement');
    }
    const existing = await Review_model_1.Review.findOne({ agreement: agreementId, reviewer: reviewerId });
    if (existing)
        throw new ApiError_1.ApiError(409, 'You have already submitted a review for this exchange');
    const review = await Review_model_1.Review.create({
        agreement: agreementId,
        reviewer: reviewerId,
        reviewee: revieweeId,
        ratings,
        comment,
    });
    // Recalculate target user average rating
    const userReviews = await Review_model_1.Review.find({ reviewee: revieweeId });
    const avgRating = userReviews.length > 0
        ? userReviews.reduce((acc, r) => acc + (r.ratings?.overall || 0), 0) / userReviews.length
        : ratings.overall;
    await User_model_1.User.findByIdAndUpdate(revieweeId, {
        'stats.rating': Math.round(avgRating * 10) / 10,
        'stats.totalReviews': userReviews.length,
    });
    const reviewer = await User_model_1.User.findById(reviewerId).lean();
    notification_service_1.notificationService.create(revieweeId, 'review_received', 'New Review Received ⭐', `${reviewer?.profile?.fullName || 'Someone'} left you a ${ratings.overall}★ review!`, { reviewId: review._id, agreementId }, `/profile`).catch(() => { });
    const populated = await review.populate('reviewer', 'profile username');
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { review: populated }, 'Review submitted successfully'));
});
exports.getUserReviews = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { userId } = req.params;
    const reviews = await Review_model_1.Review.find({ reviewee: userId, isPublic: true })
        .populate('reviewer', 'profile username stats')
        .populate('agreement', 'title')
        .sort({ createdAt: -1 })
        .lean();
    res.json(new ApiResponse_1.ApiResponse(200, { reviews }, 'Reviews retrieved'));
});
//# sourceMappingURL=review.controller.js.map