import { createClient } from 'redis';
import { config } from './env.js';

export const redisClient = createClient({
  url: config.REDIS_CONNECTION_URL
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

export const connectRedis = async () => {
  if (!redisClient.isOpen) {
    try {
      await redisClient.connect();
      console.log('Connected to Redis');
    } catch (err) {
      console.error('Failed to connect to Redis', err);
      process.exit(1);
    }
  }
};

export const getRedisStatus = () => {
  return redisClient.isOpen ? 'connected' : 'disconnected';
};
