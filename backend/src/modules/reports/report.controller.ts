import type { NextFunction, Request, Response } from 'express';
import { sendSuccess } from '../../shared/api-response.js';
import { selectDemoSchema } from './report.schemas.js';
import { getOwnedReport, listReports, listTemplates, selectDemoProfile } from './report.service.js';
export async function getDemoProfiles(_request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await listTemplates()); } catch (error) { next(error); } }
export async function getReports(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await listReports(request.authUserId!)); } catch (error) { next(error); } }
export async function getReport(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await getOwnedReport(request.authUserId!, request.params.id as string)); } catch (error) { next(error); } }
export async function selectDemo(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await selectDemoProfile(request.authUserId!, selectDemoSchema.parse(request.body).profileId), 201); } catch (error) { next(error); } }
