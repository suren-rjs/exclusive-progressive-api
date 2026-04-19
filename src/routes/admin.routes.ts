import { Router } from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { isAdmin } from '../middlewares/admin.middleware.js';
import { AdminController } from '../controllers/admin.controller.js';

const router = Router();

router.use(authenticateToken as any);
router.use(isAdmin as any);

router.get('/users', AdminController.getUsers);
router.get('/export', AdminController.exportUsers);

export default router;
