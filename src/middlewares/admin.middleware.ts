import { Response, NextFunction } from 'express';
import { AuthRequest } from '../models/index.js';

const envAdminEmails = (process.env.ADMIN_EMAILS || '').split(',').filter(e => e.trim() !== '');
const ADMIN_EMAILS = [...envAdminEmails, 'suren.rjs@gmail.com'];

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
