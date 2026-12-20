import { z } from 'zod';
export declare const updateProfileSchema: z.ZodObject<{
    fullName: z.ZodOptional<z.ZodString>;
    bio: z.ZodOptional<z.ZodString>;
    location: z.ZodOptional<z.ZodString>;
    timezone: z.ZodOptional<z.ZodString>;
    languages: z.ZodOptional<z.ZodArray<z.ZodString>>;
    experience: z.ZodOptional<z.ZodEnum<{
        advanced: "advanced";
        beginner: "beginner";
        expert: "expert";
        intermediate: "intermediate";
    }>>;
    education: z.ZodOptional<z.ZodString>;
    profession: z.ZodOptional<z.ZodString>;
    linkedin: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    github: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    website: z.ZodUnion<[z.ZodOptional<z.ZodString>, z.ZodLiteral<"">]>;
    portfolio: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const updateSkillsSchema: z.ZodObject<{
    skillsTeach: z.ZodArray<z.ZodString>;
    skillsLearn: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export declare const updateAvailabilitySchema: z.ZodObject<{
    schedule: z.ZodArray<z.ZodObject<{
        day: z.ZodEnum<{
            friday: "friday";
            monday: "monday";
            saturday: "saturday";
            sunday: "sunday";
            thursday: "thursday";
            tuesday: "tuesday";
            wednesday: "wednesday";
        }>;
        slots: z.ZodArray<z.ZodObject<{
            start: z.ZodString;
            end: z.ZodString;
        }, z.core.$strip>>;
        isAvailable: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    timezone: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=user.validator.d.ts.map