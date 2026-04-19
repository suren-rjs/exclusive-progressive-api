import { Router, Response } from 'express';
import { authenticateToken } from '../middlewares/auth.middleware.js';
import { NotificationService } from '../services/notification.service.js';
import { AuthRequest } from '../models/index.js';

const router = Router();

router.get('/', authenticateToken as any, async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user?._id;
    if (!userId) return res.status(401).json({ error: 'Unauthorized' });

    const notifications = await NotificationService.getUserNotifications(userId);
    res.json(notifications);
  } catch (error) {
    console.error('Error fetching notifications:', error);
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

export default router;
