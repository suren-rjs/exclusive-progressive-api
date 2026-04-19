import http from 'http';
import app from './app.js';
import { config } from './config/env.js';
import { connectRedis } from './config/redis.js';
import { connectDB } from './config/db.js';
import { initSocket } from './config/socket.js';

const server = http.createServer(app);
initSocket(server);

const startServer = async () => {
  try {
    try {
      // Connect to Databases
      await connectDB();
    } catch (err) {
      console.error('MongoDB Connection Error:', err);
    }

    try {
      // Connect to Redis
      await connectRedis();
    } catch (err) {
      console.error('Redis Connection Error:', err);
    }

    // Seed Problems
    // await seedProblems(roadmapTopics);

    server.listen(config.PORT, () => {
      console.log(`Server running on port ${config.PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
};

startServer();
