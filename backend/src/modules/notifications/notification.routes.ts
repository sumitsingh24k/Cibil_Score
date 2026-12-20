import { Router } from 'express';
import { postProcessNotifications } from './notification.controller.js';
export const notificationRouter = Router();
notificationRouter.post('/process', postProcessNotifications);
