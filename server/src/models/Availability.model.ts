import mongoose, { Schema, Document } from 'mongoose';

export interface IAvailability extends Document {
  user: mongoose.Types.ObjectId;
  schedule: Array<{
    day: string;
    slots: Array<{ start: string; end: string }>;
    isAvailable: boolean;
  }>;
  timezone: string;
  updatedAt: Date;
}

const availabilitySchema = new Schema<IAvailability>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    schedule: [
      {
        day: {
          type: String,
          enum: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'],
          required: true,
        },
        slots: [
          {
            start: { type: String, required: true }, // '20:00'
            end: { type: String, required: true },   // '23:00'
          },
        ],
        isAvailable: { type: Boolean, default: true },
      },
    ],
    timezone: { type: String, default: 'UTC' },
  },
  { timestamps: true }
);

export const Availability = mongoose.model<IAvailability>('Availability', availabilitySchema);
