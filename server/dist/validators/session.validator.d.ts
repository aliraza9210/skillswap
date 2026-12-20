import { z } from 'zod';
export declare const createSessionSchema: z.ZodObject<{
    agreementId: z.ZodString;
    title: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    sessionNumber: z.ZodOptional<z.ZodNumber>;
    date: z.ZodString;
    startTime: z.ZodString;
    duration: z.ZodNumber;
    timezone: z.ZodOptional<z.ZodString>;
    meetingProvider: z.ZodOptional<z.ZodEnum<{
        google_meet: "google_meet";
        manual: "manual";
        zoom: "zoom";
    }>>;
    meetingUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
}, z.core.$strip>;
export declare const updateSessionSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodString>;
    startTime: z.ZodOptional<z.ZodString>;
    duration: z.ZodOptional<z.ZodNumber>;
    meetingUrl: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    notes: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const cancelSessionSchema: z.ZodObject<{
    reason: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=session.validator.d.ts.map