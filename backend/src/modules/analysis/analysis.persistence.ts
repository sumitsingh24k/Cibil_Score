import { prisma } from '../../config/prisma.js';
import { AppError } from '../../shared/errors.js';
import { buildRecommendations } from '../recommendations/recommendation.service.js';
import { getOwnedReport } from '../reports/report.service.js';
import { analyzeCreditReport } from './analysis.service.js';

export async function analyzeAndPersist(userId: string, reportId: string) {
  const report = await getOwnedReport(userId, reportId);
  const result = analyzeCreditReport(report.accounts, report.enquiries);
  await prisma.$transaction(async (tx) => {
    await tx.analysisFinding.deleteMany({ where: { reportId } });
    if (result.findings.length) await tx.analysisFinding.createMany({ data: result.findings.map((finding) => ({ reportId, ...finding })) });
    for (const recommendation of buildRecommendations(reportId, result.findings)) await tx.recommendation.upsert({ where: { deduplicationKey: recommendation.deduplicationKey }, create: { reportId, ...recommendation }, update: { title: recommendation.title, explanation: recommendation.explanation, priority: recommendation.priority, actionType: recommendation.actionType, status: 'ACTIVE' } });
  });
  return { reportId, ...result };
}
export async function getInsights(userId: string, reportId: string) { await getOwnedReport(userId, reportId); return prisma.analysisFinding.findMany({ where: { reportId }, orderBy: { createdAt: 'asc' } }); }
export async function reviewAccount(userId: string, reportId: string, accountId: string, recognitionStatus: 'RECOGNIZED' | 'UNRECOGNIZED', notes?: string) { const account = await prisma.creditAccount.findFirst({ where: { id: accountId, reportId, report: { userId } } }); if (!account) throw new AppError(404, 'ACCOUNT_NOT_FOUND', 'The selected account was not found in your report.'); return prisma.accountReview.upsert({ where: { userId_accountId: { userId, accountId } }, create: { userId, accountId, recognitionStatus, notes }, update: { recognitionStatus, notes, reviewedAt: new Date() } }); }
