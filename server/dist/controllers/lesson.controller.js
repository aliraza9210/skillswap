"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLesson = exports.updateLesson = exports.getLessons = exports.createLesson = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Lesson_model_1 = require("../models/Lesson.model");
const Agreement_model_1 = require("../models/Agreement.model");
const isAgreementParticipant = (agreement, userId) => agreement.participants.some((p) => String(p.user?._id || p.user) === userId);
exports.createLesson = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { agreementId, skillId, title, description, lessonNumber, content } = req.body;
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isAgreementParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    const lesson = await Lesson_model_1.Lesson.create({
        agreement: agreementId,
        skill: skillId || undefined,
        creator: req.user._id,
        title,
        description,
        lessonNumber: lessonNumber || 1,
        content: content || [],
        isPublished: true,
    });
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { lesson }, 'Lesson created'));
});
exports.getLessons = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { agreementId } = req.query;
    if (!agreementId)
        throw new ApiError_1.ApiError(400, 'agreementId is required');
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isAgreementParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    const lessons = await Lesson_model_1.Lesson.find({ agreement: agreementId })
        .populate('creator', 'profile username')
        .sort({ lessonNumber: 1 })
        .lean();
    res.json(new ApiResponse_1.ApiResponse(200, { lessons }, 'Lessons retrieved'));
});
exports.updateLesson = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const lesson = await Lesson_model_1.Lesson.findById(req.params.id);
    if (!lesson)
        throw new ApiError_1.ApiError(404, 'Lesson not found');
    if (String(lesson.creator) !== req.user._id)
        throw new ApiError_1.ApiError(403, 'Only creator can update');
    const updated = await Lesson_model_1.Lesson.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(new ApiResponse_1.ApiResponse(200, { lesson: updated }, 'Lesson updated'));
});
exports.deleteLesson = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const lesson = await Lesson_model_1.Lesson.findById(req.params.id);
    if (!lesson)
        throw new ApiError_1.ApiError(404, 'Lesson not found');
    if (String(lesson.creator) !== req.user._id)
        throw new ApiError_1.ApiError(403, 'Only creator can delete');
    await lesson.deleteOne();
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'Lesson deleted'));
});
//# sourceMappingURL=lesson.controller.js.map