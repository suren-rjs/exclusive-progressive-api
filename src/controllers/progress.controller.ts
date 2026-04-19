import { Response } from 'express';
import { AuthRequest } from '../models/index.js';
import { ProgressService } from '../services/progress.service.js';
import { TopicService } from '../services/topic.service.js';

export class ProgressController {
  static async toggleProblem(req: AuthRequest, res: Response) {
    try {
      const { problemId, solved } = req.body;
      const userId = req.user?._id;
      // console.log('Progress retrieval attempted for user:', req.user?.email || 'Unknown');

      if (!userId) {
        return res.status(401).json({ error: 'User not identified' });
      }

      const result = await ProgressService.toggleProblem(userId, problemId, solved);

      // Invalidate topics cache if solved status was part of the cached object
      // (Currently it's static data, but good practice if we make it dynamic)
      // await TopicService.clearCache(); 

      res.json(result);
    } catch (err) {
      console.error('Toggle problem error:', err);
      res.status(500).json({ error: 'Failed to update problem status' });
    }
  }

  static async getProgress(req: AuthRequest, res: Response) {
    try {
      const userId = req.user?._id;

      if (!userId) {
        return res.status(401).json({ error: 'User not identified' });
      }

      const solvedProblems = await ProgressService.getProgress(userId);
      res.json({ solvedProblems });
    } catch (err) {
      console.error('Load progress error:', err);
      res.status(500).json({ error: 'Failed to load progress' });
    }
  }
}
