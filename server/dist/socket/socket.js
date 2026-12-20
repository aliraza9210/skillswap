"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initSocket = void 0;
const socket_io_1 = require("socket.io");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const environment_1 = require("../config/environment");
const logger_1 = require("../utils/logger");
const notification_service_1 = require("../services/notification.service");
const chat_handler_1 = require("./handlers/chat.handler");
const events_1 = require("../constants/events");
const initSocket = (httpServer) => {
    const io = new socket_io_1.Server(httpServer, {
        cors: {
            origin: environment_1.config.CLIENT_URL,
            credentials: true,
        },
        pingTimeout: 60000,
    });
    // JWT handshake authentication
    io.use((socket, next) => {
        const token = socket.handshake.auth?.token || socket.handshake.headers?.authorization?.split(' ')[1];
        if (!token) {
            return next(new Error('Authentication required for socket connection'));
        }
        try {
            const decoded = jsonwebtoken_1.default.verify(token, environment_1.config.JWT_SECRET);
            socket.user = { _id: decoded.id, role: decoded.role, email: decoded.email };
            next();
        }
        catch (err) {
            next(new Error('Invalid socket authentication token'));
        }
    });
    // User connection tracking: Map<userId, Set<socketId>>
    const userSockets = new Map();
    // Wire up notification service emitter
    (0, notification_service_1.setSocketEmitter)((userId, event, data) => {
        const socketIds = userSockets.get(userId);
        if (socketIds) {
            socketIds.forEach((socketId) => {
                io.to(socketId).emit(event, data);
            });
        }
    });
    io.on('connection', (socket) => {
        const userId = socket.user?._id;
        if (!userId)
            return;
        logger_1.logger.info(`Socket connected: ${socket.id} (user: ${userId})`);
        // Track online user
        if (!userSockets.has(userId)) {
            userSockets.set(userId, new Set());
            io.emit(events_1.SOCKET_EVENTS.USER_ONLINE, { userId });
        }
        userSockets.get(userId).add(socket.id);
        // Join user's personal room for direct messages
        socket.join(`user:${userId}`);
        // Register chat event handlers
        (0, chat_handler_1.registerChatHandlers)(io, socket);
        socket.on('disconnect', () => {
            logger_1.logger.info(`Socket disconnected: ${socket.id} (user: ${userId})`);
            const sockets = userSockets.get(userId);
            if (sockets) {
                sockets.delete(socket.id);
                if (sockets.size === 0) {
                    userSockets.delete(userId);
                    io.emit(events_1.SOCKET_EVENTS.USER_OFFLINE, { userId });
                }
            }
        });
    });
    return io;
};
exports.initSocket = initSocket;
//# sourceMappingURL=socket.js.map