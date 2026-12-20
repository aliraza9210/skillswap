import mongoose, { Schema } from 'mongoose';
export declare const Agreement: mongoose.Model<{
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    proposal?: mongoose.Types.ObjectId | null | undefined;
    participants: mongoose.Types.DocumentArray<{
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }, {}, {}> & {
        user?: mongoose.Types.ObjectId | null | undefined;
        skillToTeach?: mongoose.Types.ObjectId | null | undefined;
        skillToLearn?: mongoose.Types.ObjectId | null | undefined;
        totalSessions?: number | null | undefined;
        completedSessions: number;
        role?: "initiator" | "responder" | null | undefined;
    }>;
    title: string;
    terms?: string | null | undefined;
    durationDays?: number | null | undefined;
    meetingProvider: "google_meet" | "manual" | "zoom";
    status: "active" | "cancelled" | "completed" | "disputed" | "pending_acceptance";
    acceptedBy: mongoose.Types.ObjectId[];
    startDate?: NativeDate | null | undefined;
    endDate?: NativeDate | null | undefined;
    completedAt?: NativeDate | null | undefined;
    activityLog: mongoose.Types.DocumentArray<{
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }, {}, {}> & {
        action?: string | null | undefined;
        user?: mongoose.Types.ObjectId | null | undefined;
        timestamp?: NativeDate | null | undefined;
        metadata?: any;
    }>;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
//# sourceMappingURL=Agreement.model.d.ts.map