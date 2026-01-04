const analyticsService = require('../services/analytics.service');

/**
 * Analytics Controller
 * Handles HTTP requests and responses for analytics endpoints
 */
class AnalyticsController {
  
  /**
   * Get analytics overview
   * GET /api/analytics/overview
   * Query params: startDate, endDate, period
   */
  async getOverview(req, res) {
    try {
      const data = await analyticsService.getOverview(req.query);
      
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
   * Query params: startDate, endDate, period
   */
  async getUsers(req, res) {
    try {
      const data = await analyticsService.getDailyUsers(req.query);
      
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
   * Query params: startDate, endDate, period, limit
   */
  async getPages(req, res) {
    try {
      const data = await analyticsService.getTopPages(req.query);
      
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
   * Query params: startDate, endDate, period, limit, eventName
   */
  async getEvents(req, res) {
    try {
      const data = await analyticsService.getEvents(req.query);
      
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

  /**
   * Get real-time active users count
   * GET /api/analytics/realtime/active-users
   */
  async getRealTimeActiveUsers(req, res) {
    try {
      const data = await analyticsService.getRealTimeActiveUsers();
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Real-time active users error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch real-time active users',
        message: error.message
      });
    }
  }

  /**
   * Get real-time active users by page
   * GET /api/analytics/realtime/active-users/pages
   */
  async getRealTimeActiveUsersByPage(req, res) {
    try {
      const data = await analyticsService.getRealTimeActiveUsersByPage();
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Real-time active users by page error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch real-time active users by page',
        message: error.message
      });
    }
  }

  /**
   * Get real-time active users by country
   * GET /api/analytics/realtime/active-users/countries
   */
  async getRealTimeActiveUsersByCountry(req, res) {
    try {
      const data = await analyticsService.getRealTimeActiveUsersByCountry();
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Real-time active users by country error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch real-time active users by country',
        message: error.message
      });
    }
  }

  /**
   * Get geographical analytics
   * GET /api/analytics/geographical
   * Query params: startDate, endDate, period
   */
  async getGeographicalAnalytics(req, res) {
    try {
      const data = await analyticsService.getGeographicalAnalytics(req.query);
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('Geographical analytics error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch geographical analytics',
        message: error.message
      });
    }
  }

  /**
   * Get city analytics
   * GET /api/analytics/geographical/cities
   * Query params: startDate, endDate, period, country
   */
  async getCityAnalytics(req, res) {
    try {
      const data = await analyticsService.getCityAnalytics(req.query);
      
      res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      console.error('City analytics error:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to fetch city analytics',
        message: error.message
      });
    }
  }
}

module.exports = new AnalyticsController();