import mongoose, { Schema } from 'mongoose';

const agreementSchema = new Schema({
  proposal: { type: Schema.Types.ObjectId, ref: 'Proposal' },
  participants: [{
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    skillToTeach: { type: Schema.Types.ObjectId, ref: 'Skill' },
    skillToLearn: { type: Schema.Types.ObjectId, ref: 'Skill' },
    totalSessions: Number,
    completedSessions: { type: Number, default: 0 },
    role: { type: String, enum: ['initiator', 'responder'] },
  }],
  title: { type: String, required: true },
  terms: String,
  durationDays: Number,
  meetingProvider: { type: String, enum: ['zoom', 'google_meet', 'manual'], default: 'manual' },
  status: { type: String, enum: ['pending_acceptance','active','completed','cancelled','disputed'], default: 'pending_acceptance', index: true },
  acceptedBy: [{ type: Schema.Types.ObjectId, ref: 'User' }],
  startDate: Date,
  endDate: Date,
  completedAt: Date,
  activityLog: [{ action: String, user: Schema.Types.ObjectId, timestamp: Date, metadata: Schema.Types.Mixed }],
}, { timestamps: true });

agreementSchema.index({ 'participants.user': 1, status: 1 });

export const Agreement = mongoose.model('Agreement', agreementSchema);
