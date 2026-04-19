import { getIO } from '../config/socket.js';

export class NotificationService {
  static async pushNotification(userId: string, message: string) {
    const notification = {
      userId,
      message,
      timestamp: new Date().toISOString()
    };
    
    // Publish via Socket.io to the specific user's channel (userId)
    try {
      const io = getIO();
      io.to(userId).emit('notification', notification);
      // console.log(`Notification emitted to channel: ${userId}`);
    } catch (err) {
      console.warn('Socket.io not initialized, skipping real-time emit.');
    }
  }

  // Redis storage removed as per request - returning empty array for compatibility if needed
  static async getUserNotifications(userId: string) {
    return [];
  }
}
