import type { ActionType, RecommendationPriority } from '@prisma/client';
import type { AnalysisFindingResult } from '../analysis/analysis.types.js';

export type RecommendationRuleOutput = { ruleCode: string; deduplicationKey: string; title: string; explanation: string; priority: RecommendationPriority; actionType: ActionType; sourceAccountId?: string };
const rules: Record<AnalysisFindingResult['code'], Omit<RecommendationRuleOutput, 'deduplicationKey' | 'sourceAccountId'>> = {
  HIGH_UTILISATION: { ruleCode: 'HIGH_UTILISATION', title: 'Create a repayment plan', explanation: 'Review an affordable repayment amount to lower your simulated outstanding balance and utilisation.', priority: 'MEDIUM', actionType: 'CREATE_REPAYMENT_PLAN' },
  OVERDUE_PAYMENT: { ruleCode: 'OVERDUE_PAYMENT', title: 'Review overdue payment', explanation: 'Check the reported overdue balance with the lender and decide on an affordable next step.', priority: 'HIGH', actionType: 'REVIEW_PAYMENT' },
  DELAYED_PAYMENT: { ruleCode: 'DELAYED_PAYMENT', title: 'Review lender payment records', explanation: 'Compare the reported delayed payment with your lender records before taking action.', priority: 'HIGH', actionType: 'REVIEW_PAYMENT' },
  UNKNOWN_ACCOUNT: { ruleCode: 'UNKNOWN_ACCOUNT', title: 'Start account verification', explanation: 'Verify the unfamiliar account with the relevant lender or credit bureau. An unfamiliar account is not proof of fraud.', priority: 'HIGH', actionType: 'VERIFY_ACCOUNT' },
  RECENT_ENQUIRIES: { ruleCode: 'RECENT_ENQUIRIES', title: 'Review recent credit applications', explanation: 'Review recent enquiries and avoid unnecessary new applications while you assess your credit health.', priority: 'REVIEW', actionType: 'REVIEW_ENQUIRIES' },
};
export function buildRecommendations(reportId: string, findings: AnalysisFindingResult[]): RecommendationRuleOutput[] { return findings.map((finding) => { const rule = rules[finding.code]; const scope = finding.sourceAccountId ?? finding.sourcePaymentId ?? finding.sourceEnquiryId ?? 'report'; return { ...rule, sourceAccountId: finding.sourceAccountId, deduplicationKey: `${reportId}:${rule.ruleCode}:${scope}` }; }); }
