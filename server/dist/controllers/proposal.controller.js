"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelProposal = exports.rejectProposal = exports.acceptProposal = exports.getProposal = exports.getProposals = exports.createProposal = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Proposal_model_1 = require("../models/Proposal.model");
const notification_service_1 = require("../services/notification.service");
const email_service_1 = require("../services/email.service");
const User_model_1 = require("../models/User.model");
const Skill_model_1 = require("../models/Skill.model");
const pagination_1 = require("../utils/pagination");
exports.createProposal = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { receiverId, skillOfferedId, skillRequestedId, message, sessions, sessionDuration, preferredDays, preferredTime, timezone, startDate, endDate, meetingPreference, } = req.body;
    const senderId = req.user._id;
    if (senderId === receiverId)
        throw new ApiError_1.ApiError(400, 'Cannot send proposal to yourself');
    // Check receiver exists
    const receiver = await User_model_1.User.findById(receiverId);
    if (!receiver || !receiver.isActive)
        throw new ApiError_1.ApiError(404, 'User not found');
    // Check no existing pending proposal between these two for same skills
    const existing = await Proposal_model_1.Proposal.findOne({
        sender: senderId,
        receiver: receiverId,
        skillOffered: skillOfferedId,
        skillRequested: skillRequestedId,
        status: 'pending',
    });
    if (existing)
        throw new ApiError_1.ApiError(409, 'You already have a pending proposal for this skill exchange');
    const proposal = await Proposal_model_1.Proposal.create({
        sender: senderId,
        receiver: receiverId,
        skillOffered: skillOfferedId,
        skillRequested: skillRequestedId,
        message,
        sessions,
        sessionDuration,
        preferredDays,
        preferredTime,
        timezone,
        startDate,
        endDate,
        meetingPreference,
    });
    const [sender, skillOffered, skillRequested] = await Promise.all([
        User_model_1.User.findById(senderId).lean(),
        Skill_model_1.Skill.findById(skillOfferedId).lean(),
        Skill_model_1.Skill.findById(skillRequestedId).lean(),
    ]);
    // Notify receiver
    notification_service_1.notificationService.create(receiverId, 'new_proposal', 'New Skill Exchange Proposal', `${sender?.profile?.fullName || 'Someone'} wants to exchange ${skillOffered?.name} for ${skillRequested?.name}`, { proposalId: proposal._id }, `/proposals`).catch(() => { });
    // Send email async
    email_service_1.emailService.sendProposalReceived(receiver, sender, skillOffered?.name || '', skillRequested?.name || '', proposal._id.toString()).catch(() => { });
    const populated = await proposal.populate([
        { path: 'sender', select: 'profile username stats verification' },
        { path: 'receiver', select: 'profile username stats verification' },
        { path: 'skillOffered', select: 'name slug category' },
        { path: 'skillRequested', select: 'name slug category' },
    ]);
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { proposal: populated }, 'Proposal sent'));
});
exports.getProposals = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { page, limit, skip } = (0, pagination_1.getPagination)(req.query);
    const { status, type } = req.query;
    const userId = req.user._id;
    const query = {};
    if (type === 'sent')
        query.sender = userId;
    else if (type === 'received')
        query.receiver = userId;
    else
        query.$or = [{ sender: userId }, { receiver: userId }];
    if (status)
        query.status = status;
    const [proposals, total] = await Promise.all([
        Proposal_model_1.Proposal.find(query)
            .populate('sender', 'profile username stats verification')
            .populate('receiver', 'profile username stats verification')
            .populate('skillOffered', 'name slug category')
            .populate('skillRequested', 'name slug category')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        Proposal_model_1.Proposal.countDocuments(query),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, { proposals, meta: (0, pagination_1.buildPaginationMeta)(total, page, limit) }, 'Proposals retrieved'));
});
exports.getProposal = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const proposal = await Proposal_model_1.Proposal.findById(req.params.id)
        .populate('sender', 'profile username stats verification')
        .populate('receiver', 'profile username stats verification')
        .populate('skillOffered', 'name slug category')
        .populate('skillRequested', 'name slug category');
    if (!proposal)
        throw new ApiError_1.ApiError(404, 'Proposal not found');
    const userId = req.user._id;
    const isSender = String(proposal.sender._id) === userId;
    const isReceiver = String(proposal.receiver._id) === userId;
    if (!isSender && !isReceiver)
        throw new ApiError_1.ApiError(403, 'Access denied');
    res.json(new ApiResponse_1.ApiResponse(200, { proposal }, 'Proposal retrieved'));
});
exports.acceptProposal = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const proposal = await Proposal_model_1.Proposal.findById(req.params.id)
        .populate('sender', 'profile email')
        .populate('receiver', 'profile email')
        .populate('skillOffered', 'name')
        .populate('skillRequested', 'name');
    if (!proposal)
        throw new ApiError_1.ApiError(404, 'Proposal not found');
    if (String(proposal.receiver._id) !== req.user._id)
        throw new ApiError_1.ApiError(403, 'Only receiver can accept');
    if (proposal.status !== 'pending')
        throw new ApiError_1.ApiError(400, `Cannot accept a ${proposal.status} proposal`);
    proposal.status = 'accepted';
    proposal.statusHistory.push({ status: 'accepted', changedAt: new Date(), changedBy: req.user._id });
    await proposal.save();
    // Notify sender
    notification_service_1.notificationService.create(String(proposal.sender._id), 'proposal_accepted', 'Proposal Accepted!', `${proposal.receiver.profile?.fullName} accepted your skill exchange proposal`, { proposalId: proposal._id }, `/proposals`).catch(() => { });
    email_service_1.emailService.sendProposalAccepted(proposal.sender, proposal.receiver).catch(() => { });
    res.json(new ApiResponse_1.ApiResponse(200, { proposal }, 'Proposal accepted'));
});
exports.rejectProposal = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const proposal = await Proposal_model_1.Proposal.findById(req.params.id);
    if (!proposal)
        throw new ApiError_1.ApiError(404, 'Proposal not found');
    if (String(proposal.receiver) !== req.user._id)
        throw new ApiError_1.ApiError(403, 'Only receiver can reject');
    if (proposal.status !== 'pending')
        throw new ApiError_1.ApiError(400, `Cannot reject a ${proposal.status} proposal`);
    proposal.status = 'rejected';
    proposal.statusHistory.push({ status: 'rejected', changedAt: new Date(), changedBy: req.user._id });
    await proposal.save();
    notification_service_1.notificationService.create(String(proposal.sender), 'proposal_rejected', 'Proposal Declined', 'Your skill exchange proposal was not accepted', { proposalId: proposal._id }).catch(() => { });
    res.json(new ApiResponse_1.ApiResponse(200, { proposal }, 'Proposal rejected'));
});
exports.cancelProposal = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const proposal = await Proposal_model_1.Proposal.findById(req.params.id);
    if (!proposal)
        throw new ApiError_1.ApiError(404, 'Proposal not found');
    if (String(proposal.sender) !== req.user._id)
        throw new ApiError_1.ApiError(403, 'Only sender can cancel');
    if (proposal.status !== 'pending')
        throw new ApiError_1.ApiError(400, `Cannot cancel a ${proposal.status} proposal`);
    proposal.status = 'cancelled';
    proposal.statusHistory.push({ status: 'cancelled', changedAt: new Date(), changedBy: req.user._id });
    await proposal.save();
    res.json(new ApiResponse_1.ApiResponse(200, { proposal }, 'Proposal cancelled'));
});
//# sourceMappingURL=proposal.controller.js.map