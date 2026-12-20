import mongoose, { Schema } from 'mongoose';

const proposalSchema = new Schema({
  sender: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  receiver: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  skillOffered: { type: Schema.Types.ObjectId, ref: 'Skill', required: true },
  skillRequested: { type: Schema.Types.ObjectId, ref: 'Skill', required: true },
  message: { type: String, required: true, maxlength: 1000 },
  sessions: { type: Number, required: true, min: 1, max: 50 },
  sessionDuration: { type: Number, required: true },
  preferredDays: [{ type: String }],
  preferredTime: String,
  timezone: String,
  startDate: Date,
  endDate: Date,
  meetingPreference: { type: String, enum: ['zoom', 'google_meet', 'manual'], default: 'manual' },
  status: { type: String, enum: ['pending','accepted','rejected','cancelled','expired'], default: 'pending', index: true },
  statusHistory: [{ status: String, changedAt: Date, changedBy: Schema.Types.ObjectId }],
  expiresAt: { type: Date, default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) },
}, { timestamps: true });

export const Proposal = mongoose.model('Proposal', proposalSchema);
