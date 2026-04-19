import { redisClient } from '../config/redis.js';
import { roadmapTopics } from '../data/roadmap.js';

export class TopicService {
  private static CACHE_KEY = 'roadmap_topics';
  private static CACHE_TTL = 86400; // 24 hours

  static async getTopics() {
    // 1. Try to get from Redis
    const cached = await redisClient.get(this.CACHE_KEY);
    if (cached) {
      return JSON.parse(cached);
    }

    // 2. Fallback to source (In a more advanced setup, this could be a DB query)
    const topics = roadmapTopics;

    // 3. Cache for future requests
    await redisClient.setEx(this.CACHE_KEY, this.CACHE_TTL, JSON.stringify(topics));

    return topics;
  }

  static async clearCache() {
    await redisClient.del(this.CACHE_KEY);
  }
}
