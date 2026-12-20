import { z } from 'zod';
export declare const createReviewSchema: z.ZodObject<{
    agreementId: z.ZodString;
    revieweeId: z.ZodString;
    ratings: z.ZodObject<{
        overall: z.ZodNumber;
        communication: z.ZodOptional<z.ZodNumber>;
        teachingQuality: z.ZodOptional<z.ZodNumber>;
        reliability: z.ZodOptional<z.ZodNumber>;
        knowledge: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>;
    comment: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const createReportSchema: z.ZodObject<{
    targetType: z.ZodEnum<{
        agreement: "agreement";
        lecture: "lecture";
        message: "message";
        resource: "resource";
        user: "user";
    }>;
    targetId: z.ZodString;
    reason: z.ZodEnum<{
        copyright: "copyright";
        fake_profile: "fake_profile";
        harassment: "harassment";
        inappropriate_content: "inappropriate_content";
        scam: "scam";
        spam: "spam";
        suspicious: "suspicious";
    }>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
//# sourceMappingURL=review.validator.d.ts.map