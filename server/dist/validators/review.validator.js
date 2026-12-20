"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createReportSchema = exports.createReviewSchema = void 0;
const zod_1 = require("zod");
exports.createReviewSchema = zod_1.z.object({
    agreementId: zod_1.z.string().min(1),
    revieweeId: zod_1.z.string().min(1),
    ratings: zod_1.z.object({
        overall: zod_1.z.number().int().min(1).max(5),
        communication: zod_1.z.number().int().min(1).max(5).optional(),
        teachingQuality: zod_1.z.number().int().min(1).max(5).optional(),
        reliability: zod_1.z.number().int().min(1).max(5).optional(),
        knowledge: zod_1.z.number().int().min(1).max(5).optional(),
    }),
    comment: zod_1.z.string().max(2000).optional(),
});
exports.createReportSchema = zod_1.z.object({
    targetType: zod_1.z.enum(['user', 'message', 'lecture', 'resource', 'agreement']),
    targetId: zod_1.z.string().min(1),
    reason: zod_1.z.enum([
        'fake_profile', 'scam', 'harassment', 'inappropriate_content',
        'spam', 'copyright', 'suspicious',
    ]),
    description: zod_1.z.string().max(2000).optional(),
});
//# sourceMappingURL=review.validator.js.map