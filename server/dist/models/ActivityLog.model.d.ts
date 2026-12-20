import mongoose, { Document } from 'mongoose';
export interface IActivityLog extends Document {
    user: mongoose.Types.ObjectId;
    action: string;
    targetType?: string;
    targetId?: mongoose.Types.ObjectId;
    ipAddress?: string;
    userAgent?: string;
    metadata?: Record<string, any>;
    createdAt: Date;
}
export declare const ActivityLog: mongoose.Model<IActivityLog, {}, {}, {}, Document<unknown, {}, IActivityLog, {}, mongoose.DefaultSchemaOptions> & IActivityLog & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IActivityLog>;
//# sourceMappingURL=ActivityLog.model.d.ts.map