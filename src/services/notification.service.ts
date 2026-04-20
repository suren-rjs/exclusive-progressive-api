import admin from 'firebase-admin';
import { getIO } from '../config/socket.js';
import { LoggerService } from './logger.service.js';
import { config } from '../config/env.js';

export class NotificationService {
  static async pushNotification(userId: string, message: string) {
    const notification = {
      userId,
      message,
      timestamp: new Date().toISOString()
    };
    
    // 1. Push to Firebase Realtime Database (Primary for production/serverless)
    try {
      if (config.FB_DATABASE_URL) {
        const db = admin.database();
        const notificationsRef = db.ref(`system_notifications/${userId}`);
        await notificationsRef.push(notification);
        // Optional: Limit history to last 20 notifications
        const snapshot = await notificationsRef.limitToLast(20).get();
        // This is just a push, limiting is usually done by pruning or just letting it grow if small
      }
    } catch (err) {
      console.error('Failed to push notification to RTDB:', err);
    }

    // 2. Emit via Socket.io (Secondary/Local fallback)
    try {
      const io = getIO();
      io.to(userId).emit('notification', notification);
    } catch (err) {
      // Ignore if socket.io is not initialized (common in production/serverless)
    }

    await LoggerService.info('Notification sent', { userId, message: message.substring(0, 50) + '...' });
  }

  static async getUserNotifications(userId: string) {
    return [];
  }
}
