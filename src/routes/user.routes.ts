import { Router } from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { UserController } from '../controllers/user.controller.js';

const router = Router();

router.use(authenticateToken as any);

router.get('/profile', UserController.getProfile);
router.patch('/profile', UserController.updateProfile);
router.delete('/account', UserController.deleteAccount);

export default router;
