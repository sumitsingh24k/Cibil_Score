import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { getCoach, postCoach, postCoachChat } from './coach.controller.js';

export const coachRouter = Router();
coachRouter.use(requireAuth);
coachRouter.get('/:reportId', getCoach);
coachRouter.post('/:reportId/generate', postCoach);
coachRouter.post('/:reportId/chat', postCoachChat);
