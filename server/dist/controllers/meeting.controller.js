"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateWhatsAppShare = exports.getMeetingProviders = exports.createMeeting = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Session_model_1 = require("../models/Session.model");
const MeetingIntegration_model_1 = require("../models/MeetingIntegration.model");
const zoom_provider_1 = require("../services/meeting/zoom.provider");
const manual_provider_1 = require("../services/meeting/manual.provider");
const whatsapp_service_1 = require("../services/whatsapp.service");
const zoomProvider = new zoom_provider_1.ZoomProvider();
const manualProvider = new manual_provider_1.ManualMeetingProvider();
exports.createMeeting = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { sessionId, provider, manualUrl } = req.body;
    const session = await Session_model_1.Session.findById(sessionId).populate('teacher learner');
    if (!session)
        throw new ApiError_1.ApiError(404, 'Session not found');
    const userId = req.user._id;
    if (String(session.teacher._id) !== userId && String(session.learner._id) !== userId) {
        throw new ApiError_1.ApiError(403, 'Access denied to session');
    }
    let result;
    if (provider === 'zoom' && zoomProvider.isConfigured()) {
        result = await zoomProvider.createMeeting({
            title: session.title,
            startTime: session.date,
            duration: session.duration || 60,
            hostUserId: userId,
        });
    }
    else {
        if (!manualUrl) {
            throw new ApiError_1.ApiError(400, 'Please provide a valid meeting URL for manual setup');
        }
        result = {
            provider: 'manual',
            meetingUrl: manualUrl,
            createdViaApi: false,
        };
    }
    session.meetingUrl = result.meetingUrl;
    session.meetingProvider = result.provider;
    if (result.meetingId)
        session.meetingId = result.meetingId;
    await session.save();
    res.json(new ApiResponse_1.ApiResponse(200, { session, meetingResult: result }, 'Meeting link set'));
});
exports.getMeetingProviders = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const userId = req.user._id;
    const integration = await MeetingIntegration_model_1.MeetingIntegration.findOne({ user: userId });
    res.json(new ApiResponse_1.ApiResponse(200, {
        providers: [
            {
                id: 'manual',
                name: 'Manual Meeting URL',
                description: 'Paste any Zoom, Google Meet, or Microsoft Teams link directly',
                isConfigured: true,
                isConnected: true,
            },
            {
                id: 'zoom',
                name: 'Zoom Integration',
                description: 'Automatically generate Zoom meeting rooms for sessions',
                isConfigured: zoomProvider.isConfigured(),
                isConnected: integration?.provider === 'zoom' && integration.isConnected,
            },
            {
                id: 'whatsapp',
                name: 'WhatsApp Share Link',
                description: 'Generate formatted session messages to share directly in WhatsApp',
                isConfigured: true,
                isConnected: true,
            },
        ],
    }, 'Meeting providers retrieved'));
});
exports.generateWhatsAppShare = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { sessionId } = req.params;
    const session = await Session_model_1.Session.findById(sessionId)
        .populate('teacher', 'profile')
        .populate('learner', 'profile');
    if (!session)
        throw new ApiError_1.ApiError(404, 'Session not found');
    const userId = req.user._id;
    const isTeacher = String(session.teacher._id) === userId;
    const partner = isTeacher ? session.learner : session.teacher;
    const message = whatsapp_service_1.whatsappService.generateSessionMessage({
        partnerName: partner?.profile?.fullName || 'Partner',
        sessionTitle: session.title,
        date: new Date(session.date).toLocaleDateString(),
        time: session.startTime,
        meetingUrl: session.meetingUrl || undefined,
    });
    const shareUrl = whatsapp_service_1.whatsappService.generateShareUrl(message);
    res.json(new ApiResponse_1.ApiResponse(200, { shareUrl, message }, 'WhatsApp share URL generated'));
});
//# sourceMappingURL=meeting.controller.js.map