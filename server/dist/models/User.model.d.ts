import mongoose, { Document } from 'mongoose';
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
export declare const User: mongoose.Model<IUser, {}, {}, {}, Document<unknown, {}, IUser, {}, mongoose.DefaultSchemaOptions> & IUser & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
//# sourceMappingURL=User.model.d.ts.map