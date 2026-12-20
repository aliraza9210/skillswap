import { z } from 'zod';

export const updateProfileSchema = z.object({
  fullName: z.string().min(2).max(100).optional(),
  bio: z.string().max(500).optional(),
  location: z.string().max(100).optional(),
  timezone: z.string().optional(),
  languages: z.array(z.string()).optional(),
  experience: z.enum(['beginner', 'intermediate', 'advanced', 'expert']).optional(),
  education: z.string().max(200).optional(),
  profession: z.string().max(100).optional(),
  linkedin: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
  github: z.string().url('Invalid GitHub URL').optional().or(z.literal('')),
  website: z.string().url('Invalid URL').optional().or(z.literal('')),
  portfolio: z.array(z.string().url()).optional(),
});

export const updateSkillsSchema = z.object({
  skillsTeach: z.array(z.string()).min(0).max(20),
  skillsLearn: z.array(z.string()).min(0).max(20),
});

export const updateAvailabilitySchema = z.object({
  schedule: z.array(
    z.object({
      day: z.enum(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']),
      slots: z.array(
        z.object({
          start: z.string().regex(/^([0-1]?\d|2[0-3]):([0-5]\d)$/, 'Invalid time format HH:MM'),
          end: z.string().regex(/^([0-1]?\d|2[0-3]):([0-5]\d)$/, 'Invalid time format HH:MM'),
        })
      ),
      isAvailable: z.boolean().default(true),
    })
  ),
  timezone: z.string(),
});
