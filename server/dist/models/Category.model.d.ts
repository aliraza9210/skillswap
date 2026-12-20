import mongoose, { Schema, Document } from 'mongoose';
export declare const Category: mongoose.Model<{
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, Document<unknown, {}, {
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, Document<unknown, {}, {
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    name: string;
    slug: string;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    order: number;
    isActive: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=Category.model.d.ts.map