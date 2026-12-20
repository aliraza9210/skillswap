"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteResource = exports.getResources = exports.uploadResource = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Resource_model_1 = require("../models/Resource.model");
const Agreement_model_1 = require("../models/Agreement.model");
const upload_service_1 = require("../services/upload.service");
const fileValidator_1 = require("../utils/fileValidator");
const notification_service_1 = require("../services/notification.service");
const isAgreementParticipant = (agreement, userId) => agreement.participants.some((p) => String(p.user?._id || p.user) === userId);
exports.uploadResource = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    if (!req.file)
        throw new ApiError_1.ApiError(400, 'No file uploaded');
    const validation = (0, fileValidator_1.validateFile)(req.file.originalname, req.file.mimetype, 'resource');
    if (!validation.valid)
        throw new ApiError_1.ApiError(400, validation.error);
    const { agreementId, title, description, skillId } = req.body;
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isAgreementParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    const result = await upload_service_1.uploadService.uploadFile(req.file.buffer, req.file.originalname, `skillswap/resources/${agreementId}`);
    const resource = await Resource_model_1.Resource.create({
        agreement: agreementId,
        uploader: req.user._id,
        title,
        description,
        fileUrl: result.url,
        cloudinaryId: result.publicId,
        fileType: req.file.originalname.split('.').pop()?.toLowerCase(),
        fileName: req.file.originalname,
        fileSize: req.file.size,
        mimeType: req.file.mimetype,
        skill: skillId || undefined,
    });
    const otherParticipant = agreement.participants.find((p) => String(p.user) !== req.user._id);
    if (otherParticipant) {
        notification_service_1.notificationService.create(String(otherParticipant.user), 'resource_uploaded', 'New Learning Resource', `A new resource "${title}" was shared in your exchange`, { resourceId: resource._id, agreementId }, `/agreements/${agreementId}`).catch(() => { });
    }
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { resource }, 'Resource uploaded'));
});
exports.getResources = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { agreementId } = req.query;
    if (!agreementId)
        throw new ApiError_1.ApiError(400, 'agreementId is required');
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isAgreementParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    const resources = await Resource_model_1.Resource.find({ agreement: agreementId })
        .populate('uploader', 'profile username')
        .sort({ createdAt: -1 })
        .lean();
    res.json(new ApiResponse_1.ApiResponse(200, { resources }, 'Resources retrieved'));
});
exports.deleteResource = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const resource = await Resource_model_1.Resource.findById(req.params.id);
    if (!resource)
        throw new ApiError_1.ApiError(404, 'Resource not found');
    if (String(resource.uploader) !== req.user._id)
        throw new ApiError_1.ApiError(403, 'Only uploader can delete');
    if (resource.cloudinaryId) {
        await upload_service_1.uploadService.deleteFile(resource.cloudinaryId, 'raw');
    }
    await resource.deleteOne();
    res.json(new ApiResponse_1.ApiResponse(200, {}, 'Resource deleted'));
});
//# sourceMappingURL=resource.controller.js.map