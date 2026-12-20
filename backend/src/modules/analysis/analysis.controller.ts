import type { NextFunction, Request, Response } from 'express';
import { sendSuccess } from '../../shared/api-response.js';
import { analyzeAndPersist, getInsights, reviewAccount } from './analysis.persistence.js';
import { accountReviewSchema } from './analysis.schemas.js';
export async function analyzeReport(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await analyzeAndPersist(request.authUserId!, request.params.id as string)); } catch (error) { next(error); } }
export async function getReportInsights(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await getInsights(request.authUserId!, request.params.id as string)); } catch (error) { next(error); } }
export async function updateAccountReview(request: Request, response: Response, next: NextFunction) { try { const input = accountReviewSchema.parse(request.body); sendSuccess(response, await reviewAccount(request.authUserId!, request.params.id as string, request.params.accountId as string, input.recognitionStatus, input.notes)); } catch (error) { next(error); } }
