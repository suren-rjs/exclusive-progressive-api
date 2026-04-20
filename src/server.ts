import http from 'http';
import fs from 'fs';
import admin from 'firebase-admin';
import app from './app.js';
import { config } from './config/env.js';
import { connectRedis } from './config/redis.js';
import { connectDB } from './config/db.js';
import { initSocket } from './config/socket.js';

// Initialize Firebase Admin for local development
if (admin.apps.length === 0) {
  let credential;

  if (config.FB_SERVICE_ACCOUNT_PATH) {
    try {
      const serviceAccount = JSON.parse(fs.readFileSync(config.FB_SERVICE_ACCOUNT_PATH, 'utf8'));
      credential = admin.credential.cert(serviceAccount);
    } catch (err) {
      console.warn('Failed to load service-account.json from path:', err instanceof Error ? err.message : err);
    }
  }

  const options: admin.AppOptions = {
    databaseURL: config.FB_DATABASE_URL
  };

  if (credential) {
    options.credential = credential;
  }

  admin.initializeApp(options);
}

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
