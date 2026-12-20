import mongoose, { Document } from 'mongoose';
export interface IReport extends Document {
    reporter: mongoose.Types.ObjectId;
    targetType: 'user' | 'message' | 'lecture' | 'resource' | 'agreement';
    targetId: mongoose.Types.ObjectId;
    reason: 'fake_profile' | 'scam' | 'harassment' | 'inappropriate_content' | 'spam' | 'copyright' | 'suspicious';
    description?: string;
    status: 'pending' | 'resolved' | 'dismissed';
    resolution?: string;
    resolvedBy?: mongoose.Types.ObjectId;
    resolvedAt?: Date;
    createdAt: Date;
}
export declare const Report: mongoose.Model<IReport, {}, {}, {}, Document<unknown, {}, IReport, {}, mongoose.DefaultSchemaOptions> & IReport & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IReport>;
//# sourceMappingURL=Report.model.d.ts.map