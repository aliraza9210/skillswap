"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAvailabilitySchema = exports.updateSkillsSchema = exports.updateProfileSchema = void 0;
const zod_1 = require("zod");
exports.updateProfileSchema = zod_1.z.object({
    fullName: zod_1.z.string().min(2).max(100).optional(),
    bio: zod_1.z.string().max(500).optional(),
    location: zod_1.z.string().max(100).optional(),
    timezone: zod_1.z.string().optional(),
    languages: zod_1.z.array(zod_1.z.string()).optional(),
    experience: zod_1.z.enum(['beginner', 'intermediate', 'advanced', 'expert']).optional(),
    education: zod_1.z.string().max(200).optional(),
    profession: zod_1.z.string().max(100).optional(),
    linkedin: zod_1.z.string().url('Invalid LinkedIn URL').optional().or(zod_1.z.literal('')),
    github: zod_1.z.string().url('Invalid GitHub URL').optional().or(zod_1.z.literal('')),
    website: zod_1.z.string().url('Invalid URL').optional().or(zod_1.z.literal('')),
    portfolio: zod_1.z.array(zod_1.z.string().url()).optional(),
});
exports.updateSkillsSchema = zod_1.z.object({
    skillsTeach: zod_1.z.array(zod_1.z.string()).min(0).max(20),
    skillsLearn: zod_1.z.array(zod_1.z.string()).min(0).max(20),
});
exports.updateAvailabilitySchema = zod_1.z.object({
    schedule: zod_1.z.array(zod_1.z.object({
        day: zod_1.z.enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
        slots: zod_1.z.array(zod_1.z.object({
            start: zod_1.z.string().regex(/^([0-1]?\d|2[0-3]):([0-5]\d)$/, 'Invalid time format HH:MM'),
            end: zod_1.z.string().regex(/^([0-1]?\d|2[0-3]):([0-5]\d)$/, 'Invalid time format HH:MM'),
        })),
        isAvailable: zod_1.z.boolean().default(true),
    })),
    timezone: zod_1.z.string(),
});
//# sourceMappingURL=user.validator.js.map