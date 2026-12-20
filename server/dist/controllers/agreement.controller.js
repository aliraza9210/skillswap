"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelAgreement = exports.completeAgreement = exports.acceptAgreement = exports.getAgreement = exports.getAgreements = exports.createAgreement = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Agreement_model_1 = require("../models/Agreement.model");
const Proposal_model_1 = require("../models/Proposal.model");
const notification_service_1 = require("../services/notification.service");
const email_service_1 = require("../services/email.service");
const User_model_1 = require("../models/User.model");
const pagination_1 = require("../utils/pagination");
const isParticipant = (agreement, userId) => agreement.participants.some((p) => String(p.user?._id || p.user) === userId);
exports.createAgreement = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { proposalId, title, terms, durationDays, meetingProvider } = req.body;
    const proposal = await Proposal_model_1.Proposal.findById(proposalId)
        .populate('sender', 'profile')
        .populate('receiver', 'profile')
        .populate('skillOffered', 'name')
        .populate('skillRequested', 'name');
    if (!proposal)
        throw new ApiError_1.ApiError(404, 'Proposal not found');
    if (proposal.status !== 'accepted')
        throw new ApiError_1.ApiError(400, 'Proposal must be accepted first');
    const userId = req.user._id;
    const isSender = String(proposal.sender._id) === userId;
    const isReceiver = String(proposal.receiver._id) === userId;
    if (!isSender && !isReceiver)
        throw new ApiError_1.ApiError(403, 'Access denied');
    const existing = await Agreement_model_1.Agreement.findOne({ proposal: proposalId });
    if (existing)
        throw new ApiError_1.ApiError(409, 'Agreement already exists for this proposal');
    const agreement = await Agreement_model_1.Agreement.create({
        proposal: proposalId,
        participants: [
            {
                user: proposal.sender._id,
                skillToTeach: proposal.skillOffered,
                skillToLearn: proposal.skillRequested,
                totalSessions: proposal.sessions,
                role: 'initiator',
            },
            {
                user: proposal.receiver._id,
                skillToTeach: proposal.skillRequested,
                skillToLearn: proposal.skillOffered,
                totalSessions: proposal.sessions,
                role: 'responder',
            },
        ],
        title,
        terms,
        durationDays,
        meetingProvider: meetingProvider || proposal.meetingPreference,
        activityLog: [{ action: 'agreement_created', user: userId, timestamp: new Date() }],
    });
    const otherPartyId = isSender ? String(proposal.receiver._id) : String(proposal.sender._id);
    notification_service_1.notificationService.create(otherPartyId, 'agreement_created', 'Skill Exchange Agreement Created', `An agreement for "${title}" is ready for your acceptance`, { agreementId: agreement._id }, `/agreements/${agreement._id}`).catch(() => { });
    const populated = await agreement.populate([
        { path: 'participants.user', select: 'profile username stats verification' },
        { path: 'participants.skillToTeach', select: 'name slug' },
        { path: 'participants.skillToLearn', select: 'name slug' },
    ]);
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { agreement: populated }, 'Agreement created'));
});
exports.getAgreements = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { page, limit, skip } = (0, pagination_1.getPagination)(req.query);
    const { status } = req.query;
    const userId = req.user._id;
    const query = { 'participants.user': userId };
    if (status)
        query.status = status;
    const [agreements, total] = await Promise.all([
        Agreement_model_1.Agreement.find(query)
            .populate('participants.user', 'profile username stats verification')
            .populate('participants.skillToTeach', 'name slug')
            .populate('participants.skillToLearn', 'name slug')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        Agreement_model_1.Agreement.countDocuments(query),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, { agreements, meta: (0, pagination_1.buildPaginationMeta)(total, page, limit) }, 'Agreements retrieved'));
});
exports.getAgreement = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const agreement = await Agreement_model_1.Agreement.findById(req.params.id)
        .populate('participants.user', 'profile username stats verification')
        .populate('participants.skillToTeach', 'name slug category')
        .populate('participants.skillToLearn', 'name slug category');
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isParticipant(agreement, req.user._id)) {
        throw new ApiError_1.ApiError(403, 'Access denied');
    }
    res.json(new ApiResponse_1.ApiResponse(200, { agreement }, 'Agreement retrieved'));
});
exports.acceptAgreement = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const agreement = await Agreement_model_1.Agreement.findById(req.params.id);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    if (agreement.status !== 'pending_acceptance')
        throw new ApiError_1.ApiError(400, 'Agreement is not pending acceptance');
    const userId = req.user._id;
    if (agreement.acceptedBy.some((id) => String(id) === userId)) {
        throw new ApiError_1.ApiError(400, 'You have already accepted this agreement');
    }
    agreement.acceptedBy.push(userId);
    agreement.activityLog.push({ action: 'user_accepted', user: userId, timestamp: new Date() });
    if (agreement.acceptedBy.length >= 2) {
        agreement.status = 'active';
        agreement.startDate = new Date();
        if (agreement.durationDays) {
            agreement.endDate = new Date(Date.now() + agreement.durationDays * 24 * 60 * 60 * 1000);
        }
        agreement.activityLog.push({ action: 'agreement_activated', user: userId, timestamp: new Date() });
        for (const participant of agreement.participants) {
            const participantId = String(participant.user);
            notification_service_1.notificationService.create(participantId, 'agreement_accepted', 'Exchange Agreement Active! 🎉', 'Both parties accepted. Your skill exchange is now active!', { agreementId: agreement._id }, `/agreements/${agreement._id}`).catch(() => { });
        }
    }
    await agreement.save();
    res.json(new ApiResponse_1.ApiResponse(200, { agreement }, agreement.status === 'active' ? 'Agreement activated!' : 'Acceptance recorded'));
});
exports.completeAgreement = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const agreement = await Agreement_model_1.Agreement.findById(req.params.id)
        .populate('participants.user', 'profile email');
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    if (agreement.status !== 'active')
        throw new ApiError_1.ApiError(400, 'Only active agreements can be completed');
    agreement.status = 'completed';
    agreement.completedAt = new Date();
    agreement.activityLog.push({ action: 'agreement_completed', user: req.user._id, timestamp: new Date() });
    await agreement.save();
    for (const participant of agreement.participants) {
        if (participant.user) {
            const pUser = participant.user;
            await User_model_1.User.findByIdAndUpdate(pUser._id, {
                $inc: { 'stats.completedExchanges': 1 },
            });
            email_service_1.emailService.sendAgreementCompleted(pUser, agreement.title).catch(() => { });
            notification_service_1.notificationService.create(String(pUser._id), 'agreement_completed', 'Exchange Complete! 🎓', `Your exchange "${agreement.title}" has been completed. Please leave a review!`, { agreementId: agreement._id }, `/agreements/${agreement._id}`).catch(() => { });
        }
    }
    res.json(new ApiResponse_1.ApiResponse(200, { agreement }, 'Agreement completed'));
});
exports.cancelAgreement = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const agreement = await Agreement_model_1.Agreement.findById(req.params.id);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (!isParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    if (['completed', 'cancelled'].includes(agreement.status)) {
        throw new ApiError_1.ApiError(400, `Cannot cancel a ${agreement.status} agreement`);
    }
    agreement.status = 'cancelled';
    agreement.activityLog.push({
        action: 'agreement_cancelled',
        user: req.user._id,
        timestamp: new Date(),
        metadata: { reason: req.body.reason },
    });
    await agreement.save();
    res.json(new ApiResponse_1.ApiResponse(200, { agreement }, 'Agreement cancelled'));
});
//# sourceMappingURL=agreement.controller.js.map