import mongoose, { Schema, Document } from 'mongoose';

export interface ILecture extends Document {
  lesson?: mongoose.Types.ObjectId;
  session?: mongoose.Types.ObjectId;
  agreement: mongoose.Types.ObjectId;
  uploader: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  cloudinaryId?: string;
  duration?: number;
  size?: number;
  format?: string;
  visibility: 'participants' | 'public';
  progress: Array<{
    user: mongoose.Types.ObjectId;
    watchedPercent: number;
    lastPosition: number;
    completed: boolean;
    lastWatched?: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const lectureSchema = new Schema<ILecture>(
  {
    lesson: { type: Schema.Types.ObjectId, ref: 'Lesson' },
    session: { type: Schema.Types.ObjectId, ref: 'Session' },
    agreement: { type: Schema.Types.ObjectId, ref: 'Agreement', required: true, index: true },
    uploader: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, maxlength: 2000 },
    videoUrl: { type: String, required: true },
    thumbnailUrl: String,
    cloudinaryId: String,
    duration: Number, // seconds
    size: Number, // bytes
    format: String,
    visibility: { type: String, enum: ['participants', 'public'], default: 'participants' },
    progress: [
      {
        user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
        watchedPercent: { type: Number, default: 0, min: 0, max: 100 },
        lastPosition: { type: Number, default: 0 }, // seconds
        completed: { type: Boolean, default: false },
        lastWatched: Date,
      },
    ],
  },
  { timestamps: true }
);

export const Lecture = mongoose.model<ILecture>('Lecture', lectureSchema);
