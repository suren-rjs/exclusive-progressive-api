import { Response } from 'express';
import { AuthRequest, UserProgressModel, UserModel } from '../models/index.js';
import { AdminService } from '../services/admin.service.js';

export class AdminController {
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
