import { z } from 'zod';
const reminderFields = { lenderName: z.string().trim().min(1).max(100), dueDate: z.coerce.date(), reminderDate: z.coerce.date(), amount: z.coerce.number().nonnegative().optional(), status: z.enum(['ACTIVE', 'COMPLETED', 'CANCELLED']).optional() };
export const reminderSchema = z.object(reminderFields).refine((x) => x.reminderDate <= x.dueDate, { message: 'Reminder date must be on or before due date.', path: ['reminderDate'] });
export const reminderPatchSchema = z.object(reminderFields).partial();
