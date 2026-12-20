import mongoose, { Schema } from 'mongoose';

const skillSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true, index: true },
  category: { type: Schema.Types.ObjectId, ref: 'Category', index: true },
  description: String,
  icon: String,
  popularity: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

export const Skill = mongoose.model('Skill', skillSchema);
