import { describe, expect, it } from 'vitest';
import { simulateRepayment } from '../src/modules/repayment/repayment.service.js';
describe('repayment simulator', () => {
  it('calculates a simulated balance and utilisation precisely', () => { expect(simulateRepayment({ currentOutstanding: 72000, creditLimit: 150000, plannedRepayment: 12000 })).toMatchObject({ newBalance: 60000, currentUtilization: 48, newUtilization: 40 }); });
  it('safely returns null utilisation for a zero limit', () => { expect(simulateRepayment({ currentOutstanding: 100, creditLimit: 0, plannedRepayment: 50 })).toMatchObject({ newBalance: 50, newUtilization: null }); });
});
