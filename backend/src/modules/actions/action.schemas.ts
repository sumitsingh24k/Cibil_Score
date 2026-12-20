import { z } from 'zod';
export const createActionSchema = z.object({ recommendationId: z.string().uuid(), notes: z.string().trim().max(1000).optional() });
export const updateActionSchema = z.object({ status: z.enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETED_BY_USER', 'VERIFIED', 'BLOCKED', 'NEEDS_REVIEW']), notes: z.string().trim().max(1000).optional() });
