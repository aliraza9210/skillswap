import { Notification, NotificationType } from '../models/Notification.model';
import { getPagination, buildPaginationMeta } from '../utils/pagination';
import { ApiError } from '../utils/ApiError';
import { logger } from '../utils/logger';

// This will be set by the socket module after initialization
let emitToUser: ((userId: string, event: string, data: any) => void) | null = null;

export const setSocketEmitter = (
  fn: (userId: string, event: string, data: any) => void
) => {
  emitToUser = fn;
};

export const notificationService = {
  async create(
    userId: string,
    type: NotificationType,
    title: string,
    body: string,
    data: Record<string, any> = {},
    actionUrl?: string
  ) {
    const notification = await Notification.create({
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
      } catch (err) {
        logger.error('Failed to emit notification:', err);
      }
    }

    return notification;
  },

  async getForUser(userId: string, query: Record<string, any>) {
    const { page, limit, skip } = getPagination(query);
    const filter: Record<string, any> = { user: userId };
    if (query.unread === 'true') filter.isRead = false;

    const [notifications, total] = await Promise.all([
      Notification.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Notification.countDocuments(filter),
    ]);

    return {
      notifications,
      meta: buildPaginationMeta(total, page, limit),
      unreadCount: await Notification.countDocuments({ user: userId, isRead: false }),
    };
  },

  async markRead(notificationId: string, userId: string) {
    const notification = await Notification.findOneAndUpdate(
      { _id: notificationId, user: userId },
      { isRead: true },
      { new: true }
    );
    if (!notification) throw new ApiError(404, 'Notification not found');
    return notification;
  },

  async markAllRead(userId: string) {
    await Notification.updateMany({ user: userId, isRead: false }, { isRead: true });
  },
};
