export type AnalysisAccount = { id: string; accountType: 'CREDIT_CARD' | string; accountStatus: 'ACTIVE' | string; creditLimit: unknown; outstanding: unknown; overdue: unknown; payments: AnalysisPayment[]; reviews: AnalysisReview[] };
export type AnalysisPayment = { id: string; paymentStatus: 'ON_TIME' | 'DELAYED' | 'OVERDUE' | 'UNKNOWN'; daysPastDue: number | null };
export type AnalysisReview = { recognitionStatus: 'NOT_REVIEWED' | 'RECOGNIZED' | 'UNRECOGNIZED' };
export type AnalysisEnquiry = { id: string; enquiryDate: Date; reviews: AnalysisReview[] };
export type FindingCode = 'HIGH_UTILISATION' | 'OVERDUE_PAYMENT' | 'DELAYED_PAYMENT' | 'UNKNOWN_ACCOUNT' | 'RECENT_ENQUIRIES';
export type AnalysisFindingResult = { code: FindingCode; severity: 'LOW' | 'MEDIUM' | 'HIGH'; explanation: string; sourceAccountId?: string; sourcePaymentId?: string; sourceEnquiryId?: string };
export type AnalysisResult = { metrics: { utilization: number | null; totalLimit: number; totalOutstanding: number; activeAccounts: number; recentEnquiries: number; onTimePayments: number; delayedPayments: number; overduePayments: number; unknownPayments: number }; findings: AnalysisFindingResult[] };
