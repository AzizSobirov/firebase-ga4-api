require('dotenv').config();
const createApp = require('./app');

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

/**
 * Start the server
 */
const startServer = () => {
  try {
    const app = createApp();
    
    const server = app.listen(PORT, () => {
      console.log('========================================');
      console.log('🚀 Firebase Analytics API Server');
      console.log('========================================');
      console.log(`Environment: ${NODE_ENV}`);
      console.log(`Server running on: http://localhost:${PORT}`);
      console.log(`API Documentation: http://localhost:${PORT}/api-docs`);
      console.log(`GA4 Property ID: ${process.env.GA4_PROPERTY_ID}`);
      console.log('========================================');
      console.log('Available endpoints:');
      console.log(`  GET  /api/analytics/health`);
      console.log(`  GET  /api/analytics/overview`);
      console.log(`  GET  /api/analytics/users`);
      console.log(`  GET  /api/analytics/pages`);
      console.log(`  GET  /api/analytics/events`);
      console.log('========================================');
    });

    // Graceful shutdown
    const gracefulShutdown = (signal) => {
      console.log(`\n${signal} received. Closing server gracefully...`);
      server.close(() => {
        console.log('Server closed. Process terminating...');
        process.exit(0);
      });

      // Force close after 10 seconds
      setTimeout(() => {
        console.error('Forcing server close after timeout');
        process.exit(1);
      }, 10000);
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Start the server
startServer();