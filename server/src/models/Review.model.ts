import mongoose, { Schema } from 'mongoose';

const reviewSchema = new Schema({
  agreement: { type: Schema.Types.ObjectId, ref: 'Agreement', required: true },
  reviewer: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  reviewee: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  ratings: {
    overall: { type: Number, min: 1, max: 5, required: true },
    communication: { type: Number, min: 1, max: 5 },
    teachingQuality: { type: Number, min: 1, max: 5 },
    reliability: { type: Number, min: 1, max: 5 },
    knowledge: { type: Number, min: 1, max: 5 },
  },
  comment: { type: String, maxlength: 2000 },
  isPublic: { type: Boolean, default: true },
}, { timestamps: true });

reviewSchema.index({ agreement: 1, reviewer: 1 }, { unique: true });

export const Review = mongoose.model('Review', reviewSchema);
