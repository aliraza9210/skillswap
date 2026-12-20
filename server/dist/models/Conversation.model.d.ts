import mongoose, { Document } from 'mongoose';
export interface IConversation extends Document {
    participants: mongoose.Types.ObjectId[];
    agreement?: mongoose.Types.ObjectId;
    lastMessage?: mongoose.Types.ObjectId;
    unreadCount: Map<string, number>;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Conversation: mongoose.Model<IConversation, {}, {}, {}, Document<unknown, {}, IConversation, {}, mongoose.DefaultSchemaOptions> & IConversation & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IConversation>;
//# sourceMappingURL=Conversation.model.d.ts.map