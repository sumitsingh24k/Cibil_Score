import type { NextFunction, Request, Response } from 'express';
import { prisma } from '../../config/prisma.js';
import { sendSuccess } from '../../shared/api-response.js';
export async function getRecommendations(request: Request, response: Response, next: NextFunction) { try { const recommendations = await prisma.recommendation.findMany({ where: { report: { userId: request.authUserId! } }, orderBy: [{ priority: 'asc' }, { createdAt: 'desc' }] }); sendSuccess(response, recommendations); } catch (error) { next(error); } }
