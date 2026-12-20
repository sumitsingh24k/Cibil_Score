import { Router } from 'express';
import { healthRouter } from './health/health.routes.js';
import { demoProfileRouter, reportRouter } from './reports/report.routes.js';
import { recommendationRouter } from './recommendations/recommendation.routes.js';
import { userRouter } from './users/user.routes.js';
import { actionRouter } from './actions/action.routes.js';
import { reminderRouter } from './reminders/reminder.routes.js';
import { dashboardRouter, progressRouter } from './dashboard/dashboard.routes.js';
import { repaymentRouter } from './repayment/repayment.routes.js';
import { authRouter } from './auth/auth.routes.js';

// Every feature exposes its own router; this file is the single API composition point.
export const apiRouter = Router();
apiRouter.use('/health', healthRouter);
apiRouter.use('/auth', authRouter);
apiRouter.use('/users', userRouter);
apiRouter.use('/demo-profiles', demoProfileRouter);
apiRouter.use('/reports', reportRouter);
apiRouter.use('/recommendations', recommendationRouter);
apiRouter.use('/actions', actionRouter);
apiRouter.use('/reminders', reminderRouter);
apiRouter.use('/dashboard', dashboardRouter);
apiRouter.use('/progress', progressRouter);
apiRouter.use('/repayment', repaymentRouter);
