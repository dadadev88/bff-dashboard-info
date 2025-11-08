import { Router } from 'express';
import dashboardRouter from './router/dashboard.router';

const router = Router();

router.use('/dashboard', dashboardRouter);

export default router;
