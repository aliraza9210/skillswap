import mongoose, { Schema, Document } from 'mongoose';

export interface ILesson extends Document {
  agreement: mongoose.Types.ObjectId;
  skill: mongoose.Types.ObjectId;
  creator: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  lessonNumber: number;
  content: Array<{
    type: 'text' | 'video' | 'pdf' | 'image' | 'link' | 'assignment';
    data: string;
    label?: string;
  }>;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const lessonSchema = new Schema<ILesson>(
  {
    agreement: { type: Schema.Types.ObjectId, ref: 'Agreement', required: true, index: true },
    skill: { type: Schema.Types.ObjectId, ref: 'Skill' },
    creator: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, maxlength: 2000 },
    lessonNumber: { type: Number, required: true },
    content: [
      {
        type: {
          type: String,
          enum: ['text', 'video', 'pdf', 'image', 'link', 'assignment'],
          required: true,
        },
        data: { type: String, required: true },
        label: String,
      },
    ],
    isPublished: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const Lesson = mongoose.model<ILesson>('Lesson', lessonSchema);
