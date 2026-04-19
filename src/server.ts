import http from 'http';
import app from './app.js';
import { config } from './config/env.js';
import { connectRedis } from './config/redis.js';
import { connectDB } from './config/db.js';
import { initSocket } from './config/socket.js';

const server = http.createServer(app);
initSocket(server);

interface HealthCheck {
  db: string;
  redis: string;
  server: string;
}

let healthCheck: HealthCheck = {
  db: 'unknown',
  redis: 'unknown',
  server: 'starting'
};

export const getHealthCheck = () => healthCheck;


const startServer = async () => {
  try {
    try {
      // Connect to Databases
      await connectDB();
      healthCheck.db = 'connected';
    } catch (err) {
      console.error('MongoDB Connection Error:', err);
      healthCheck.db = 'failed';
    }

    try {
      // Connect to Redis
      await connectRedis();
      healthCheck.redis = 'connected';
    } catch (err) {
      console.error('Redis Connection Error:', err);
      healthCheck.redis = 'failed';
    }

    // Seed Problems
    // await seedProblems(roadmapTopics);

    server.listen(config.PORT, () => {
      healthCheck.server = 'running';
      console.log(`Server running on port ${config.PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    healthCheck.server = 'failed';
    process.exit(1);
  }
};

startServer();
