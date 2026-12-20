import mongoose, { Schema, Document } from 'mongoose';

export interface ISession extends Document {
  agreement: mongoose.Types.ObjectId;
  teacher: mongoose.Types.ObjectId;
  learner: mongoose.Types.ObjectId;
  skill: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  sessionNumber?: number;
  date: Date;
  startTime: string;
  endTime?: string;
  duration: number; // in minutes
  timezone?: string;
  meetingProvider: 'zoom' | 'whatsapp' | 'google_classroom' | 'google_meet' | 'screen_recording' | 'manual';
  meetingUrl?: string;
  meetingId?: string;
  passcode?: string;
  whatsappNumber?: string;
  classroomCode?: string;
  recordingUrl?: string;
  status: 'scheduled' | 'live' | 'completed' | 'cancelled' | 'missed';
  recording?: {
    url?: string;
    duration?: number;
    size?: number;
    cloudinaryId?: string;
  };
  notes?: string;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const sessionSchema = new Schema<ISession>(
  {
    agreement: { type: Schema.Types.ObjectId, ref: 'Agreement', required: true, index: true },
    teacher: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    learner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    skill: { type: Schema.Types.ObjectId, ref: 'Skill', required: true },
    title: { type: String, required: true, trim: true },
    description: String,
    sessionNumber: Number,
    date: { type: Date, required: true, index: true },
    startTime: { type: String, required: true },
    endTime: String,
    duration: { type: Number, default: 60 },
    timezone: String,
    meetingProvider: {
      type: String,
      enum: ['zoom', 'whatsapp', 'google_classroom', 'google_meet', 'screen_recording', 'manual'],
      default: 'google_meet',
    },
    meetingUrl: String,
    meetingId: String,
    passcode: String,
    whatsappNumber: String,
    classroomCode: String,
    recordingUrl: String,
    status: {
      type: String,
      enum: ['scheduled', 'live', 'completed', 'cancelled', 'missed'],
      default: 'scheduled',
      index: true,
    },
    recording: {
      url: String,
      duration: Number,
      size: Number,
      cloudinaryId: String,
    },
    notes: String,
    completedAt: Date,
  },
  { timestamps: true }
);

export const Session = mongoose.model<ISession>('Session', sessionSchema);
