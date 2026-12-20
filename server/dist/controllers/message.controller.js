"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendMessage = exports.getMessages = exports.getOrCreateConversation = exports.getConversations = void 0;
const asyncHandler_1 = require("../utils/asyncHandler");
const ApiResponse_1 = require("../utils/ApiResponse");
const ApiError_1 = require("../utils/ApiError");
const Conversation_model_1 = require("../models/Conversation.model");
const Message_model_1 = require("../models/Message.model");
const pagination_1 = require("../utils/pagination");
exports.getConversations = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const userId = req.user._id;
    const conversations = await Conversation_model_1.Conversation.find({ participants: userId, isActive: true })
        .populate('participants', 'profile username stats lastActive')
        .populate('lastMessage')
        .populate('agreement', 'title status')
        .sort({ updatedAt: -1 })
        .lean();
    res.json(new ApiResponse_1.ApiResponse(200, { conversations }, 'Conversations retrieved'));
});
exports.getOrCreateConversation = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { recipientId, agreementId } = req.body;
    const userId = req.user._id;
    if (recipientId === userId)
        throw new ApiError_1.ApiError(400, 'Cannot chat with yourself');
    const filter = {
        participants: { $all: [userId, recipientId], $size: 2 },
    };
    if (agreementId)
        filter.agreement = agreementId;
    let conversation = await Conversation_model_1.Conversation.findOne(filter)
        .populate('participants', 'profile username stats lastActive')
        .populate('lastMessage');
    if (!conversation) {
        conversation = await Conversation_model_1.Conversation.create({
            participants: [userId, recipientId],
            agreement: agreementId || null,
            unreadCount: new Map(),
        });
        conversation = await conversation.populate('participants', 'profile username stats lastActive');
    }
    res.json(new ApiResponse_1.ApiResponse(200, { conversation }, 'Conversation ready'));
});
exports.getMessages = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { conversationId } = req.params;
    const userId = req.user._id;
    const { page, limit, skip } = (0, pagination_1.getPagination)(req.query, 100);
    const conversation = await Conversation_model_1.Conversation.findById(conversationId);
    if (!conversation || !conversation.participants.some((p) => String(p) === userId)) {
        throw new ApiError_1.ApiError(403, 'Access denied to this conversation');
    }
    const [messages, total] = await Promise.all([
        Message_model_1.Message.find({ conversation: conversationId, isDeleted: false })
            .populate('sender', 'profile username')
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        Message_model_1.Message.countDocuments({ conversation: conversationId, isDeleted: false }),
    ]);
    // Mark unread messages as read
    await Message_model_1.Message.updateMany({ conversation: conversationId, sender: { $ne: userId }, 'readBy.user': { $ne: userId } }, { $push: { readBy: { user: userId, readAt: new Date() } } });
    res.json(new ApiResponse_1.ApiResponse(200, {
        messages: messages.reverse(),
        meta: (0, pagination_1.buildPaginationMeta)(total, page, limit),
    }, 'Messages retrieved'));
});
exports.sendMessage = (0, asyncHandler_1.asyncHandler)(async (req, res) => {
    const { conversationId } = req.params;
    const { content, type, attachments } = req.body;
    const userId = req.user._id;
    const conversation = await Conversation_model_1.Conversation.findById(conversationId);
    if (!conversation || !conversation.participants.some((p) => String(p) === userId)) {
        throw new ApiError_1.ApiError(403, 'Access denied to this conversation');
    }
    const message = await Message_model_1.Message.create({
        conversation: conversationId,
        sender: userId,
        content,
        type: type || 'text',
        attachments: attachments || [],
        readBy: [{ user: userId, readAt: new Date() }],
    });
    await Conversation_model_1.Conversation.findByIdAndUpdate(conversationId, {
        lastMessage: message._id,
        updatedAt: new Date(),
    });
    const populated = await message.populate('sender', 'profile username');
    res.status(201).json(new ApiResponse_1.ApiResponse(201, { message: populated }, 'Message sent'));
});
//# sourceMappingURL=message.controller.js.map