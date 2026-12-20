import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { createConsent, createOrUpdateUser, getCurrentUser } from './user.controller.js';
export const userRouter = Router();
userRouter.use(requireAuth);
userRouter.post('/', createOrUpdateUser);
userRouter.get('/me', getCurrentUser);
userRouter.patch('/me', createOrUpdateUser);
userRouter.post('/consent', createConsent);
