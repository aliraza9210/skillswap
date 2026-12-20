import mongoose, { Schema, Document } from 'mongoose';

export interface IMessage extends Document {
  conversation: mongoose.Types.ObjectId;
  sender: mongoose.Types.ObjectId;
  content: string;
  type: 'text' | 'file' | 'meetingLink' | 'sessionInfo' | 'system';
  attachments?: Array<{ url: string; name: string; size: number; mimeType: string }>;
  readBy: Array<{ user: mongoose.Types.ObjectId; readAt: Date }>;
  isDeleted: boolean;
  createdAt: Date;
}

const messageSchema = new Schema<IMessage>(
  {
    conversation: { type: Schema.Types.ObjectId, ref: 'Conversation', required: true, index: true },
    sender: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true, maxlength: 5000 },
    type: {
      type: String,
      enum: ['text', 'file', 'meetingLink', 'sessionInfo', 'system'],
      default: 'text',
    },
    attachments: [
      {
        url: String,
        name: String,
        size: Number,
        mimeType: String,
      },
    ],
    readBy: [
      {
        user: { type: Schema.Types.ObjectId, ref: 'User' },
        readAt: { type: Date, default: Date.now },
      },
    ],
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Message = mongoose.model<IMessage>('Message', messageSchema);
