"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelSession = exports.completeSession = exports.updateSession = exports.getSession = exports.getSessions = exports.createSession = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Session_model_1 = require("../models/Session.model");
const Agreement_model_1 = require("../models/Agreement.model");
const notification_service_1 = require("../services/notification.service");
const User_model_1 = require("../models/User.model");
const pagination_1 = require("../utils/pagination");
const isAgreementParticipant = (agreement, userId) => agreement.participants.some((p) => String(p.user?._id || p.user) === userId);
exports.createSession = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { agreementId, title, description, sessionNumber, date, startTime, duration, timezone, meetingProvider, meetingUrl, meetingId, passcode, whatsappNumber, classroomCode, recordingUrl, } = req.body;
    const agreement = await Agreement_model_1.Agreement.findById(agreementId);
    if (!agreement)
        throw new ApiError_1.ApiError(404, 'Agreement not found');
    if (agreement.status !== 'active')
        throw new ApiError_1.ApiError(400, 'Agreement must be active to schedule sessions');
    if (!isAgreementParticipant(agreement, req.user._id))
        throw new ApiError_1.ApiError(403, 'Access denied');
    const sessionDate = new Date(date);
    if (sessionDate < new Date(Date.now() - 24 * 60 * 60 * 1000)) {
        throw new ApiError_1.ApiError(400, 'Cannot schedule a session in the past');
    }
    const myParticipant = agreement.participants.find((p) => String(p.user) === req.user._id);
    const otherParticipant = agreement.participants.find((p) => String(p.user) !== req.user._id);
    // Auto-format WhatsApp video link if provider is whatsapp
    let finalMeetingUrl = meetingUrl || '';
    if (meetingProvider === 'whatsapp' && whatsappNumber) {
        const cleanedNumber = whatsappNumber.replace(/[^0-9]/g, '');
        finalMeetingUrl = `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(`Hello! Ready for our SkillSwap session: "${title}"`)}`;
    }
    else if (meetingProvider === 'google_classroom' && classroomCode && !finalMeetingUrl) {
        finalMeetingUrl = `https://classroom.google.com/c/${classroomCode}`;
    }
    const session = await Session_model_1.Session.create({
        agreement: agreementId,
        teacher: req.user._id,
        learner: (otherParticipant?.user || req.user._id),
        skill: (myParticipant?.skillToTeach || null),
        title,
        description,
        sessionNumber,
        date: sessionDate,
        startTime: startTime || '20:00',
        duration: duration || 60,
        timezone: timezone || 'Asia/Karachi',
        meetingProvider: meetingProvider || 'google_meet',
        meetingUrl: finalMeetingUrl,
        meetingId: meetingId || '',
        passcode: passcode || '',
        whatsappNumber: whatsappNumber || '',
        classroomCode: classroomCode || '',
        recordingUrl: recordingUrl || '',
    });
    if (otherParticipant) {
        const teacher = await User_model_1.User.findById(req.user._id).lean();
        notification_service_1.notificationService.create(String(otherParticipant.user), 'session_scheduled', 'Session Scheduled', `${teacher?.profile?.fullName || 'Partner'} scheduled a new ${meetingProvider?.replace('_', ' ') || ''} session: "${title}"`, { sessionId: session._id, agreementId }, `/agreements/${agreementId}`).catch(() => { });
    }
    const populated = await session.populate([
        { path: 'teacher', select: 'profile username' },
        { path: 'learner', select: 'profile username' },
        { path: 'skill', select: 'name slug' },
    ]);
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { session: populated }, 'Session scheduled'));
});
exports.getSessions = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { page, limit, skip } = (0, pagination_1.getPagination)(req.query);
    const { status, agreementId, provider } = req.query;
    const userId = req.user._id;
    const query = {
        $or: [{ teacher: userId }, { learner: userId }],
    };
    if (status)
        query.status = status;
    if (agreementId)
        query.agreement = agreementId;
    if (provider)
        query.meetingProvider = provider;
    const [sessions, total] = await Promise.all([
        Session_model_1.Session.find(query)
            .populate('teacher', 'profile username')
            .populate('learner', 'profile username')
            .populate('skill', 'name slug')
            .sort({ date: 1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        Session_model_1.Session.countDocuments(query),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, { sessions, meta: (0, pagination_1.buildPaginationMeta)(total, page, limit) }, 'Sessions retrieved'));
});
exports.getSession = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const session = await Session_model_1.Session.findById(req.params.id)
        .populate('teacher', 'profile username stats')
        .populate('learner', 'profile username stats')
        .populate('skill', 'name slug category');
    if (!session)
        throw new ApiError_1.ApiError(404, 'Session not found');
    const userId = req.user._id;
    if (String(session.teacher._id) !== userId && String(session.learner._id) !== userId) {
        throw new ApiError_1.ApiError(403, 'Access denied');
    }
    res.json(new ApiResponse_1.ApiResponse(200, { session }, 'Session retrieved'));
});
exports.updateSession = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const session = await Session_model_1.Session.findById(req.params.id);
    if (!session)
        throw new ApiError_1.ApiError(404, 'Session not found');
    const userId = req.user._id;
    if (String(session.teacher) !== userId && String(session.learner) !== userId) {
        throw new ApiError_1.ApiError(403, 'Access denied');
    }
    const allowedUpdates = [
        'title',
        'description',
        'date',
        'startTime',
        'duration',
        'meetingProvider',
        'meetingUrl',
        'meetingId',
        'passcode',
        'whatsappNumber',
        'classroomCode',
        'recordingUrl',
        'notes',
    ];
    const updates = {};
    for (const field of allowedUpdates) {
        if (req.body[field] !== undefined)
            updates[field] = req.body[field];
    }
    const updated = await Session_model_1.Session.findByIdAndUpdate(req.params.id, updates, { new: true })
        .populate('teacher', 'profile username')
        .populate('learner', 'profile username')
        .populate('skill', 'name slug');
    res.json(new ApiResponse_1.ApiResponse(200, { session: updated }, 'Session updated'));
});
exports.completeSession = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const session = await Session_model_1.Session.findById(req.params.id);
    if (!session)
        throw new ApiError_1.ApiError(404, 'Session not found');
    const userId = req.user._id;
    if (String(session.teacher) !== userId && String(session.learner) !== userId) {
        throw new ApiError_1.ApiError(403, 'Access denied');
    }
    session.status = 'completed';
    session.completedAt = new Date();
    await session.save();
    await Agreement_model_1.Agreement.findByIdAndUpdate(session.agreement, { $inc: { 'participants.$[teacher].completedSessions': 1 } }, { arrayFilters: [{ 'teacher.user': session.teacher }] });
    await Promise.all([
        User_model_1.User.findByIdAndUpdate(session.teacher, { $inc: { 'stats.teachingSessions': 1 } }),
        User_model_1.User.findByIdAndUpdate(session.learner, { $inc: { 'stats.learningSessions': 1 } }),
    ]);
    res.json(new ApiResponse_1.ApiResponse(200, { session }, 'Session marked complete'));
});
exports.cancelSession = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const session = await Session_model_1.Session.findById(req.params.id);
    if (!session)
        throw new ApiError_1.ApiError(404, 'Session not found');
    const userId = req.user._id;
    if (String(session.teacher) !== userId && String(session.learner) !== userId) {
        throw new ApiError_1.ApiError(403, 'Access denied');
    }
    if (session.status === 'completed')
        throw new ApiError_1.ApiError(400, 'Cannot cancel a completed session');
    session.status = 'cancelled';
    await session.save();
    const otherUserId = String(session.teacher) === userId ? String(session.learner) : String(session.teacher);
    notification_service_1.notificationService.create(otherUserId, 'session_cancelled', 'Session Cancelled', `The session "${session.title}" has been cancelled`, { sessionId: session._id }).catch(() => { });
    res.json(new ApiResponse_1.ApiResponse(200, { session }, 'Session cancelled'));
});
//# sourceMappingURL=session.controller.js.map