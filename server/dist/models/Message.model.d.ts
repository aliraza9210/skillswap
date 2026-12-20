import mongoose, { Document } from 'mongoose';
export interface IMessage extends Document {
    conversation: mongoose.Types.ObjectId;
    sender: mongoose.Types.ObjectId;
    content: string;
    type: 'text' | 'file' | 'meetingLink' | 'sessionInfo' | 'system';
    attachments?: Array<{
        url: string;
        name: string;
        size: number;
        mimeType: string;
    }>;
    readBy: Array<{
        user: mongoose.Types.ObjectId;
        readAt: Date;
    }>;
    isDeleted: boolean;
    createdAt: Date;
}
export declare const Message: mongoose.Model<IMessage, {}, {}, {}, Document<unknown, {}, IMessage, {}, mongoose.DefaultSchemaOptions> & IMessage & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IMessage>;
//# sourceMappingURL=Message.model.d.ts.map