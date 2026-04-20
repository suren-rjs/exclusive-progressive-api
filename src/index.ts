import fs from "fs";
import { onRequest } from "firebase-functions/v2/https";
import { onSchedule } from "firebase-functions/v2/scheduler";
import admin from "firebase-admin";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { connectRedis } from "./config/redis.js";

import { config } from "./config/env.js";

// Initialize Firebase Admin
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

// Cron job to clean up 4 days old events and logs from Realtime DB
export const cleanupOldEvents = onSchedule("0 0 * * *", async (event) => {
  const db = admin.database();
  const fourDaysAgo = Date.now() - (4 * 24 * 60 * 60 * 1000);
  
  console.log(`Starting cleanup for entries older than: ${new Date(fourDaysAgo).toISOString()}`);

  try {
    // 1. Cleanup system_logs
    const logsRef = db.ref('system_logs');
    const oldLogsQuery = logsRef.orderByChild('timestamp').endAt(fourDaysAgo);
    const logsSnapshot = await oldLogsQuery.get();
    
    if (logsSnapshot.exists()) {
      const updates: any = {};
      logsSnapshot.forEach((child) => {
        updates[child.key!] = null;
      });
      await logsRef.update(updates);
      console.log(`Cleaned up ${Object.keys(updates).length} log entries.`);
    }

    // 2. Cleanup system_notifications (iterating through users)
    const notificationsRef = db.ref('system_notifications');
    const usersSnapshot = await notificationsRef.get();
    
    if (usersSnapshot.exists()) {
      let totalNotifsCleaned = 0;
      const userPromises: Promise<void>[] = [];

      usersSnapshot.forEach((userSnapshot) => {
        const userId = userSnapshot.key;
        const userNotifsRef = db.ref(`system_notifications/${userId}`);
        
        const cleanupUserNotifs = async () => {
          // RTDB stores ISO strings for notifications in our current implementation
          // We need to convert ISO string to timestamp for comparison or use string comparison
          const snapshot = await userNotifsRef.get();
          const updates: any = {};
          let count = 0;

          snapshot.forEach((notifSnapshot) => {
            const notif = notifSnapshot.val();
            const notifTime = new Date(notif.timestamp).getTime();
            if (notifTime < fourDaysAgo) {
              updates[notifSnapshot.key!] = null;
              count++;
            }
          });

          if (count > 0) {
            await userNotifsRef.update(updates);
            totalNotifsCleaned += count;
          }
          
          // If user has no more notifications, remove the node entirely
          const finalSnapshot = await userNotifsRef.get();
          if (!finalSnapshot.exists()) {
            await userNotifsRef.remove();
          }
        };

        userPromises.push(cleanupUserNotifs());
      });

      await Promise.all(userPromises);
      console.log(`Cleaned up ${totalNotifsCleaned} notifications across all users.`);
    }

    console.log('Cleanup completed successfully.');
  } catch (err) {
    console.error('Error during scheduled cleanup:', err);
  }
});

export const api = onRequest(
  {
    region: "us-central1", 
    memory: "256MiB",
    timeoutSeconds: 60,
    invoker: 'public',
  },
  async (req, res) => {
    await initialize();
    app(req, res);
  }
);
