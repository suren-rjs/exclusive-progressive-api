import fs from 'fs';
import admin from 'firebase-admin';
import { LoggerService, LogLevel } from '../services/logger.service.js';
import { config } from '../config/env.js';

// Replicate initialization logic from server.ts for standalone test
if (admin.apps.length === 0) {
  let credential;

  if (config.FB_SERVICE_ACCOUNT_PATH) {
    try {
      const serviceAccount = JSON.parse(fs.readFileSync(config.FB_SERVICE_ACCOUNT_PATH, 'utf8'));
      credential = admin.credential.cert(serviceAccount);
      console.log('✅ Service account loaded successfully.');
    } catch (err) {
      console.warn('⚠️ Failed to load service-account.json from path:', err instanceof Error ? err.message : err);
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

async function runTest() {
  console.log('--- Testing LoggerService with Realtime DB ---\n');

  try {
    // Test 1: Standard info log
    console.log('Test 1: Sending standard info log...');
    await LoggerService.info('Standard log test', { someData: 'value' });
    console.log('✅ Standard log complete.\n');

    // Test 2: Log with undefined values (the previous crasher)
    console.log('Test 2: Sending log with undefined values (should be filtered)...');
    await LoggerService.log({
      level: LogLevel.WARN,
      message: 'Undefined value test',
      path: undefined, // Previously caused crash
      userId: undefined, // Previously caused crash
      context: {
        meta: 'test',
        nestedUndefined: undefined // Should be converted to null or removed
      }
    });
    console.log('✅ Undefined value test complete.\n');

    // Test 3: Error log
    console.log('Test 3: Sending error log...');
    await LoggerService.error('Critical failure simulation', { 
      stack: 'Error: Something went wrong\n at runTest (test-logger.ts:40:24)' 
    });
    console.log('✅ Error log complete.\n');

    console.log('--- All tests completed successfully! ---');
    console.log('Please check your Firebase Realtime Database at:', config.FB_DATABASE_URL);
    
    // Give it a second to finish any async push then exit
    setTimeout(() => process.exit(0), 2000);
  } catch (err) {
    console.error('❌ Test failed with error:', err);
    process.exit(1);
  }
}

runTest();
