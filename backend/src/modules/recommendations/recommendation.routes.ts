import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { getRecommendations } from './recommendation.controller.js';
export const recommendationRouter = Router();
recommendationRouter.use(requireAuth);
recommendationRouter.get('/', getRecommendations);
