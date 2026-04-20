import admin from 'firebase-admin';
import { UserProgressModel } from '../models/index.js';
import { LoggerService, LogLevel } from './logger.service.js';

export class AdminService {
  private static get db() {
    return admin.database();
  }

  static async getAllUsersProgress() {
    try {
      const progress = await UserProgressModel.find().lean();
      await LoggerService.info('Admin fetched all users progress', { count: progress.length });
      return progress;
    } catch (error) {
      await LoggerService.error('Admin failed to fetch all users progress', { error: error instanceof Error ? error.message : error });
      throw error;
    }
  }

  static async getLogs(options: { 
    limit?: number, 
    level?: string, 
    endpoint?: string, 
    type?: string,
    lastId?: string 
  }) {
    try {
      let ref = this.db.ref('system_logs').orderByKey();
      
      if (options.lastId) {
        ref = ref.endAt(options.lastId);
      }

      // Fetch a larger batch and filter in memory for complex criteria
      const snapshot = await ref.limitToLast((options.limit || 50) + 1).once('value');
      const data = snapshot.val() || {};
      
      let logs = Object.keys(data).map(key => ({
        id: key,
        ...data[key]
      })).reverse(); // Newest first

      // Filtering logic
      if (options.level) {
        logs = logs.filter(log => log.level === options.level);
      }
      if (options.endpoint) {
        logs = logs.filter(log => log.path && log.path.includes(options.endpoint!));
      }
      if (options.type) {
        // Simple type mapping or heuristic
        if (options.type === 'BUG') {
          logs = logs.filter(log => log.level === LogLevel.ERROR && log.message.toLowerCase().includes('bug'));
        } else if (options.type === 'ERROR') {
          logs = logs.filter(log => log.level === LogLevel.ERROR);
        } else if (options.type === 'INFO') {
          logs = logs.filter(log => log.level === LogLevel.INFO);
        }
      }

      const totalCount = logs.length;
      const paginatedLogs = logs.slice(0, options.limit || 50);

      return {
        logs: paginatedLogs,
        total: totalCount,
        hasMore: logs.length > (options.limit || 50)
      };
    } catch (error) {
      console.error('Error fetching logs from RTDB:', error);
      throw error;
    }
  }
}
