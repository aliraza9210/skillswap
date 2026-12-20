import { NotificationType } from '../models/Notification.model';
export declare const setSocketEmitter: (fn: (userId: string, event: string, data: any) => void) => void;
export declare const notificationService: {
    create(userId: string, type: NotificationType, title: string, body: string, data?: Record<string, any>, actionUrl?: string): Promise<import("mongoose").Document<unknown, {}, import("../models/Notification.model").INotification, {}, import("mongoose").DefaultSchemaOptions> & import("../models/Notification.model").INotification & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    getForUser(userId: string, query: Record<string, any>): Promise<{
        notifications: (import("../models/Notification.model").INotification & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
            hasNextPage: boolean;
            hasPrevPage: boolean;
        };
        unreadCount: number;
    }>;
    markRead(notificationId: string, userId: string): Promise<import("mongoose").Document<unknown, {}, import("../models/Notification.model").INotification, {}, import("mongoose").DefaultSchemaOptions> & import("../models/Notification.model").INotification & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    markAllRead(userId: string): Promise<void>;
};
//# sourceMappingURL=notification.service.d.ts.map