import mongoose, { Document } from 'mongoose';
export interface ILesson extends Document {
    agreement: mongoose.Types.ObjectId;
    skill: mongoose.Types.ObjectId;
    creator: mongoose.Types.ObjectId;
    title: string;
    description?: string;
    lessonNumber: number;
    content: Array<{
        type: 'text' | 'video' | 'pdf' | 'image' | 'link' | 'assignment';
        data: string;
        label?: string;
    }>;
    isPublished: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Lesson: mongoose.Model<ILesson, {}, {}, {}, Document<unknown, {}, ILesson, {}, mongoose.DefaultSchemaOptions> & ILesson & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ILesson>;
//# sourceMappingURL=Lesson.model.d.ts.map