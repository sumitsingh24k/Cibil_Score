import { z } from 'zod';
export const upsertUserSchema = z.object({ name: z.string().trim().min(2).max(100), email: z.string().email().optional(), financialGoal: z.enum(['IMPROVE_CREDIT_HEALTH', 'HOME_LOAN', 'MANAGE_CARD_USAGE', 'UNDERSTAND_REPORT']).optional(), goalTimeline: z.string().trim().min(1).max(100).optional() });
export const consentSchema = z.object({ policyVersion: z.string().trim().min(1).max(50) });
