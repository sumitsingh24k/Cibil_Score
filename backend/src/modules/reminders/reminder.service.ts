import type { ReminderStatus } from '@prisma/client'; import { prisma } from '../../config/prisma.js'; import { AppError } from '../../shared/errors.js';
export const listReminders = (userId: string) => prisma.reminder.findMany({ where: { userId }, orderBy: { reminderDate: 'asc' } });
type ReminderInput = { lenderName: string; dueDate: Date; reminderDate: Date; amount?: number; status?: ReminderStatus };
export const createReminder = (userId: string, input: ReminderInput) => prisma.reminder.create({ data: { ...input, userId } });
export async function updateReminder(userId: string, id: string, input: Partial<ReminderInput>) { const exists = await prisma.reminder.findFirst({ where: { id, userId } }); if (!exists) throw new AppError(404, 'REMINDER_NOT_FOUND', 'The selected reminder was not found.'); return prisma.reminder.update({ where: { id }, data: input }); }
