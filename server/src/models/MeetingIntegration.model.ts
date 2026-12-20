import mongoose, { Schema, Document } from 'mongoose';

export interface IMeetingIntegration extends Document {
  user: mongoose.Types.ObjectId;
  provider: 'zoom' | 'google' | 'manual';
  accessToken?: string;
  refreshToken?: string;
  expiresAt?: Date;
  providerEmail?: string;
  isConnected: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const meetingIntegrationSchema = new Schema<IMeetingIntegration>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    provider: { type: String, enum: ['zoom', 'google', 'manual'] },
    // NOTE: In production, encrypt these tokens before storing
    accessToken: { type: String, select: false },
    refreshToken: { type: String, select: false },
    expiresAt: Date,
    providerEmail: String,
    isConnected: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const MeetingIntegration = mongoose.model<IMeetingIntegration>(
  'MeetingIntegration',
  meetingIntegrationSchema
);
