const analyticsService = require('../services/analytics.service');

/**
 * Analytics Controller
 * Handles HTTP requests and responses for analytics endpoints
 */
class AnalyticsController {
  
  /**
   * Get analytics overview
   * GET /api/analytics/overview
   */
  async getOverview(req, res) {
    try {
      const data = await analyticsService.getOverview();
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Overview error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch analytics overview',
        message: error.message
      });
    }
  }

  /**
   * Get daily users statistics
   * GET /api/analytics/users
   */
  async getUsers(req, res) {
    try {
      const data = await analyticsService.getDailyUsers();
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Users error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch user statistics',
        message: error.message
      });
    }
  }

  /**
   * Get top pages
   * GET /api/analytics/pages
   */
  async getPages(req, res) {
    try {
      const data = await analyticsService.getTopPages();
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Pages error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch pages statistics',
        message: error.message
      });
    }
  }

  /**
   * Get events
   * GET /api/analytics/events
   */
  async getEvents(req, res) {
    try {
      const data = await analyticsService.getEvents();
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Events error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch events statistics',
        message: error.message
      });
    }
  }

  /**
   * Health check endpoint
   * GET /api/analytics/health
   */
  async healthCheck(req, res) {
    try {
      res.status(200).json({
        success: true,
        message: 'Analytics API is running',
        timestamp: new Date().toISOString(),
        propertyId: process.env.GA4_PROPERTY_ID
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Health check failed',
        message: error.message
      });
    }
  }
}

module.exports = new AnalyticsController();