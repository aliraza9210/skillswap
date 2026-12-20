import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Session } from '../models/Session.model';
import { MeetingIntegration } from '../models/MeetingIntegration.model';
import { ZoomProvider } from '../services/meeting/zoom.provider';
import { ManualMeetingProvider } from '../services/meeting/manual.provider';
import { whatsappService } from '../services/whatsapp.service';

const zoomProvider = new ZoomProvider();
const manualProvider = new ManualMeetingProvider();

export const createMeeting = asyncHandler(async (req: Request, res: Response) => {
  const { sessionId, provider, manualUrl } = req.body;

  const session = await Session.findById(sessionId).populate('teacher learner');
  if (!session) throw new ApiError(404, 'Session not found');

  const userId = req.user!._id;
  if (String((session.teacher as any)._id) !== userId && String((session.learner as any)._id) !== userId) {
    throw new ApiError(403, 'Access denied to session');
  }

  let result;
  if (provider === 'zoom' && zoomProvider.isConfigured()) {
    result = await zoomProvider.createMeeting({
      title: session.title,
      startTime: session.date,
      duration: session.duration || 60,
      hostUserId: userId,
    });
  } else {
    if (!manualUrl) {
      throw new ApiError(400, 'Please provide a valid meeting URL for manual setup');
    }
    result = {
      provider: 'manual' as const,
      meetingUrl: manualUrl,
      createdViaApi: false,
    };
  }

  session.meetingUrl = result.meetingUrl;
  session.meetingProvider = result.provider;
  if (result.meetingId) session.meetingId = result.meetingId;
  await session.save();

  res.json(new ApiResponse(200, { session, meetingResult: result }, 'Meeting link set'));
});

export const getMeetingProviders = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!._id;
  const integration = await MeetingIntegration.findOne({ user: userId });

  res.json(
    new ApiResponse(200, {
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
    }, 'Meeting providers retrieved')
  );
});

export const generateWhatsAppShare = asyncHandler(async (req: Request, res: Response) => {
  const { sessionId } = req.params;
  const session = await Session.findById(sessionId)
    .populate('teacher', 'profile')
    .populate('learner', 'profile');

  if (!session) throw new ApiError(404, 'Session not found');

  const userId = req.user!._id;
  const isTeacher = String((session.teacher as any)._id) === userId;
  const partner = isTeacher ? (session.learner as any) : (session.teacher as any);

  const message = whatsappService.generateSessionMessage({
    partnerName: partner?.profile?.fullName || 'Partner',
    sessionTitle: session.title,
    date: new Date(session.date).toLocaleDateString(),
    time: session.startTime,
    meetingUrl: session.meetingUrl || undefined,
  });

  const shareUrl = whatsappService.generateShareUrl(message);
  res.json(new ApiResponse(200, { shareUrl, message }, 'WhatsApp share URL generated'));
});
