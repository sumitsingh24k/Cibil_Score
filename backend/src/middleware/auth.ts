import type { NextFunction, Request, Response } from 'express';
import { supabaseAdmin } from '../config/supabase-admin.js';
import { AppError } from '../shared/errors.js';
declare global { namespace Express { interface Request { authUserId?: string; } } }
// Supabase validates the access token server-side, supporting modern rotating signing keys.
export async function requireAuth(request: Request, _response: Response, next: NextFunction) { try { const token = request.header('authorization')?.replace(/^Bearer\s+/i, ''); if (!token) throw new AppError(401, 'AUTH_REQUIRED', 'Please sign in to continue.'); const { data, error } = await supabaseAdmin.auth.getUser(token); if (error || !data.user) throw new AppError(401, 'INVALID_TOKEN', 'Your session has expired. Please sign in again.'); request.authUserId = data.user.id; next(); } catch (error) { next(error instanceof AppError ? error : new AppError(401, 'INVALID_TOKEN', 'Your session could not be verified. Please sign in again.')); } }
