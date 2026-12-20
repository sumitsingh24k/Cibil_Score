import type { NextFunction, Request, Response } from 'express';
import { sendSuccess } from '../../shared/api-response.js';
import { manualReportSchema } from './manual-report.schemas.js';
import { createManualReport } from './manual-report.service.js';
export async function postManualReport(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await createManualReport(request.authUserId!, manualReportSchema.parse(request.body)), 201); } catch (error) { next(error); } }
