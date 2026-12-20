import mongoose, { Schema, Document } from 'mongoose';

export interface IReport extends Document {
  reporter: mongoose.Types.ObjectId;
  targetType: 'user' | 'message' | 'lecture' | 'resource' | 'agreement';
  targetId: mongoose.Types.ObjectId;
  reason: 'fake_profile' | 'scam' | 'harassment' | 'inappropriate_content' | 'spam' | 'copyright' | 'suspicious';
  description?: string;
  status: 'pending' | 'resolved' | 'dismissed';
  resolution?: string;
  resolvedBy?: mongoose.Types.ObjectId;
  resolvedAt?: Date;
  createdAt: Date;
}

const reportSchema = new Schema<IReport>(
  {
    reporter: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    targetType: {
      type: String,
      enum: ['user', 'message', 'lecture', 'resource', 'agreement'],
      required: true,
    },
    targetId: { type: Schema.Types.ObjectId, required: true },
    reason: {
      type: String,
      enum: ['fake_profile', 'scam', 'harassment', 'inappropriate_content', 'spam', 'copyright', 'suspicious'],
      required: true,
    },
    description: { type: String, maxlength: 2000 },
    status: { type: String, enum: ['pending', 'resolved', 'dismissed'], default: 'pending', index: true },
    resolution: String,
    resolvedBy: { type: Schema.Types.ObjectId, ref: 'User' },
    resolvedAt: Date,
  },
  { timestamps: true }
);

export const Report = mongoose.model<IReport>('Report', reportSchema);
