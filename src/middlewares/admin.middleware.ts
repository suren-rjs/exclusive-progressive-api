import { Response, NextFunction } from 'express';
import { AuthRequest } from '../models/index.js';

const ADMIN_EMAILS = (process.env.ADMIN_EMAILS || '').split(',');

export const isAdmin = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const user = req.user;
  
  if (!user || !user.email) {
    return res.status(403).json({ error: 'Access denied. Admin privileges required.' });
  }

  if (ADMIN_EMAILS.includes(user.email)) {
    return next();
  }

  return res.status(403).json({ error: 'Access denied. Admin privileges required.' });
};
