import mongoose, { Schema } from 'mongoose';
export declare const Review: mongoose.Model<{
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    agreement: mongoose.Types.ObjectId;
    reviewer: mongoose.Types.ObjectId;
    reviewee: mongoose.Types.ObjectId;
    ratings?: {
        overall: number;
        communication?: number | null | undefined;
        teachingQuality?: number | null | undefined;
        reliability?: number | null | undefined;
        knowledge?: number | null | undefined;
    } | null | undefined;
    comment?: string | null | undefined;
    isPublic: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=Review.model.d.ts.map