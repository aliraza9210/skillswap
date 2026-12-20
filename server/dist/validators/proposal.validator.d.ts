import { z } from 'zod';
export declare const createProposalSchema: z.ZodObject<{
    receiverId: z.ZodString;
    skillOfferedId: z.ZodString;
    skillRequestedId: z.ZodString;
    message: z.ZodString;
    sessions: z.ZodNumber;
    sessionDuration: z.ZodNumber;
    preferredDays: z.ZodOptional<z.ZodArray<z.ZodString>>;
    preferredTime: z.ZodOptional<z.ZodString>;
    timezone: z.ZodOptional<z.ZodString>;
    startDate: z.ZodOptional<z.ZodString>;
    endDate: z.ZodOptional<z.ZodString>;
    meetingPreference: z.ZodDefault<z.ZodEnum<{
        google_meet: "google_meet";
        manual: "manual";
        zoom: "zoom";
    }>>;
}, z.core.$strip>;
//# sourceMappingURL=proposal.validator.d.ts.map