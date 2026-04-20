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
  PORT: parseInt(getEnvVar('PORT', '5000'), 10),
  MONGODB_URI: getEnvVar('MONGODB_URI'),
  REDIS_USER: getEnvVar('REDIS_USER'),
  REDIS_PASSWORD: getEnvVar('REDIS_PASSWORD'),
  REDIS_URL: getEnvVar('REDIS_URL'),
  JWT_SECRET: getEnvVar('JWT_SECRET', 'your-fallback-secret-for-dev'),
  FIREBASE_PROJECT_ID: getEnvVar('FIREBASE_PROJECT_ID', 'e-store-0'),
  get REDIS_CONNECTION_URL() {
    return `redis://${this.REDIS_USER}:${this.REDIS_PASSWORD}@${this.REDIS_URL}`;
  }
};
