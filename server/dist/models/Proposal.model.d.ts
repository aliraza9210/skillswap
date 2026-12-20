import mongoose, { Schema } from 'mongoose';
export declare const Proposal: mongoose.Model<{
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    sender: mongoose.Types.ObjectId;
    receiver: mongoose.Types.ObjectId;
    skillOffered: mongoose.Types.ObjectId;
    skillRequested: mongoose.Types.ObjectId;
    message: string;
    sessions: number;
    sessionDuration: number;
    preferredDays: string[];
    preferredTime?: string | null | undefined;
    timezone?: string | null | undefined;
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    meetingPreference: "google_meet" | "manual" | "zoom";
    status: "accepted" | "cancelled" | "expired" | "pending" | "rejected";
    statusHistory: mongoose.Types.DocumentArray<{
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }, {}, {}> & {
        status?: string | null | undefined;
        changedAt?: NativeDate | null | undefined;
        changedBy?: mongoose.Types.ObjectId | null | undefined;
    }>;
    expiresAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=Proposal.model.d.ts.map