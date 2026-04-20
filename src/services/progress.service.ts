import { UserProgressModel, ProblemModel } from '../models/index.js';
import { redisClient } from '../config/redis.js';
import { NotificationService } from './notification.service.js';
import { LoggerService } from './logger.service.js';

export class ProgressService {
  private static CACHE_TTL = 3600; // 1 hour

  /**
   * Mark a problem as solved in the database
   */
  static async toggleProblem(userId: string, problemId: number, solved: boolean) {
    try {
      // 1. Update in relational table
      await UserProgressModel.findOneAndUpdate(
        { user_id: userId, problem_id: problemId },
        { solved, solved_at: new Date() },
        { upsert: true, new: true }
      );

      // 2. Fetch the problem info for notification and logging
      if (solved) {
        const problem = await ProblemModel.findById(problemId);
        if (problem) {
          await NotificationService.pushNotification(
            userId, 
            `🚀 Fantastic! You just mastered: ${problem.title}. Keep pushing forward!`
          );
          await LoggerService.info('Problem solved', { userId, problemId, title: problem.title });
        } else {
          await LoggerService.info('Problem marked as solved (no metadata)', { userId, problemId });
        }
      } else {
        await LoggerService.info('Problem marked as unsolved', { userId, problemId });
      }

      // 3. Clear Redis cache to force re-fetch
      await redisClient.del(`progress:${userId}`);
      
      return { success: true };
    } catch (error) {
      await LoggerService.error('Error in toggleProblem', { userId, problemId, solved, error: error instanceof Error ? error.message : error });
      throw error;
    }
  }

  /**
   * Get all solved problems for a user
   */
  static async getProgress(userId: string) {
    try {
      // 1. Check Redis Cache
      const cachedProgress = await redisClient.get(`progress:${userId}`);
      if (cachedProgress) {
        return JSON.parse(cachedProgress);
      }

      // 2. Fallback to MongoDB query
      const data = await UserProgressModel.find({ user_id: userId });

      // 3. Update Redis cache
      if (data) {
        await redisClient.setEx(`progress:${userId}`, this.CACHE_TTL, JSON.stringify(data));
      }

      return data || [];
    } catch (error) {
      await LoggerService.error('Error fetching progress', { userId, error: error instanceof Error ? error.message : error });
      return [];
    }
  }
}
