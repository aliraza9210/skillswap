"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLecture = exports.updateProgress = exports.getLecture = exports.getLectures = exports.uploadLecture = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Lecture_model_1 = require("../models/Lecture.model");
const Agreement_model_1 = require("../models/Agreement.model");
const upload_service_1 = require("../services/upload.service");
const fileValidator_1 = require("../utils/fileValidator");
const notification_service_1 = require("../services/notification.service");
const isAgreementParticipant = (agreement, userId) => agreement.participants.some((p) => String(p.user?._id || p.user) === userId);
exports.uploadLecture = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.file)
        throw new ApiError_1.ApiError(400, 'No video file uploaded');
    const validation = (0, fileValidator_1.validateFile)(req.file.originalname, req.file.mimetype, 'video');
    if (!validation.valid)
        throw new ApiError_1.ApiError(400, validation.error);
    const { agreementId, lessonId, sessionId, title, description, visibility } = req.body;
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isAgreementParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    const result = await upload_service_1.uploadService.uploadVideo(req.file.buffer, `skillswap/lectures/${agreementId}`);
    const lecture = await Lecture_model_1.Lecture.create({
        lesson: lessonId || undefined,
        session: sessionId || undefined,
        agreement: agreementId,
        uploader: req.user._id,
        title,
        description,
        videoUrl: result.url,
        cloudinaryId: result.publicId,
        duration: result.duration,
        size: result.size,
        format: result.format,
        visibility: visibility || 'participants',
    });
    const otherParticipant = agreement.participants.find((p) => String(p.user) !== req.user._id);
    if (otherParticipant) {
        notification_service_1.notificationService.create(String(otherParticipant.user), 'lecture_uploaded', 'New Lecture Uploaded', `A new lecture "${title}" has been uploaded to your exchange`, { lectureId: lecture._id, agreementId }, `/agreements/${agreementId}`).catch(() => { });
    }
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { lecture }, 'Lecture uploaded'));
});
exports.getLectures = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { agreementId } = req.query;
    if (!agreementId)
        throw new ApiError_1.ApiError(400, 'agreementId is required');
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isAgreementParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    const lectures = await Lecture_model_1.Lecture.find({ agreement: agreementId })
        .populate('uploader', 'profile username')
        .sort({ createdAt: -1 })
        .lean();
    res.json(new ApiResponse_1.ApiResponse(200, { lectures }, 'Lectures retrieved'));
});
exports.getLecture = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const lecture = await Lecture_model_1.Lecture.findById(req.params.id)
        .populate('uploader', 'profile username')
        .populate('agreement');
    if (!lecture)
        throw new ApiError_1.ApiError(404, 'Lecture not found');
    const agreement = await Agreement_model_1.Agreement.findById(lecture.agreement);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isAgreementParticipant(agreement, req.user._id)) {
        throw new ApiError_1.ApiError(403, 'You do not have access to this lecture');
    }
    const signedUrl = lecture.cloudinaryId
        ? upload_service_1.uploadService.generateSignedUrl(lecture.cloudinaryId, 4 * 60 * 60)
        : lecture.videoUrl;
    const userProgress = lecture.progress.find((p) => String(p.user) === req.user._id);
    res.json(new ApiResponse_1.ApiResponse(200, {
        lecture: {
            ...lecture.toObject(),
            videoUrl: signedUrl,
            userProgress: userProgress || { watchedPercent: 0, lastPosition: 0, completed: false },
        },
    }, 'Lecture retrieved'));
});
exports.updateProgress = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { watchedPercent, lastPosition, completed } = req.body;
    const lectureId = req.params.id;
    const userId = req.user._id;
    const lecture = await Lecture_model_1.Lecture.findById(lectureId);
    if (!lecture)
        throw new ApiError_1.ApiError(404, 'Lecture not found');
    const agreement = await Agreement_model_1.Agreement.findById(lecture.agreement);
    if (!agreement || !isAgreementParticipant(agreement, userId)) {
        throw new ApiError_1.ApiError(403, 'Access denied');
    }
    const existingIdx = lecture.progress.findIndex((p) => String(p.user) === userId);
    if (existingIdx >= 0) {
        lecture.progress[existingIdx].watchedPercent = watchedPercent ?? lecture.progress[existingIdx].watchedPercent;
        lecture.progress[existingIdx].lastPosition = lastPosition ?? lecture.progress[existingIdx].lastPosition;
        lecture.progress[existingIdx].completed = completed ?? lecture.progress[existingIdx].completed;
        lecture.progress[existingIdx].lastWatched = new Date();
    }
    else {
        lecture.progress.push({
            user: userId,
            watchedPercent: watchedPercent || 0,
            lastPosition: lastPosition || 0,
            completed: completed || false,
            lastWatched: new Date(),
        });
    }
    await lecture.save();
    res.json(new ApiResponse_1.ApiResponse(200, { progress: lecture.progress.find((p) => String(p.user) === userId) }, 'Progress updated'));
});
exports.deleteLecture = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const lecture = await Lecture_model_1.Lecture.findById(req.params.id);
    if (!lecture)
        throw new ApiError_1.ApiError(404, 'Lecture not found');
    if (String(lecture.uploader) !== req.user._id)
        throw new ApiError_1.ApiError(403, 'Only uploader can delete');
    if (lecture.cloudinaryId) {
        await upload_service_1.uploadService.deleteFile(lecture.cloudinaryId, 'video');
    }
    await lecture.deleteOne();
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'Lecture deleted'));
});
//# sourceMappingURL=lecture.controller.js.map