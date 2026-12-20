import mongoose, { Document } from 'mongoose';
export interface ILecture extends Document {
    lesson?: mongoose.Types.ObjectId;
    session?: mongoose.Types.ObjectId;
    agreement: mongoose.Types.ObjectId;
    uploader: mongoose.Types.ObjectId;
    title: string;
    description?: string;
    videoUrl: string;
    thumbnailUrl?: string;
    cloudinaryId?: string;
    duration?: number;
    size?: number;
    format?: string;
    visibility: 'participants' | 'public';
    progress: Array<{
        user: mongoose.Types.ObjectId;
        watchedPercent: number;
        lastPosition: number;
        completed: boolean;
        lastWatched?: Date;
    }>;
    createdAt: Date;
    updatedAt: Date;
}
export declare const Lecture: mongoose.Model<ILecture, {}, {}, {}, Document<unknown, {}, ILecture, {}, mongoose.DefaultSchemaOptions> & ILecture & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, ILecture>;
//# sourceMappingURL=Lecture.model.d.ts.map