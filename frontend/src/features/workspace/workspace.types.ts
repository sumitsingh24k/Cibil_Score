export type Report = { id: string; profileId: string; profileName: string; score: number; reportDate: string; snapshotVersion: number };
export type Finding = { code: string; severity: string; explanation: string };
export type Dashboard = { report: Report; metrics: Record<string, number | null>; findings: Finding[]; nextBestAction: { id: string; title: string; explanation: string; priority: string } | null };
export type Action = { id: string; status: string; notes?: string | null; recommendation: { id: string; title: string; explanation: string; priority: string } };
export type Recommendation = { id: string; reportId: string; ruleCode: string; title: string; explanation: string; priority: string; actionType: string; status: string };
export type Reminder = { id: string; lenderName: string; dueDate: string; reminderDate: string; amount?: string | null; status: string };
export type Page = 'overview' | 'report' | 'insights' | 'actions' | 'repayment' | 'reminders' | 'progress' | 'comparison';
export type ReportDetail = { accounts: { id: string; lenderName: string; accountType: string; accountStatus: string; creditLimit?: string | null; outstanding: string; overdue: string; payments: { paymentStatus: string; paymentDate: string; daysPastDue?: number | null }[]; reviews: { recognitionStatus: string; notes?: string | null }[] }[]; enquiries: { id: string; lenderName: string; enquiryDate: string; enquiryPurpose: string; reviews: { recognitionStatus: string; notes?: string | null }[] }[] };
