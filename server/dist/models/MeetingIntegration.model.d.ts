import mongoose, { Document } from 'mongoose';
export interface IMeetingIntegration extends Document {
    user: mongoose.Types.ObjectId;
    provider: 'zoom' | 'google' | 'manual';
    accessToken?: string;
    refreshToken?: string;
    expiresAt?: Date;
    providerEmail?: string;
    isConnected: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const MeetingIntegration: mongoose.Model<IMeetingIntegration, {}, {}, {}, Document<unknown, {}, IMeetingIntegration, {}, mongoose.DefaultSchemaOptions> & IMeetingIntegration & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IMeetingIntegration>;
//# sourceMappingURL=MeetingIntegration.model.d.ts.map