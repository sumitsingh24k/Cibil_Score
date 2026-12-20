import { z } from 'zod';
export const accountReviewSchema = z.object({ recognitionStatus: z.enum(['RECOGNIZED', 'UNRECOGNIZED']), notes: z.string().trim().max(1000).optional() });
