const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config();

/**
 * Initialize Firebase Admin SDK
 * Uses service account for authentication
 */
const initializeFirebase = () => {
  try {
    // Check if Firebase is already initialized
    if (admin.apps.length > 0) {
      console.log('Firebase Admin already initialized');
      return admin.app();
    }

    // Path to service account key file
    const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
    
    if (!serviceAccountPath) {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_PATH is not defined in .env file');
    }

    // Resolve absolute path
    const absolutePath = path.resolve(serviceAccountPath);
    
    // Initialize Firebase Admin
    const serviceAccount = require(absolutePath);
    
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });

    console.log('✅ Firebase Admin initialized successfully');
    return admin.app();
    
  } catch (error) {
    console.error('❌ Firebase initialization error:', error.message);
    throw error;
  }
};

module.exports = {
  initializeFirebase,
  admin
};