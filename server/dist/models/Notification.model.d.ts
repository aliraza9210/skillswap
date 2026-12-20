import mongoose, { Document } from 'mongoose';
export type NotificationType = 'new_proposal' | 'proposal_accepted' | 'proposal_rejected' | 'agreement_created' | 'agreement_accepted' | 'agreement_completed' | 'new_message' | 'session_scheduled' | 'session_reminder' | 'session_cancelled' | 'session_completed' | 'lecture_uploaded' | 'resource_uploaded' | 'review_received' | 'system';
export interface INotification extends Document {
    user: mongoose.Types.ObjectId;
    type: NotificationType;
    title: string;
    body: string;
    data: Record<string, any>;
    isRead: boolean;
    actionUrl?: string;
    createdAt: Date;
}
export declare const Notification: mongoose.Model<INotification, {}, {}, {}, Document<unknown, {}, INotification, {}, mongoose.DefaultSchemaOptions> & INotification & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, INotification>;
//# sourceMappingURL=Notification.model.d.ts.map