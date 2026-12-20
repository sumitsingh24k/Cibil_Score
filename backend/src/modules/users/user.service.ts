import type { z } from 'zod';
import { prisma } from '../../config/prisma.js';
import { AppError } from '../../shared/errors.js';
import type { consentSchema, upsertUserSchema } from './user.schemas.js';
export async function upsertUser(userId: string, input: z.infer<typeof upsertUserSchema>) { return prisma.userProfile.upsert({ where: { id: userId }, create: { id: userId, ...input }, update: input }); }
export async function getUser(userId: string) { const user = await prisma.userProfile.findUnique({ where: { id: userId } }); if (!user) throw new AppError(404, 'USER_NOT_FOUND', 'Complete onboarding before accessing this resource.'); return user; }
export async function recordConsent(userId: string, input: z.infer<typeof consentSchema>) { await getUser(userId); return prisma.consent.upsert({ where: { userId_policyVersion: { userId, policyVersion: input.policyVersion } }, create: { userId, policyVersion: input.policyVersion }, update: { acceptedAt: new Date() } }); }
