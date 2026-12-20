import type { AnalysisAccount, AnalysisEnquiry, AnalysisFindingResult, AnalysisResult } from './analysis.types.js';

export const ANALYSIS_CONFIG = { utilizationThreshold: 40, recentEnquiryLookbackDays: 90, recentEnquiryThreshold: 3 } as const;
const amount = (value: unknown) => Number(value ?? 0);

export function analyzeCreditReport(accounts: AnalysisAccount[], enquiries: AnalysisEnquiry[], referenceDate = new Date()): AnalysisResult {
  const cards = accounts.filter((account) => account.accountType === 'CREDIT_CARD' && account.accountStatus === 'ACTIVE');
  const totalLimit = cards.reduce((sum, account) => sum + amount(account.creditLimit), 0);
  const totalOutstanding = cards.reduce((sum, account) => sum + amount(account.outstanding), 0);
  const utilization = totalLimit > 0 ? Number(((totalOutstanding / totalLimit) * 100).toFixed(2)) : null;
  const allPayments = accounts.flatMap((account) => account.payments.map((payment) => ({ account, payment })));
  const recentCutoff = new Date(referenceDate);
  recentCutoff.setDate(recentCutoff.getDate() - ANALYSIS_CONFIG.recentEnquiryLookbackDays);
  const recentEnquiries = enquiries.filter((enquiry) => enquiry.enquiryDate >= recentCutoff);
  const findings: AnalysisFindingResult[] = [];

  if (utilization !== null && utilization >= ANALYSIS_CONFIG.utilizationThreshold) findings.push({ code: 'HIGH_UTILISATION', severity: 'MEDIUM', explanation: `Your reported credit-card utilisation is ${utilization}%. The ${ANALYSIS_CONFIG.utilizationThreshold}% threshold is an application guideline, not a bureau rule.` });
  for (const account of accounts.filter((item) => amount(item.overdue) > 0)) findings.push({ code: 'OVERDUE_PAYMENT', severity: 'HIGH', explanation: `This account has a reported overdue balance of ₹${amount(account.overdue).toLocaleString('en-IN')}. Review the lender record and consider an affordable repayment plan.`, sourceAccountId: account.id });
  for (const { account, payment } of allPayments.filter(({ payment }) => payment.paymentStatus === 'DELAYED')) findings.push({ code: 'DELAYED_PAYMENT', severity: 'HIGH', explanation: `A delayed payment${payment.daysPastDue ? ` (${payment.daysPastDue} days past due)` : ''} is reported for this account. Review the lender payment record.`, sourceAccountId: account.id, sourcePaymentId: payment.id });
  for (const account of accounts.filter((item) => item.reviews.some((review) => review.recognitionStatus === 'UNRECOGNIZED'))) findings.push({ code: 'UNKNOWN_ACCOUNT', severity: 'HIGH', explanation: 'You marked this account as unfamiliar. This is a request for verification, not evidence of fraud.', sourceAccountId: account.id });
  if (recentEnquiries.length >= ANALYSIS_CONFIG.recentEnquiryThreshold) findings.push({ code: 'RECENT_ENQUIRIES', severity: 'LOW', explanation: `${recentEnquiries.length} enquiries were reported in the last ${ANALYSIS_CONFIG.recentEnquiryLookbackDays} days. Review whether you recognise the applications.`, sourceEnquiryId: recentEnquiries[0]?.id });
  return { metrics: { utilization, totalLimit, totalOutstanding, activeAccounts: accounts.filter((account) => account.accountStatus === 'ACTIVE').length, recentEnquiries: recentEnquiries.length, onTimePayments: allPayments.filter(({ payment }) => payment.paymentStatus === 'ON_TIME').length, delayedPayments: allPayments.filter(({ payment }) => payment.paymentStatus === 'DELAYED').length, overduePayments: allPayments.filter(({ payment }) => payment.paymentStatus === 'OVERDUE').length, unknownPayments: allPayments.filter(({ payment }) => payment.paymentStatus === 'UNKNOWN').length }, findings };
}
