import { redisClient } from '../config/redis.js';
import { roadmapTopics } from '../data/roadmap.js';
import { LoggerService } from './logger.service.js';

export class TopicService {
  private static CACHE_KEY = 'roadmap_topics';
  private static CACHE_TTL = 86400; // 24 hours

  static async getTopics() {
    try {
      // 1. Try to get from Redis
      const cached = await redisClient.get(this.CACHE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }

      // 2. Fallback to source
      const topics = roadmapTopics;

      // 3. Cache for future requests
      await redisClient.setEx(this.CACHE_KEY, this.CACHE_TTL, JSON.stringify(topics));

      return topics;
    } catch (error) {
      await LoggerService.error('Error fetching topics', { error: error instanceof Error ? error.message : error });
      return roadmapTopics; // Fallback to raw data even on cache failure
    }
  }

  static async clearCache() {
    try {
      await redisClient.del(this.CACHE_KEY);
      await LoggerService.info('Topics cache cleared');
    } catch (error) {
      await LoggerService.error('Error clearing topics cache', { error: error instanceof Error ? error.message : error });
    }
  }
}
