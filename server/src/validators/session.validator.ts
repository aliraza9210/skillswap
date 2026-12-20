import { z } from 'zod';

export const createSessionSchema = z.object({
  agreementId: z.string().min(1),
  title: z.string().min(3).max(200),
  description: z.string().max(1000).optional(),
  sessionNumber: z.number().int().min(1).optional(),
  date: z.string().min(1, 'Date is required'),
  startTime: z.string().regex(/^([0-1]?\d|2[0-3]):([0-5]\d)$/, 'Invalid time format HH:MM'),
  duration: z.number().int().min(15).max(480), // minutes
  timezone: z.string().optional(),
  meetingProvider: z.enum(['zoom', 'google_meet', 'manual']).optional(),
  meetingUrl: z.string().url().optional().or(z.literal('')),
});

export const updateSessionSchema = z.object({
  title: z.string().min(3).max(200).optional(),
  description: z.string().max(1000).optional(),
  date: z.string().optional(),
  startTime: z.string().optional(),
  duration: z.number().int().min(15).max(480).optional(),
  meetingUrl: z.string().url().optional().or(z.literal('')),
  notes: z.string().max(2000).optional(),
});

export const cancelSessionSchema = z.object({
  reason: z.string().min(5).max(500).optional(),
});
