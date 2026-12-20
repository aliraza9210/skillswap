import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler';
import { ApiResponse } from '../utils/ApiResponse';
import { ApiError } from '../utils/ApiError';
import { Conversation } from '../models/Conversation.model';
import { Message } from '../models/Message.model';
import { getPagination, buildPaginationMeta } from '../utils/pagination';

export const getConversations = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user!._id;

  const conversations = await Conversation.find({ participants: userId, isActive: true })
    .populate('participants', 'profile username stats lastActive')
    .populate('lastMessage')
    .populate('agreement', 'title status')
    .sort({ updatedAt: -1 })
    .lean();

  res.json(new ApiResponse(200, { conversations }, 'Conversations retrieved'));
});

export const getOrCreateConversation = asyncHandler(async (req: Request, res: Response) => {
  const { recipientId, agreementId } = req.body;
  const userId = req.user!._id;

  if (recipientId === userId) throw new ApiError(400, 'Cannot chat with yourself');

  const filter: Record<string, any> = {
    participants: { $all: [userId, recipientId], $size: 2 },
  };
  if (agreementId) filter.agreement = agreementId;

  let conversation = await Conversation.findOne(filter)
    .populate('participants', 'profile username stats lastActive')
    .populate('lastMessage');

  if (!conversation) {
    conversation = await Conversation.create({
      participants: [userId, recipientId],
      agreement: agreementId || null,
      unreadCount: new Map(),
    });
    conversation = await conversation.populate('participants', 'profile username stats lastActive');
  }

  res.json(new ApiResponse(200, { conversation }, 'Conversation ready'));
});

export const getMessages = asyncHandler(async (req: Request, res: Response) => {
  const { conversationId } = req.params;
  const userId = req.user!._id;
  const { page, limit, skip } = getPagination(req.query, 100);

  const conversation = await Conversation.findById(conversationId);
  if (!conversation || !conversation.participants.some((p) => String(p) === userId)) {
    throw new ApiError(403, 'Access denied to this conversation');
  }

  const [messages, total] = await Promise.all([
    Message.find({ conversation: conversationId, isDeleted: false })
      .populate('sender', 'profile username')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Message.countDocuments({ conversation: conversationId, isDeleted: false }),
  ]);

  // Mark unread messages as read
  await Message.updateMany(
    { conversation: conversationId, sender: { $ne: userId }, 'readBy.user': { $ne: userId } },
    { $push: { readBy: { user: userId as any, readAt: new Date() } } }
  );

  res.json(
    new ApiResponse(200, {
      messages: messages.reverse(),
      meta: buildPaginationMeta(total, page, limit),
    }, 'Messages retrieved')
  );
});

export const sendMessage = asyncHandler(async (req: Request, res: Response) => {
  const { conversationId } = req.params;
  const { content, type, attachments } = req.body;
  const userId = req.user!._id;

  const conversation = await Conversation.findById(conversationId);
  if (!conversation || !conversation.participants.some((p) => String(p) === userId)) {
    throw new ApiError(403, 'Access denied to this conversation');
  }

  const message = await Message.create({
    conversation: conversationId as any,
    sender: userId as any,
    content,
    type: type || 'text',
    attachments: attachments || [],
    readBy: [{ user: userId as any, readAt: new Date() }],
  });

  await Conversation.findByIdAndUpdate(conversationId, {
    lastMessage: (message as any)._id,
    updatedAt: new Date(),
  });

  const populated = await (message as any).populate('sender', 'profile username');

  res.status(201).json(new ApiResponse(201, { message: populated }, 'Message sent'));
});
