import admin from 'firebase-admin';
import { config } from '../config/env.js';

export enum LogLevel {
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
  DEBUG = 'DEBUG'
}

export interface LogEntry {
  timestamp: number;
  level: LogLevel;
  message: string;
  context?: any;
  path?: string;
  method?: string;
  userId?: string;
}

export class LoggerService {
  private static get db() {
    return admin.database();
  }

  static async log(entry: Partial<LogEntry>) {
    const logData: any = {
      timestamp: Date.now(),
      level: entry.level || LogLevel.INFO,
      message: entry.message || '',
    };

    if (entry.context) {
      // Remove undefined values from context
      logData.context = JSON.parse(JSON.stringify(entry.context, (key, value) => 
        value === undefined ? null : value
      ));
    } else {
      logData.context = {};
    }

    if (entry.path) logData.path = entry.path;
    if (entry.method) logData.method = entry.method;
    if (entry.userId) logData.userId = entry.userId;

    // Console logging for immediate visibility
    if (logData.level === LogLevel.ERROR) {
      console.error(`[${logData.level}] ${logData.message}`, logData.context);
    } else {
      console.log(`[${logData.level}] ${logData.message}`);
    }

    try {
      if (!config.FB_DATABASE_URL) {
        console.warn('FB_DATABASE_URL not set. Skipping Realtime DB log.');
        return;
      }
      
      const logsRef = this.db.ref('system_logs');
      await logsRef.push(logData);
    } catch (err) {
      console.error('Failed to write log to Realtime DB:', err);
    }
  }

  static info(message: string, context?: any) {
    return this.log({ level: LogLevel.INFO, message, context });
  }

  static error(message: string, context?: any) {
    return this.log({ level: LogLevel.ERROR, message, context });
  }

  static warn(message: string, context?: any) {
    return this.log({ level: LogLevel.WARN, message, context });
  }

  static debug(message: string, context?: any) {
    return this.log({ level: LogLevel.DEBUG, message, context });
  }
}
