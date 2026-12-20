import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';
import jwt from 'jsonwebtoken';
import { config } from '../config/environment';
import { logger } from '../utils/logger';
import { setSocketEmitter } from '../services/notification.service';
import { registerChatHandlers } from './handlers/chat.handler';
import { SOCKET_EVENTS } from '../constants/events';

interface AuthenticatedSocket extends Socket {
  user?: {
    _id: string;
    role: string;
    email: string;
  };
}

export const initSocket = (httpServer: HttpServer): Server => {
  const io = new Server(httpServer, {
    cors: {
      origin: config.CLIENT_URL,
      credentials: true,
    },
    pingTimeout: 60000,
  });

  // JWT handshake authentication
  io.use((socket: AuthenticatedSocket, next) => {
    const token =
      socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(' ')[1];

    if (!token) {
      return next(new Error('Authentication required for socket connection'));
    }

    try {
      const decoded = jwt.verify(token, config.JWT_SECRET) as any;
      socket.user = { _id: decoded.id, role: decoded.role, email: decoded.email };
      next();
    } catch (err) {
      next(new Error('Invalid socket authentication token'));
    }
  });

  // User connection tracking: Map<userId, Set<socketId>>
  const userSockets = new Map<string, Set<string>>();

  // Wire up notification service emitter
  setSocketEmitter((userId: string, event: string, data: any) => {
    const socketIds = userSockets.get(userId);
    if (socketIds) {
      socketIds.forEach((socketId) => {
        io.to(socketId).emit(event, data);
      });
    }
  });

  io.on('connection', (socket: AuthenticatedSocket) => {
    const userId = socket.user?._id;
    if (!userId) return;

    logger.info(`Socket connected: ${socket.id} (user: ${userId})`);

    // Track online user
    if (!userSockets.has(userId)) {
      userSockets.set(userId, new Set());
      io.emit(SOCKET_EVENTS.USER_ONLINE, { userId });
    }
    userSockets.get(userId)!.add(socket.id);

    // Join user's personal room for direct messages
    socket.join(`user:${userId}`);

    // Register chat event handlers
    registerChatHandlers(io, socket);

    socket.on('disconnect', () => {
      logger.info(`Socket disconnected: ${socket.id} (user: ${userId})`);
      const sockets = userSockets.get(userId);
      if (sockets) {
        sockets.delete(socket.id);
        if (sockets.size === 0) {
          userSockets.delete(userId);
          io.emit(SOCKET_EVENTS.USER_OFFLINE, { userId });
        }
      }
    });
  });

  return io;
};
