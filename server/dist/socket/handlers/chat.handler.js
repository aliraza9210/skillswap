"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerChatHandlers = void 0;
const Conversation_model_1 = require("../../models/Conversation.model");
const Message_model_1 = require("../../models/Message.model");
const events_1 = require("../../constants/events");
const logger_1 = require("../../utils/logger");
const registerChatHandlers = (io, socket) => {
    const userId = socket.user?._id;
    // Join a conversation room
    socket.on(events_1.SOCKET_EVENTS.CHAT_JOIN_ROOM, async ({ conversationId }) => {
        try {
            const conv = await Conversation_model_1.Conversation.findById(conversationId);
            if (!conv || !conv.participants.some((p) => String(p) === userId)) {
                return socket.emit('error', { message: 'Access denied to room' });
            }
            socket.join(`conv:${conversationId}`);
            logger_1.logger.debug(`User ${userId} joined room conv:${conversationId}`);
        }
        catch (err) {
            logger_1.logger.error('Error joining room:', err);
        }
    });
    // Leave a conversation room
    socket.on(events_1.SOCKET_EVENTS.CHAT_LEAVE_ROOM, ({ conversationId }) => {
        socket.leave(`conv:${conversationId}`);
    });
    // Typing indicators
    socket.on(events_1.SOCKET_EVENTS.CHAT_TYPING_START, ({ conversationId }) => {
        socket.to(`conv:${conversationId}`).emit(events_1.SOCKET_EVENTS.CHAT_USER_TYPING, {
            userId,
            conversationId,
        });
    });
    socket.on(events_1.SOCKET_EVENTS.CHAT_TYPING_STOP, ({ conversationId }) => {
        socket.to(`conv:${conversationId}`).emit(events_1.SOCKET_EVENTS.CHAT_USER_STOPPED_TYPING, {
            userId,
            conversationId,
        });
    });
    // Mark messages as read
    socket.on(events_1.SOCKET_EVENTS.CHAT_READ_MESSAGES, async ({ conversationId }) => {
        try {
            await Message_model_1.Message.updateMany({ conversation: conversationId, sender: { $ne: userId }, 'readBy.user': { $ne: userId } }, { $push: { readBy: { user: userId, readAt: new Date() } } });
            socket.to(`conv:${conversationId}`).emit(events_1.SOCKET_EVENTS.CHAT_MESSAGES_READ, {
                conversationId,
                userId,
            });
        }
        catch (err) {
            logger_1.logger.error('Error marking messages read:', err);
        }
    });
};
exports.registerChatHandlers = registerChatHandlers;
//# sourceMappingURL=chat.handler.js.map