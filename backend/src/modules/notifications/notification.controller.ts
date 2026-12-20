import type { NextFunction, Request, Response } from 'express';
import { env } from '../../config/env.js';
import { AppError } from '../../shared/errors.js';
import { processDueEmails } from './notification.service.js';

export async function postProcessNotifications(request: Request, response: Response, next: NextFunction) { try { if (!env.CRON_SECRET || request.header('x-cron-secret') !== env.CRON_SECRET) throw new AppError(401, 'CRON_UNAUTHORIZED', 'Scheduler authentication failed.'); response.json({ data: await processDueEmails() }); } catch (error) { next(error); } }
