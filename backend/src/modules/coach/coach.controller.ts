import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';
import { sendSuccess } from '../../shared/api-response.js';
import { chatWithCoach, generateCoachGuidance, getCoachGuidance } from './coach.service.js';

const chatSchema = z.object({ message: z.string().trim().min(2).max(2000), history: z.array(z.object({ role: z.enum(['user', 'assistant']), content: z.string().min(1).max(2000) })).max(8).default([]) });
export async function postCoach(r: Request, s: Response, n: NextFunction) { try { sendSuccess(s, await generateCoachGuidance(r.authUserId!, r.params.reportId as string)); } catch (error) { n(error); } }
export async function getCoach(r: Request, s: Response, n: NextFunction) { try { sendSuccess(s, await getCoachGuidance(r.authUserId!, r.params.reportId as string)); } catch (error) { n(error); } }
export async function postCoachChat(r: Request, s: Response, n: NextFunction) { try { const input = chatSchema.parse(r.body); sendSuccess(s, await chatWithCoach(r.authUserId!, r.params.reportId as string, input.message, input.history)); } catch (error) { n(error); } }
