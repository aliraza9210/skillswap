"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProposalSchema = void 0;
const zod_1 = require("zod");
exports.createProposalSchema = zod_1.z.object({
    receiverId: zod_1.z.string().min(1, 'Receiver is required'),
    skillOfferedId: zod_1.z.string().min(1, 'Skill offered is required'),
    skillRequestedId: zod_1.z.string().min(1, 'Skill requested is required'),
    message: zod_1.z.string().min(10, 'Message must be at least 10 characters').max(1000),
    sessions: zod_1.z.number().int().min(1).max(50),
    sessionDuration: zod_1.z.number().int().min(15).max(240), // minutes
    preferredDays: zod_1.z.array(zod_1.z.string()).optional(),
    preferredTime: zod_1.z.string().optional(),
    timezone: zod_1.z.string().optional(),
    startDate: zod_1.z.string().optional(),
    endDate: zod_1.z.string().optional(),
    meetingPreference: zod_1.z.enum(['zoom', 'google_meet', 'manual']).default('manual'),
});
//# sourceMappingURL=proposal.validator.js.map