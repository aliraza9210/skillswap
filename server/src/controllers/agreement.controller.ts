import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Agreement } from '../models/Agreement.model';
import { Proposal } from '../models/Proposal.model';
import { notificationService } from '../services/notification.service';
import { emailService } from '../services/email.service';
import { User } from '../models/User.model';
import { getPagination, buildPaginationMeta } from '../utils/pagination';

const isParticipant = (agreement: any, userId: string): boolean =>
  agreement.participants.some((p: any) => String(p.user?._id || p.user) === userId);

export const createAgreement = asyncHandler(async (req: Request, res: Response) => {
  const { proposalId, title, terms, durationDays, meetingProvider } = req.body;

  const proposal = await Proposal.findById(proposalId)
    .populate('sender', 'profile')
    .populate('receiver', 'profile')
    .populate('skillOffered', 'name')
    .populate('skillRequested', 'name');

  if (!proposal) throw new ApiError(404, 'Proposal not found');
  if (proposal.status !== 'accepted') throw new ApiError(400, 'Proposal must be accepted first');

  const userId = req.user!._id;
  const isSender = String((proposal.sender as any)._id) === userId;
  const isReceiver = String((proposal.receiver as any)._id) === userId;
  if (!isSender && !isReceiver) throw new ApiError(403, 'Access denied');

  const existing = await Agreement.findOne({ proposal: proposalId });
  if (existing) throw new ApiError(409, 'Agreement already exists for this proposal');

  const agreement = await Agreement.create({
    proposal: proposalId,
    participants: [
      {
        user: (proposal.sender as any)._id,
        skillToTeach: proposal.skillOffered,
        skillToLearn: proposal.skillRequested,
        totalSessions: proposal.sessions,
        role: 'initiator',
      },
      {
        user: (proposal.receiver as any)._id,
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

  const otherPartyId = isSender ? String((proposal.receiver as any)._id) : String((proposal.sender as any)._id);
  notificationService.create(
    otherPartyId,
    'agreement_created',
    'Skill Exchange Agreement Created',
    `An agreement for "${title}" is ready for your acceptance`,
    { agreementId: agreement._id },
    `/agreements/${agreement._id}`
  ).catch(() => {});

  const populated = await agreement.populate([
    { path: 'participants.user', select: 'profile username stats verification' },
    { path: 'participants.skillToTeach', select: 'name slug' },
    { path: 'participants.skillToLearn', select: 'name slug' },
  ]);

  res.status(201).json(new ApiResponse(201, { agreement: populated }, 'Agreement created'));
});

export const getAgreements = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit, skip } = getPagination(req.query);
  const { status } = req.query;
  const userId = req.user!._id;

  const query: Record<string, any> = { 'participants.user': userId };
  if (status) query.status = status;

  const [agreements, total] = await Promise.all([
    Agreement.find(query)
      .populate('participants.user', 'profile username stats verification')
      .populate('participants.skillToTeach', 'name slug')
      .populate('participants.skillToLearn', 'name slug')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Agreement.countDocuments(query),
  ]);

  res.json(new ApiResponse(200, { agreements, meta: buildPaginationMeta(total, page, limit) }, 'Agreements retrieved'));
});

export const getAgreement = asyncHandler(async (req: Request, res: Response) => {
  const agreement = await Agreement.findById(req.params.id)
    .populate('participants.user', 'profile username stats verification')
    .populate('participants.skillToTeach', 'name slug category')
    .populate('participants.skillToLearn', 'name slug category');

  if (!agreement) throw new ApiError(404, 'Agreement not found');

  if (!isParticipant(agreement, req.user!._id)) {
    throw new ApiError(403, 'Access denied');
  }

  res.json(new ApiResponse(200, { agreement }, 'Agreement retrieved'));
});

export const acceptAgreement = asyncHandler(async (req: Request, res: Response) => {
  const agreement = await Agreement.findById(req.params.id);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');
  if (agreement.status !== 'pending_acceptance') throw new ApiError(400, 'Agreement is not pending acceptance');

  const userId = req.user!._id;
  if (agreement.acceptedBy.some((id) => String(id) === userId)) {
    throw new ApiError(400, 'You have already accepted this agreement');
  }

  agreement.acceptedBy.push(userId as any);
  agreement.activityLog.push({ action: 'user_accepted', user: userId as any, timestamp: new Date() } as any);

  if (agreement.acceptedBy.length >= 2) {
    agreement.status = 'active';
    agreement.startDate = new Date();
    if (agreement.durationDays) {
      agreement.endDate = new Date(Date.now() + agreement.durationDays * 24 * 60 * 60 * 1000);
    }
    agreement.activityLog.push({ action: 'agreement_activated', user: userId as any, timestamp: new Date() } as any);

    for (const participant of agreement.participants) {
      const participantId = String(participant.user);
      notificationService.create(
        participantId,
        'agreement_accepted',
        'Exchange Agreement Active! 🎉',
        'Both parties accepted. Your skill exchange is now active!',
        { agreementId: agreement._id },
        `/agreements/${agreement._id}`
      ).catch(() => {});
    }
  }

  await agreement.save();

  res.json(new ApiResponse(200, { agreement }, agreement.status === 'active' ? 'Agreement activated!' : 'Acceptance recorded'));
});

export const completeAgreement = asyncHandler(async (req: Request, res: Response) => {
  const agreement = await Agreement.findById(req.params.id)
    .populate('participants.user', 'profile email');

  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');
  if (agreement.status !== 'active') throw new ApiError(400, 'Only active agreements can be completed');

  agreement.status = 'completed';
  agreement.completedAt = new Date();
  agreement.activityLog.push({ action: 'agreement_completed', user: req.user!._id as any, timestamp: new Date() } as any);
  await agreement.save();

  for (const participant of agreement.participants) {
    if (participant.user) {
      const pUser = participant.user as any;
      await User.findByIdAndUpdate(pUser._id, {
        $inc: { 'stats.completedExchanges': 1 },
      });
      emailService.sendAgreementCompleted(pUser, agreement.title).catch(() => {});
      notificationService.create(
        String(pUser._id),
        'agreement_completed',
        'Exchange Complete! 🎓',
        `Your exchange "${agreement.title}" has been completed. Please leave a review!`,
        { agreementId: agreement._id },
        `/agreements/${agreement._id}`
      ).catch(() => {});
    }
  }

  res.json(new ApiResponse(200, { agreement }, 'Agreement completed'));
});

export const cancelAgreement = asyncHandler(async (req: Request, res: Response) => {
  const agreement = await Agreement.findById(req.params.id);
  if (!agreement) throw new ApiError(404, 'Agreement not found');
  if (!isParticipant(agreement, req.user!._id)) throw new ApiError(403, 'Access denied');
  if (['completed', 'cancelled'].includes(agreement.status)) {
    throw new ApiError(400, `Cannot cancel a ${agreement.status} agreement`);
  }

  agreement.status = 'cancelled';
  agreement.activityLog.push({
    action: 'agreement_cancelled',
    user: req.user!._id as any,
    timestamp: new Date(),
    metadata: { reason: req.body.reason },
  } as any);
  await agreement.save();

  res.json(new ApiResponse(200, { agreement }, 'Agreement cancelled'));
});
