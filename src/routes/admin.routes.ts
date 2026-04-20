import { Router } from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { isAdmin } from '../middlewares/admin.middleware.js';
import { AdminController } from '../controllers/admin.controller.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

// Login UI
router.get('/view/logs/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../../public/admin-login.html'));
});

// Hardcoded Admin Login API
router.post('/api/login', AdminController.adminLogin);

// Logs UI
router.get('/view/logs', (req, res) => {
  res.sendFile(path.join(__dirname, '../../public/logs.html'));
});

// Protect all following routes
router.use(authenticateToken as any);
router.use(isAdmin as any);

router.get('/api/logs', AdminController.getLogs);
router.get('/progress', AdminController.getAllUsersProgress);
router.get('/users', AdminController.getUsers);
router.get('/export', AdminController.exportUsers);

export default router;
