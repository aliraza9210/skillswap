import { z } from 'zod';

export const createProposalSchema = z.object({
  receiverId: z.string().min(1, 'Receiver is required'),
  skillOfferedId: z.string().min(1, 'Skill offered is required'),
  skillRequestedId: z.string().min(1, 'Skill requested is required'),
  message: z.string().min(10, 'Message must be at least 10 characters').max(1000),
  sessions: z.number().int().min(1).max(50),
  sessionDuration: z.number().int().min(15).max(240), // minutes
  preferredDays: z.array(z.string()).optional(),
  preferredTime: z.string().optional(),
  timezone: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  meetingPreference: z.enum(['zoom', 'google_meet', 'manual']).default('manual'),
});
