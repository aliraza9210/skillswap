import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Proposal } from '../models/Proposal.model';
import { notificationService } from '../services/notification.service';
import { emailService } from '../services/email.service';
import { User } from '../models/User.model';
import { Skill } from '../models/Skill.model';
import { getPagination, buildPaginationMeta } from '../utils/pagination';

export const createProposal = asyncHandler(async (req: Request, res: Response) => {
  const {
    receiverId, skillOfferedId, skillRequestedId, message,
    sessions, sessionDuration, preferredDays, preferredTime,
    timezone, startDate, endDate, meetingPreference,
  } = req.body;

  const senderId = req.user!._id;

  if (senderId === receiverId) throw new ApiError(400, 'Cannot send proposal to yourself');

  // Check receiver exists
  const receiver = await User.findById(receiverId);
  if (!receiver || !receiver.isActive) throw new ApiError(404, 'User not found');

  // Check no existing pending proposal between these two for same skills
  const existing = await Proposal.findOne({
    sender: senderId,
    receiver: receiverId,
    skillOffered: skillOfferedId,
    skillRequested: skillRequestedId,
    status: 'pending',
  });
  if (existing) throw new ApiError(409, 'You already have a pending proposal for this skill exchange');

  const proposal = await Proposal.create({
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
    User.findById(senderId).lean(),
    Skill.findById(skillOfferedId).lean(),
    Skill.findById(skillRequestedId).lean(),
  ]);

  // Notify receiver
  notificationService.create(
    receiverId,
    'new_proposal',
    'New Skill Exchange Proposal',
    `${sender?.profile?.fullName || 'Someone'} wants to exchange ${skillOffered?.name} for ${skillRequested?.name}`,
    { proposalId: proposal._id },
    `/proposals`
  ).catch(() => {});

  // Send email async
  emailService.sendProposalReceived(
    receiver as any,
    sender as any,
    skillOffered?.name || '',
    skillRequested?.name || '',
    proposal._id.toString()
  ).catch(() => {});

  const populated = await proposal.populate([
    { path: 'sender', select: 'profile username stats verification' },
    { path: 'receiver', select: 'profile username stats verification' },
    { path: 'skillOffered', select: 'name slug category' },
    { path: 'skillRequested', select: 'name slug category' },
  ]);

  res.status(201).json(new ApiResponse(201, { proposal: populated }, 'Proposal sent'));
});

export const getProposals = asyncHandler(async (req: Request, res: Response) => {
  const { page, limit, skip } = getPagination(req.query);
  const { status, type } = req.query;
  const userId = req.user!._id;

  const query: Record<string, any> = {};
  if (type === 'sent') query.sender = userId;
  else if (type === 'received') query.receiver = userId;
  else query.$or = [{ sender: userId }, { receiver: userId }];
  if (status) query.status = status;

  const [proposals, total] = await Promise.all([
    Proposal.find(query)
      .populate('sender', 'profile username stats verification')
      .populate('receiver', 'profile username stats verification')
      .populate('skillOffered', 'name slug category')
      .populate('skillRequested', 'name slug category')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Proposal.countDocuments(query),
  ]);

  res.json(new ApiResponse(200, { proposals, meta: buildPaginationMeta(total, page, limit) }, 'Proposals retrieved'));
});

export const getProposal = asyncHandler(async (req: Request, res: Response) => {
  const proposal = await Proposal.findById(req.params.id)
    .populate('sender', 'profile username stats verification')
    .populate('receiver', 'profile username stats verification')
    .populate('skillOffered', 'name slug category')
    .populate('skillRequested', 'name slug category');

  if (!proposal) throw new ApiError(404, 'Proposal not found');

  const userId = req.user!._id;
  const isSender = String(proposal.sender._id) === userId;
  const isReceiver = String(proposal.receiver._id) === userId;
  if (!isSender && !isReceiver) throw new ApiError(403, 'Access denied');

  res.json(new ApiResponse(200, { proposal }, 'Proposal retrieved'));
});

export const acceptProposal = asyncHandler(async (req: Request, res: Response) => {
  const proposal = await Proposal.findById(req.params.id)
    .populate('sender', 'profile email')
    .populate('receiver', 'profile email')
    .populate('skillOffered', 'name')
    .populate('skillRequested', 'name');

  if (!proposal) throw new ApiError(404, 'Proposal not found');
  if (String(proposal.receiver._id) !== req.user!._id) throw new ApiError(403, 'Only receiver can accept');
  if (proposal.status !== 'pending') throw new ApiError(400, `Cannot accept a ${proposal.status} proposal`);

  proposal.status = 'accepted';
  proposal.statusHistory.push({ status: 'accepted', changedAt: new Date(), changedBy: req.user!._id as any });
  await proposal.save();

  // Notify sender
  notificationService.create(
    String(proposal.sender._id),
    'proposal_accepted',
    'Proposal Accepted!',
    `${(proposal.receiver as any).profile?.fullName} accepted your skill exchange proposal`,
    { proposalId: proposal._id },
    `/proposals`
  ).catch(() => {});

  emailService.sendProposalAccepted(proposal.sender as any, proposal.receiver as any).catch(() => {});

  res.json(new ApiResponse(200, { proposal }, 'Proposal accepted'));
});

export const rejectProposal = asyncHandler(async (req: Request, res: Response) => {
  const proposal = await Proposal.findById(req.params.id);
  if (!proposal) throw new ApiError(404, 'Proposal not found');
  if (String(proposal.receiver) !== req.user!._id) throw new ApiError(403, 'Only receiver can reject');
  if (proposal.status !== 'pending') throw new ApiError(400, `Cannot reject a ${proposal.status} proposal`);

  proposal.status = 'rejected';
  proposal.statusHistory.push({ status: 'rejected', changedAt: new Date(), changedBy: req.user!._id as any });
  await proposal.save();

  notificationService.create(
    String(proposal.sender),
    'proposal_rejected',
    'Proposal Declined',
    'Your skill exchange proposal was not accepted',
    { proposalId: proposal._id }
  ).catch(() => {});

  res.json(new ApiResponse(200, { proposal }, 'Proposal rejected'));
});

export const cancelProposal = asyncHandler(async (req: Request, res: Response) => {
  const proposal = await Proposal.findById(req.params.id);
  if (!proposal) throw new ApiError(404, 'Proposal not found');
  if (String(proposal.sender) !== req.user!._id) throw new ApiError(403, 'Only sender can cancel');
  if (proposal.status !== 'pending') throw new ApiError(400, `Cannot cancel a ${proposal.status} proposal`);

  proposal.status = 'cancelled';
  proposal.statusHistory.push({ status: 'cancelled', changedAt: new Date(), changedBy: req.user!._id as any });
  await proposal.save();

  res.json(new ApiResponse(200, { proposal }, 'Proposal cancelled'));
});
