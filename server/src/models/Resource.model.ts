import mongoose, { Schema, Document } from 'mongoose';

export interface IResource extends Document {
  agreement: mongoose.Types.ObjectId;
  uploader: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  fileUrl: string;
  cloudinaryId?: string;
  fileType?: string;
  fileName?: string;
  fileSize?: number;
  mimeType?: string;
  skill?: mongoose.Types.ObjectId;
  downloadCount: number;
  createdAt: Date;
}

const resourceSchema = new Schema<IResource>(
  {
    agreement: { type: Schema.Types.ObjectId, ref: 'Agreement', required: true, index: true },
    uploader: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true, maxlength: 200 },
    description: { type: String, maxlength: 1000 },
    fileUrl: { type: String, required: true },
    cloudinaryId: String,
    fileType: String,
    fileName: String,
    fileSize: Number,
    mimeType: String,
    skill: { type: Schema.Types.ObjectId, ref: 'Skill' },
    downloadCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Resource = mongoose.model<IResource>('Resource', resourceSchema);
