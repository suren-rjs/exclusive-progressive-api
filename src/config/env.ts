import dotenv from 'dotenv';

dotenv.config();

function getEnvVar(name: string, fallback?: string): string {
  const value = process.env[name] || fallback;
  if (!value) {
    throw new Error(`Environment variable ${name} is missing.`);
  }
  return value;
}

export const config = {
  PORT: parseInt(process.env.PORT || '5000', 10),
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/dev',
  REDIS_USER: process.env.REDIS_USER || 'default',
  REDIS_PASSWORD: process.env.REDIS_PASSWORD || '',
  REDIS_URL: process.env.REDIS_URL || 'localhost:6379',
  JWT_SECRET: process.env.JWT_SECRET || 'your-fallback-secret-for-dev',
  FIREBASE_PROJECT_ID: process.env.FIREBASE_PROJECT_ID || 'e-store-0',
  FB_DATABASE_URL: process.env.FB_DATABASE_URL || 'https://e-store-0-default-rtdb.firebaseio.com',
  FB_SERVICE_ACCOUNT_PATH: process.env.FB_SERVICE_ACCOUNT_PATH || '',
  NODE_ENV: process.env.NODE_ENV || 'development',
  COOKIE_NAME: '__session',
  get IS_PROD() {
    return this.NODE_ENV === 'production' || process.env.NODE_ENV === 'production';
  },
  get COOKIE_OPTIONS(): any {
    return {
      httpOnly: true,
      secure: this.IS_PROD,
      sameSite: this.IS_PROD ? 'none' : 'lax',
      maxAge: 12 * 60 * 60 * 1000, // 12 hours
    };
  },
  get REDIS_CONNECTION_URL() {
    return `redis://${this.REDIS_USER}:${this.REDIS_PASSWORD}@${this.REDIS_URL}`;
  }
};
