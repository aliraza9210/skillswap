import mongoose, { Document } from 'mongoose';
export interface IResource extends Document {
    agreement: mongoose.Types.ObjectId;
    uploader: mongoose.Types.ObjectId;
    title: string;
    description?: string;
    fileUrl: string;
    cloudinaryId?: string;
    fileType?: string;
    fileName?: string;
    fileSize?: number;
    mimeType?: string;
    skill?: mongoose.Types.ObjectId;
    downloadCount: number;
    createdAt: Date;
}
export declare const Resource: mongoose.Model<IResource, {}, {}, {}, Document<unknown, {}, IResource, {}, mongoose.DefaultSchemaOptions> & IResource & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IResource>;
//# sourceMappingURL=Resource.model.d.ts.map