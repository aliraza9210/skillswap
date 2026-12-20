import { z } from 'zod';

export const createAgreementSchema = z.object({
  proposalId: z.string().min(1, 'Proposal ID is required'),
  title: z.string().min(3).max(200),
  terms: z.string().max(5000).optional(),
  durationDays: z.number().int().min(1).max(365).optional(),
  meetingProvider: z.enum(['zoom', 'google_meet', 'manual']).default('manual'),
});

export const cancelAgreementSchema = z.object({
  reason: z.string().min(5).max(500),
});
