"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelAgreementSchema = exports.createAgreementSchema = void 0;
const zod_1 = require("zod");
exports.createAgreementSchema = zod_1.z.object({
    proposalId: zod_1.z.string().min(1, 'Proposal ID is required'),
    title: zod_1.z.string().min(3).max(200),
    terms: zod_1.z.string().max(5000).optional(),
    durationDays: zod_1.z.number().int().min(1).max(365).optional(),
    meetingProvider: zod_1.z.enum(['zoom', 'google_meet', 'manual']).default('manual'),
});
exports.cancelAgreementSchema = zod_1.z.object({
    reason: zod_1.z.string().min(5).max(500),
});
//# sourceMappingURL=agreement.validator.js.map