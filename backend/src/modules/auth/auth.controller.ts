import type { NextFunction, Request, Response } from 'express';
import { sendSuccess } from '../../shared/api-response.js';
import { signupSchema } from './auth.schemas.js';
import { createConfirmedSupabaseUser } from './auth.service.js';
export async function signup(request: Request, response: Response, next: NextFunction) { try { const input = signupSchema.parse(request.body); sendSuccess(response, await createConfirmedSupabaseUser(input.email, input.password), 201); } catch (error) { next(error); } }
