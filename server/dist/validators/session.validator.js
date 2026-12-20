"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelSessionSchema = exports.updateSessionSchema = exports.createSessionSchema = void 0;
const zod_1 = require("zod");
exports.createSessionSchema = zod_1.z.object({
    agreementId: zod_1.z.string().min(1),
    title: zod_1.z.string().min(3).max(200),
    description: zod_1.z.string().max(1000).optional(),
    sessionNumber: zod_1.z.number().int().min(1).optional(),
    date: zod_1.z.string().min(1, 'Date is required'),
    startTime: zod_1.z.string().regex(/^([0-1]?\d|2[0-3]):([0-5]\d)$/, 'Invalid time format HH:MM'),
    duration: zod_1.z.number().int().min(15).max(480), // minutes
    timezone: zod_1.z.string().optional(),
    meetingProvider: zod_1.z.enum(['zoom', 'google_meet', 'manual']).optional(),
    meetingUrl: zod_1.z.string().url().optional().or(zod_1.z.literal('')),
});
exports.updateSessionSchema = zod_1.z.object({
    title: zod_1.z.string().min(3).max(200).optional(),
    description: zod_1.z.string().max(1000).optional(),
    date: zod_1.z.string().optional(),
    startTime: zod_1.z.string().optional(),
    duration: zod_1.z.number().int().min(15).max(480).optional(),
    meetingUrl: zod_1.z.string().url().optional().or(zod_1.z.literal('')),
    notes: zod_1.z.string().max(2000).optional(),
});
exports.cancelSessionSchema = zod_1.z.object({
    reason: zod_1.z.string().min(5).max(500).optional(),
});
//# sourceMappingURL=session.validator.js.map