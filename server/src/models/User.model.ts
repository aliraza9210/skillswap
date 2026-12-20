import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  email: string;
  username: string;
  passwordHash?: string;
  role: 'user' | 'admin';
  profile: {
    fullName?: string;
    bio?: string;
    location?: string;
    timezone?: string;
    languages?: string[];
    experience?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
    education?: string;
    profession?: string;
    avatarUrl?: string;
    linkedin?: string;
    github?: string;
    website?: string;
    portfolio?: string[];
  };
  skillsTeach: mongoose.Types.ObjectId[];
  skillsLearn: mongoose.Types.ObjectId[];
  stats: {
    rating: number;
    totalReviews: number;
    completedExchanges: number;
    teachingSessions: number;
    learningSessions: number;
    responseRate: number;
  };
  verification: {
    email: boolean;
    emailToken?: string;
    emailTokenExpiry?: Date;
    phone: boolean;
  };
  passwordResetToken?: string;
  passwordResetExpiry?: Date;
  refreshToken?: string;
  isActive: boolean;
  isSuspended: boolean;
  suspendedReason?: string;
  isProfileComplete: boolean;
  lastActive?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, unique: true, index: true, lowercase: true, required: true },
    username: { type: String, unique: true, index: true, lowercase: true, required: true },
    passwordHash: { type: String, select: false, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    profile: {
      fullName: String,
      bio: String,
      location: String,
      timezone: { type: String, default: 'UTC' },
      languages: [String],
      experience: { type: String, enum: ['beginner', 'intermediate', 'advanced', 'expert'] },
      education: String,
      profession: String,
      avatarUrl: String,
      linkedin: String,
      github: String,
      website: String,
      portfolio: [String],
    },
    skillsTeach: [{ type: Schema.Types.ObjectId, ref: 'Skill' }],
    skillsLearn: [{ type: Schema.Types.ObjectId, ref: 'Skill' }],
    stats: {
      rating: { type: Number, default: 0 },
      totalReviews: { type: Number, default: 0 },
      completedExchanges: { type: Number, default: 0 },
      teachingSessions: { type: Number, default: 0 },
      learningSessions: { type: Number, default: 0 },
      responseRate: { type: Number, default: 0 },
    },
    verification: {
      email: { type: Boolean, default: false },
      emailToken: { type: String, select: false },
      emailTokenExpiry: { type: Date, select: false },
      phone: { type: Boolean, default: false },
    },
    passwordResetToken: { type: String, select: false },
    passwordResetExpiry: { type: Date, select: false },
    refreshToken: { type: String, select: false },
    isActive: { type: Boolean, default: true },
    isSuspended: { type: Boolean, default: false },
    suspendedReason: String,
    isProfileComplete: { type: Boolean, default: false },
    lastActive: Date,
  },
  { timestamps: true }
);

userSchema.index({ skillsTeach: 1, skillsLearn: 1 });

export const User = mongoose.model<IUser>('User', userSchema);
