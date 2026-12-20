import { z } from 'zod';

export const createReviewSchema = z.object({
  agreementId: z.string().min(1),
  revieweeId: z.string().min(1),
  ratings: z.object({
    overall: z.number().int().min(1).max(5),
    communication: z.number().int().min(1).max(5).optional(),
    teachingQuality: z.number().int().min(1).max(5).optional(),
    reliability: z.number().int().min(1).max(5).optional(),
    knowledge: z.number().int().min(1).max(5).optional(),
  }),
  comment: z.string().max(2000).optional(),
});

export const createReportSchema = z.object({
  targetType: z.enum(['user', 'message', 'lecture', 'resource', 'agreement']),
  targetId: z.string().min(1),
  reason: z.enum([
    'fake_profile', 'scam', 'harassment', 'inappropriate_content',
    'spam', 'copyright', 'suspicious',
  ]),
  description: z.string().max(2000).optional(),
});
