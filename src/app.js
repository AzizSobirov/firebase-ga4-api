const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import configurations
const { initializeFirebase } = require('./config/firebase');
const { setupSwagger } = require('./swagger/swagger');

// Import routes
const analyticsRoutes = require('./routes/analytics.routes');

/**
 * Create and configure Express application
 */
const createApp = () => {
  const app = express();

  // Initialize Firebase Admin
  try {
    initializeFirebase();
  } catch (error) {
    console.error('Failed to initialize Firebase:', error.message);
    process.exit(1);
  }

  // Middleware
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // CORS configuration
  const allowedOrigins = process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',')
    : ['http://localhost:3000'];

  app.use(cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, Postman, etc.)
      if (!origin) return callback(null, true);
      
      if (allowedOrigins.indexOf(origin) !== -1) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true
  }));

  // Setup Swagger documentation
  setupSwagger(app);

  // Root endpoint
  app.get('/', (req, res) => {
    res.json({
      message: 'Firebase Analytics API',
      version: '1.0.0',
      documentation: '/api-docs',
      endpoints: {
        health: '/api/analytics/health',
        overview: '/api/analytics/overview',
        users: '/api/analytics/users',
        pages: '/api/analytics/pages',
        events: '/api/analytics/events'
      }
    });
  });

  // API Routes
  app.use('/api/analytics', analyticsRoutes);

  // 404 handler
  app.use((req, res) => {
    res.status(404).json({
      success: false,
      error: 'Endpoint not found',
      message: `Cannot ${req.method} ${req.path}`
    });
  });

  // Global error handler
  app.use((err, req, res, next) => {
    console.error('Global error handler:', err);
    res.status(err.status || 500).json({
      success: false,
      error: err.message || 'Internal server error',
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
  });

  return app;
};

module.exports = createApp;