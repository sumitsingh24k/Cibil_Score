import type { Request, Response, NextFunction } from 'express';
import { sendSuccess } from '../../shared/api-response.js';
import { consentSchema, upsertUserSchema } from './user.schemas.js';
import { getUser, recordConsent, upsertUser } from './user.service.js';
const userId = (request: Request) => request.authUserId!;
export async function createOrUpdateUser(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await upsertUser(userId(request), upsertUserSchema.parse(request.body))); } catch (error) { next(error); } }
export async function getCurrentUser(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await getUser(userId(request))); } catch (error) { next(error); } }
export async function createConsent(request: Request, response: Response, next: NextFunction) { try { sendSuccess(response, await recordConsent(userId(request), consentSchema.parse(request.body)), 201); } catch (error) { next(error); } }
