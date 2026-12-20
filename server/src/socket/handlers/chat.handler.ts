import { Server, Socket } from 'socket.io';
import { Conversation } from '../../models/Conversation.model';
import { Message } from '../../models/Message.model';
import { SOCKET_EVENTS } from '../../constants/events';
import { logger } from '../../utils/logger';

export const registerChatHandlers = (io: Server, socket: Socket) => {
  const userId = (socket as any).user?._id;

  // Join a conversation room
  socket.on(SOCKET_EVENTS.CHAT_JOIN_ROOM, async ({ conversationId }) => {
    try {
      const conv = await Conversation.findById(conversationId);
      if (!conv || !conv.participants.some((p) => String(p) === userId)) {
        return socket.emit('error', { message: 'Access denied to room' });
      }
      socket.join(`conv:${conversationId}`);
      logger.debug(`User ${userId} joined room conv:${conversationId}`);
    } catch (err) {
      logger.error('Error joining room:', err);
    }
  });

  // Leave a conversation room
  socket.on(SOCKET_EVENTS.CHAT_LEAVE_ROOM, ({ conversationId }) => {
    socket.leave(`conv:${conversationId}`);
  });

  // Typing indicators
  socket.on(SOCKET_EVENTS.CHAT_TYPING_START, ({ conversationId }) => {
    socket.to(`conv:${conversationId}`).emit(SOCKET_EVENTS.CHAT_USER_TYPING, {
      userId,
      conversationId,
    });
  });

  socket.on(SOCKET_EVENTS.CHAT_TYPING_STOP, ({ conversationId }) => {
    socket.to(`conv:${conversationId}`).emit(SOCKET_EVENTS.CHAT_USER_STOPPED_TYPING, {
      userId,
      conversationId,
    });
  });

  // Mark messages as read
  socket.on(SOCKET_EVENTS.CHAT_READ_MESSAGES, async ({ conversationId }) => {
    try {
      await Message.updateMany(
        { conversation: conversationId, sender: { $ne: userId }, 'readBy.user': { $ne: userId } },
        { $push: { readBy: { user: userId, readAt: new Date() } } }
      );
      socket.to(`conv:${conversationId}`).emit(SOCKET_EVENTS.CHAT_MESSAGES_READ, {
        conversationId,
        userId,
      });
    } catch (err) {
      logger.error('Error marking messages read:', err);
    }
  });
};
