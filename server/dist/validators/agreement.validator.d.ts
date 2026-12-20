import { z } from 'zod';
export declare const createAgreementSchema: z.ZodObject<{
    proposalId: z.ZodString;
    title: z.ZodString;
    terms: z.ZodOptional<z.ZodString>;
    durationDays: z.ZodOptional<z.ZodNumber>;
    meetingProvider: z.ZodDefault<z.ZodEnum<{
        google_meet: "google_meet";
        manual: "manual";
        zoom: "zoom";
    }>>;
}, z.core.$strip>;
export declare const cancelAgreementSchema: z.ZodObject<{
    reason: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=agreement.validator.d.ts.map