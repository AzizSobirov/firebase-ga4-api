const { BetaAnalyticsDataClient } = require('@google-analytics/data');
const path = require('path');
require('dotenv').config();

/**
 * Initialize Google Analytics Data API Client
 * Uses the same service account as Firebase Admin
 */
const initializeAnalytics = () => {
  try {
    const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
    
    if (!serviceAccountPath) {
      throw new Error('FIREBASE_SERVICE_ACCOUNT_PATH is not defined');
    }

    const propertyId = process.env.GA4_PROPERTY_ID;
    
    if (!propertyId) {
      throw new Error('GA4_PROPERTY_ID is not defined in .env file');
    }

    // Resolve absolute path
    const absolutePath = path.resolve(serviceAccountPath);

    // Initialize Analytics Data API client
    const analyticsDataClient = new BetaAnalyticsDataClient({
      keyFilename: absolutePath
    });

    console.log('✅ Google Analytics Data API initialized successfully');
    
    return {
      client: analyticsDataClient,
      propertyId: `properties/${propertyId}`
    };
    
  } catch (error) {
    console.error('❌ Analytics initialization error:', error.message);
    throw error;
  }
};

module.exports = {
  initializeAnalytics
};