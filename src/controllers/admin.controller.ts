import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { AuthRequest, UserProgressModel, UserModel } from '../models/index.js';
import { AdminService } from '../services/admin.service.js';
import { config } from '../config/env.js';
import { redisClient } from '../config/redis.js';

export class AdminController {
  static async adminLogin(req: Request, res: Response) {
    const { email, password } = req.body;

    // Hardcoded credentials as requested
    if (email === 'suren.rjs@gmail.com' && password === 'admin@logs') {
      const adminUser = {
        _id: 'admin_suren',
        id: 'admin_suren',
        email: 'suren.rjs@gmail.com',
        username: 'admin_suren',
        full_name: 'Suren Admin'
      };

      // Generate JWT for 12 hours
      const sessionToken = jwt.sign(
        { id: adminUser._id, email: adminUser.email, username: adminUser.username },
        config.JWT_SECRET,
        { expiresIn: '12h' }
      );

      // Set cookie
      res.cookie(config.COOKIE_NAME, sessionToken, config.COOKIE_OPTIONS);

      // Cache in Redis
      await redisClient.setEx(`auth:${sessionToken}`, 12 * 3600, JSON.stringify(adminUser));

      return res.json({ success: true, user: adminUser });
    }

    return res.status(401).json({ error: 'Invalid admin credentials' });
  }

  static async getAllUsersProgress(req: Request, res: Response) {
    try {
      const progress = await AdminService.getAllUsersProgress();
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch progress' });
    }
  }

  static async getLogs(req: Request, res: Response) {
    try {
      const { limit, level, endpoint, type, lastId } = req.query;
      const logsData = await AdminService.getLogs({
        limit: limit ? parseInt(limit as string) : 50,
        level: level as string,
        endpoint: endpoint as string,
        type: type as string,
        lastId: lastId as string
      });
      res.json(logsData);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch logs' });
    }
  }

  static async getUsers(req: AuthRequest, res: Response) {
    try {
      // Aggregate progress by user
      const users = await UserModel.find().lean();
      const progress = await UserProgressModel.find().lean();

      const data = users.map(u => ({
        ...u,
        user_id: u._id,
        solved_count: progress.filter(p => p.user_id === u._id && p.solved).length
      }));

      res.json(data);
    } catch (err) {
      console.error('Admin get users error:', err);
      res.status(500).json({ error: 'Failed to fetch user data' });
    }
  }

  static async exportUsers(req: AuthRequest, res: Response) {
    try {
        const users = await UserModel.find().lean();
        const progress = await UserProgressModel.find().lean();
  
        const data = users.map(u => ({
          user_id: u._id,
          email: u.email,
          updated_at: u.updated_at,
          solved_count: progress.filter(p => p.user_id === u._id && p.solved).length
        }));
      
      // Simple CSV export
      const csv = [
        ['User ID', 'Email', 'Last Updated', 'Problems Solved'],
        ...data.map((u: any) => [u.user_id, u.email, u.updated_at, u.solved_count])
      ].map(e => e.join(',')).join('\n');

      res.header('Content-Type', 'text/csv');
      res.attachment('users_progress.csv');
      res.send(csv);
    } catch (err) {
      console.error('Admin export error:', err);
      res.status(500).json({ error: 'Failed to export data' });
    }
  }
}
