import { Request, Response } from 'express';
import { TopicService } from '../services/topic.service.js';

export class TopicController {
  static async getTopics(req: Request, res: Response) {
    try {
      const topics = await TopicService.getTopics();
      res.json(topics);
    } catch (err) {
      console.error('Error fetching topics:', err);
      res.status(500).json({ error: 'Failed to fetch roadmap topics' });
    }
  }
}
