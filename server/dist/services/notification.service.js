"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationService = exports.setSocketEmitter = void 0;
const Notification_model_1 = require("../models/Notification.model");
const pagination_1 = require("../utils/pagination");
const ApiError_1 = require("../utils/ApiError");
const logger_1 = require("../utils/logger");
// This will be set by the socket module after initialization
let emitToUser = null;
const setSocketEmitter = (fn) => {
    emitToUser = fn;
};
exports.setSocketEmitter = setSocketEmitter;
exports.notificationService = {
    async create(userId, type, title, body, data = {}, actionUrl) {
        const notification = await Notification_model_1.Notification.create({
            user: userId,
            type,
            title,
            body,
            data,
            actionUrl,
        });
        // Emit real-time via Socket.IO if connected
        if (emitToUser) {
            try {
                emitToUser(userId, 'notification:new', notification.toObject());
            }
            catch (err) {
                logger_1.logger.error('Failed to emit notification:', err);
            }
        }
        return notification;
    },
    async getForUser(userId, query) {
        const { page, limit, skip } = (0, pagination_1.getPagination)(query);
        const filter = { user: userId };
        if (query.unread === 'true')
            filter.isRead = false;
        const [notifications, total] = await Promise.all([
            Notification_model_1.Notification.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
            Notification_model_1.Notification.countDocuments(filter),
        ]);
        return {
            notifications,
            meta: (0, pagination_1.buildPaginationMeta)(total, page, limit),
            unreadCount: await Notification_model_1.Notification.countDocuments({ user: userId, isRead: false }),
        };
    },
    async markRead(notificationId, userId) {
        const notification = await Notification_model_1.Notification.findOneAndUpdate({ _id: notificationId, user: userId }, { isRead: true }, { new: true });
        if (!notification)
            throw new ApiError_1.ApiError(404, 'Notification not found');
        return notification;
    },
    async markAllRead(userId) {
        await Notification_model_1.Notification.updateMany({ user: userId, isRead: false }, { isRead: true });
    },
};
//# sourceMappingURL=notification.service.js.map