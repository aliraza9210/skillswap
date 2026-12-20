import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Session } from '../models/Session.model';
import { Agreement } from '../models/Agreement.model';
import { notificationService } from '../services/notification.service';
import { User } from '../models/User.model';
import { getPagination, buildPaginationMeta } from '../utils/pagination';

const isAgreementParticipant = (agreement: any, userId: string) =>
  agreement.participants.some((p: any) => String(p.user?._id || p.user) === userId);

export const createSession = asyncHandler(async (req: Request, res: Response) => {
  const {
    agreementId,
    title,
    description,
    sessionNumber,
    date,
    startTime,
    duration,
    timezone,
    meetingProvider,
    meetingUrl,
    meetingId,
    passcode,
    whatsappNumber,
    classroomCode,
    recordingUrl,
  } = req.body;

  const agreement = await Agreement.findById(agreementId);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (agreement.status !== 'active') throw new ApiError(400, 'Agreement must be active to schedule sessions');
  if (!isAgreementParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');

  const sessionDate = new Date(date);
  if (sessionDate < new Date(Date.now() - 24 * 60 * 60 * 1000)) {
    throw new ApiError(400, 'Cannot schedule a session in the past');
  }

  const myParticipant = agreement.participants.find((p) => String(p.user) === req.user!._id);
  const otherParticipant = agreement.participants.find((p) => String(p.user) !== req.user!._id);

  // Auto-format WhatsApp video link if provider is whatsapp
  let finalMeetingUrl = meetingUrl || '';
  if (meetingProvider === 'whatsapp' && whatsappNumber) {
    const cleanedNumber = whatsappNumber.replace(/[^0-9]/g, '');
    finalMeetingUrl = `https://wa.me/${cleanedNumber}?text=${encodeURIComponent(
      `Hello! Ready for our SkillSwap session: "${title}"`
    )}`;
  } else if (meetingProvider === 'google_classroom' && classroomCode && !finalMeetingUrl) {
    finalMeetingUrl = `https://classroom.google.com/c/${classroomCode}`;
  }

  const session = await Session.create({
    agreement: agreementId as any,
    teacher: req.user!._id as any,
    learner: (otherParticipant?.user || req.user!._id) as any,
    skill: (myParticipant?.skillToTeach || null) as any,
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
    const teacher = await User.findById(req.user!._id).lean();
    notificationService.create(
      String(otherParticipant.user),
      'session_scheduled',
      'Session Scheduled',
      `${teacher?.profile?.fullName || 'Partner'} scheduled a new ${meetingProvider?.replace('_', ' ') || ''} session: "${title}"`,
      { sessionId: (session as any)._id, agreementId },
      `/agreements/${agreementId}`
    ).catch(() => {});
  }

  const populated = await (session as any).populate([
    { path: 'teacher', select: 'profile username' },
    { path: 'learner', select: 'profile username' },
    { path: 'skill', select: 'name slug' },
  ]);

  res.status(201).json(new ApiResponse(201, { session: populated }, 'Session scheduled'));
});

export const getSessions = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit, skip } = getPagination(req.query);
  const { status, agreementId, provider } = req.query;
  const userId = req.user!._id;

  const query: Record<string, any> = {
    $or: [{ teacher: userId }, { learner: userId }],
  };
  if (status) query.status = status;
  if (agreementId) query.agreement = agreementId;
  if (provider) query.meetingProvider = provider;

  const [sessions, total] = await Promise.all([
    Session.find(query)
      .populate('teacher', 'profile username')
      .populate('learner', 'profile username')
      .populate('skill', 'name slug')
      .sort({ date: 1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Session.countDocuments(query),
  ]);

  res.json(new ApiResponse(200, { sessions, meta: buildPaginationMeta(total, page, limit) }, 'Sessions retrieved'));
});

export const getSession = asyncHandler(async (req: Request, res: Response) => {
  const session = await Session.findById(req.params.id)
    .populate('teacher', 'profile username stats')
    .populate('learner', 'profile username stats')
    .populate('skill', 'name slug category');

  if (!session) throw new ApiError(404, 'Session not found');

  const userId = req.user!._id;
  if (String((session.teacher as any)._id) !== userId && String((session.learner as any)._id) !== userId) {
    throw new ApiError(403, 'Access denied');
  }

  res.json(new ApiResponse(200, { session }, 'Session retrieved'));
});

export const updateSession = asyncHandler(async (req: Request, res: Response) => {
  const session = await Session.findById(req.params.id);
  if (!session) throw new ApiError(404, 'Session not found');

  const userId = req.user!._id;
  if (String(session.teacher) !== userId && String(session.learner) !== userId) {
    throw new ApiError(403, 'Access denied');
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
  const updates: Record<string, any> = {};
  for (const field of allowedUpdates) {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  }

  const updated = await Session.findByIdAndUpdate(req.params.id, updates, { new: true })
    .populate('teacher', 'profile username')
    .populate('learner', 'profile username')
    .populate('skill', 'name slug');

  res.json(new ApiResponse(200, { session: updated }, 'Session updated'));
});

export const completeSession = asyncHandler(async (req: Request, res: Response) => {
  const session = await Session.findById(req.params.id);
  if (!session) throw new ApiError(404, 'Session not found');

  const userId = req.user!._id;
  if (String(session.teacher) !== userId && String(session.learner) !== userId) {
    throw new ApiError(403, 'Access denied');
  }

  session.status = 'completed';
  session.completedAt = new Date();
  await session.save();

  await Agreement.findByIdAndUpdate(
    session.agreement,
    { $inc: { 'participants.$[teacher].completedSessions': 1 } },
    { arrayFilters: [{ 'teacher.user': session.teacher }] }
  );

  await Promise.all([
    User.findByIdAndUpdate(session.teacher, { $inc: { 'stats.teachingSessions': 1 } }),
    User.findByIdAndUpdate(session.learner, { $inc: { 'stats.learningSessions': 1 } }),
  ]);

  res.json(new ApiResponse(200, { session }, 'Session marked complete'));
});

export const cancelSession = asyncHandler(async (req: Request, res: Response) => {
  const session = await Session.findById(req.params.id);
  if (!session) throw new ApiError(404, 'Session not found');

  const userId = req.user!._id;
  if (String(session.teacher) !== userId && String(session.learner) !== userId) {
    throw new ApiError(403, 'Access denied');
  }
  if (session.status === 'completed') throw new ApiError(400, 'Cannot cancel a completed session');

  session.status = 'cancelled';
  await session.save();

  const otherUserId = String(session.teacher) === userId ? String(session.learner) : String(session.teacher);
  notificationService.create(
    otherUserId,
    'session_cancelled',
    'Session Cancelled',
    `The session "${session.title}" has been cancelled`,
    { sessionId: session._id }
  ).catch(() => {});

  res.json(new ApiResponse(200, { session }, 'Session cancelled'));
});
