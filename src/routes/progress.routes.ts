import { Router } from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { ProgressController } from '../controllers/progress.controller.js';

const router = Router();

router.use(authenticateToken as any);

router.get('/', ProgressController.getProgress);
router.post('/toggle', ProgressController.toggleProblem);

export default router;
