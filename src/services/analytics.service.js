const { initializeAnalytics } = require('../config/analytics');

/**
 * Analytics Service
 * Handles all interactions with Google Analytics Data API
 */
class AnalyticsService {
  constructor() {
    const { client, propertyId } = initializeAnalytics();
    this.analyticsDataClient = client;
    this.propertyId = propertyId;
  }

  /**
   * Get date range for last N days
   * @param {number} days - Number of days to look back
   * @returns {Object} startDate and endDate in YYYY-MM-DD format
   */
  getDateRange(days = 7) {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0]
    };
  }

  /**
   * Get overview analytics data
   * Returns key metrics for dashboard overview
   */
  async getOverview() {
    try {
      const { startDate, endDate } = this.getDateRange(7);

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [],
        metrics: [
          { name: 'totalUsers' },
          { name: 'activeUsers' },
          { name: 'newUsers' },
          { name: 'sessions' },
          { name: 'screenPageViews' }
        ]
      });

      // Extract metric values
      const row = response.rows?.[0];
      
      if (!row) {
        return {
          totalUsers: 0,
          activeUsers: 0,
          newUsers: 0,
          sessions: 0,
          screenPageViews: 0,
          dateRange: { startDate, endDate }
        };
      }

      return {
        totalUsers: parseInt(row.metricValues[0].value) || 0,
        activeUsers: parseInt(row.metricValues[1].value) || 0,
        newUsers: parseInt(row.metricValues[2].value) || 0,
        sessions: parseInt(row.metricValues[3].value) || 0,
        screenPageViews: parseInt(row.metricValues[4].value) || 0,
        dateRange: { startDate, endDate }
      };

    } catch (error) {
      console.error('Error fetching overview:', error);
      throw error;
    }
  }

  /**
   * Get daily users statistics
   * Returns user counts grouped by date
   */
  async getDailyUsers() {
    try {
      const { startDate, endDate } = this.getDateRange(30);

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: 'date' }],
        metrics: [
          { name: 'activeUsers' },
          { name: 'newUsers' },
          { name: 'sessions' }
        ],
        orderBys: [{ dimension: { dimensionName: 'date' }, desc: false }]
      });

      // Format response
      const dailyData = response.rows?.map(row => ({
        date: this.formatDate(row.dimensionValues[0].value),
        activeUsers: parseInt(row.metricValues[0].value) || 0,
        newUsers: parseInt(row.metricValues[1].value) || 0,
        sessions: parseInt(row.metricValues[2].value) || 0
      })) || [];

      return {
        dateRange: { startDate, endDate },
        data: dailyData
      };

    } catch (error) {
      console.error('Error fetching daily users:', error);
      throw error;
    }
  }

  /**
   * Get top pages statistics
   * Returns most viewed pages with metrics
   */
  async getTopPages() {
    try {
      const { startDate, endDate } = this.getDateRange(7);

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [
          { name: 'pagePath' },
          { name: 'pageTitle' }
        ],
        metrics: [
          { name: 'screenPageViews' },
          { name: 'activeUsers' }
        ],
        orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        limit: 10
      });

      // Format response
      const pages = response.rows?.map(row => ({
        pagePath: row.dimensionValues[0].value,
        pageTitle: row.dimensionValues[1].value,
        screenPageViews: parseInt(row.metricValues[0].value) || 0,
        activeUsers: parseInt(row.metricValues[1].value) || 0
      })) || [];

      return {
        dateRange: { startDate, endDate },
        totalPages: pages.length,
        pages
      };

    } catch (error) {
      console.error('Error fetching top pages:', error);
      throw error;
    }
  }

  /**
   * Get events statistics
   * Returns top events with counts
   */
  async getEvents() {
    try {
      const { startDate, endDate } = this.getDateRange(7);

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: 'eventName' }],
        metrics: [
          { name: 'eventCount' },
          { name: 'totalUsers' }
        ],
        orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
        limit: 20
      });

      // Format response
      const events = response.rows?.map(row => ({
        eventName: row.dimensionValues[0].value,
        eventCount: parseInt(row.metricValues[0].value) || 0,
        totalUsers: parseInt(row.metricValues[1].value) || 0
      })) || [];

      return {
        dateRange: { startDate, endDate },
        totalEvents: events.length,
        events
      };

    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  }

  /**
   * Format date from YYYYMMDD to YYYY-MM-DD
   * @param {string} dateString - Date in YYYYMMDD format
   * @returns {string} Date in YYYY-MM-DD format
   */
  formatDate(dateString) {
    if (dateString.length === 8) {
      return `${dateString.slice(0, 4)}-${dateString.slice(4, 6)}-${dateString.slice(6, 8)}`;
    }
    return dateString;
  }
}

module.exports = new AnalyticsService();