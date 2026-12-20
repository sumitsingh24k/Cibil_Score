import { z } from 'zod';
export const selectDemoSchema = z.object({ profileId: z.string().trim().min(1).max(100) });
