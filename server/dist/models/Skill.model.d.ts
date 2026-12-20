import mongoose, { Schema } from 'mongoose';
export declare const Skill: mongoose.Model<{
    name: string;
    slug: string;
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    name: string;
    slug: string;
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    name: string;
    slug: string;
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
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
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    name: string;
    slug: string;
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
    isActive: boolean;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    name: string;
    slug: string;
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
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
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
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
    category?: mongoose.Types.ObjectId | null | undefined;
    description?: string | null | undefined;
    icon?: string | null | undefined;
    popularity: number;
    isActive: boolean;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=Skill.model.d.ts.map