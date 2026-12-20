import mongoose, { Schema, Document } from 'mongoose';

export type NotificationType =
  | 'new_proposal'
  | 'proposal_accepted'
  | 'proposal_rejected'
  | 'agreement_created'
  | 'agreement_accepted'
  | 'agreement_completed'
  | 'new_message'
  | 'session_scheduled'
  | 'session_reminder'
  | 'session_cancelled'
  | 'session_completed'
  | 'lecture_uploaded'
  | 'resource_uploaded'
  | 'review_received'
  | 'system';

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

const notificationSchema = new Schema<INotification>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: [
        'new_proposal', 'proposal_accepted', 'proposal_rejected',
        'agreement_created', 'agreement_accepted', 'agreement_completed',
        'new_message', 'session_scheduled', 'session_reminder',
        'session_cancelled', 'session_completed',
        'lecture_uploaded', 'resource_uploaded',
        'review_received', 'system',
      ],
      required: true,
    },
    title: { type: String, required: true },
    body: { type: String, required: true },
    data: { type: Schema.Types.Mixed, default: {} },
    isRead: { type: Boolean, default: false, index: true },
    actionUrl: String,
  },
  { timestamps: true }
);

// TTL: auto-delete notifications older than 90 days
notificationSchema.index({ createdAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60 });

export const Notification = mongoose.model<INotification>('Notification', notificationSchema);
