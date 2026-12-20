import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { analyzeReport, getReportInsights, updateAccountReview } from './analysis.controller.js';
export const analysisRouter = Router();
analysisRouter.use(requireAuth);
analysisRouter.post('/:id/analyze', analyzeReport);
analysisRouter.get('/:id/insights', getReportInsights);
analysisRouter.put('/:id/accounts/:accountId/review', updateAccountReview);
