import { describe, expect, it } from 'vitest';
import { manualReportSchema } from '../src/modules/reports/manual-report.schemas.js';
const base = { reportDate: '2026-12-20', score: 700, accounts: [{ lenderName: 'Example Bank', accountType: 'CREDIT_CARD', accountStatus: 'ACTIVE', accountAgeMonths: 12, creditLimit: 100000, outstanding: 30000, overdue: 0, accountReference: 'MANUAL-001', payments: [] }], enquiries: [] };
describe('manual report validation', () => {
  it('accepts multiple cards and a closed loan', () => { const result = manualReportSchema.parse({ ...base, accounts: [...base.accounts, { lenderName: 'Loan Co', accountType: 'PERSONAL_LOAN', accountStatus: 'CLOSED', accountAgeMonths: 48, outstanding: 0, overdue: 0, accountReference: 'MANUAL-002', payments: [] }] }); expect(result.accounts).toHaveLength(2); });
  it('rejects an active card with no limit', () => { const invalid = { ...base, accounts: [{ ...base.accounts[0], creditLimit: undefined }] }; expect(() => manualReportSchema.parse(invalid)).toThrow('Active credit cards need a credit limit'); });
  it('rejects invalid negative amounts', () => { const invalid = { ...base, accounts: [{ ...base.accounts[0], outstanding: -1 }] }; expect(() => manualReportSchema.parse(invalid)).toThrow(); });
});
