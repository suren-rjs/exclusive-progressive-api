import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import progressRoutes from './routes/progress.routes.js';
import notificationRoutes from './routes/notification.routes.js';
import adminRoutes from './routes/admin.routes.js';
import authRoutes from './routes/auth.routes.js';
import userRoutes from './routes/user.routes.js';
import topicRoutes from './routes/topic.routes.js';
import { getDBStatus } from './config/db.js';
import { getRedisStatus } from './config/redis.js';

const app = express();

app.use(cors({
  origin: ['https://exclusive-progressive-api.vercel.app', 'http://localhost:3000', process.env.CLIENT_URL || ''],
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/topics', topicRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);


// Health check
app.get('/health', (req, res) => {
  res.json({
    status: {
      db: getDBStatus(),
      redis: getRedisStatus(),
      server: 'up'
    }
  });
});

export default app;
