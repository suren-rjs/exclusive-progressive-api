import { onRequest } from "firebase-functions/v2/https";
import admin from "firebase-admin";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { connectRedis } from "./config/redis.js";

// Initialize Firebase Admin
if (admin.apps.length === 0) {
  admin.initializeApp();
}

// Database and Redis connections for serverless
let isConnected = false;

const initialize = async () => {
  if (!isConnected) {
    try {
      await connectDB();
      await connectRedis();
      isConnected = true;
    } catch (err) {
      console.error("Initialization Error:", err);
    }
  }
};

export const api = onRequest(
  {
    region: "us-central1", // You can change this to your preferred region
    memory: "256MiB",
    timeoutSeconds: 60,
  },
  async (req, res) => {
    await initialize();
    return app(req, res);
  }
);
