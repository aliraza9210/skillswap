import mongoose, { Document } from 'mongoose';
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
    duration: number;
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
export declare const Session: mongoose.Model<ISession, {}, {}, {}, Document<unknown, {}, ISession, {}, mongoose.DefaultSchemaOptions> & ISession & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ISession>;
//# sourceMappingURL=Session.model.d.ts.map