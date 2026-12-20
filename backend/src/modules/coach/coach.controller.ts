import type { NextFunction, Request, Response } from 'express'; import { sendSuccess } from '../../shared/api-response.js'; import { generateCoachGuidance, getCoachGuidance } from './coach.service.js';
export async function postCoach(r: Request, s: Response, n: NextFunction) { try { sendSuccess(s, await generateCoachGuidance(r.authUserId!, r.params.reportId as string)); } catch (e) { n(e); } }
export async function getCoach(r: Request, s: Response, n: NextFunction) { try { sendSuccess(s, await getCoachGuidance(r.authUserId!, r.params.reportId as string)); } catch (e) { n(e); } }
