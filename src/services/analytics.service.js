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
   * Parse and validate date range parameters
   * @param {Object} params - Query parameters containing startDate, endDate, period
   * @returns {Object} Validated startDate and endDate
   */
  parseDateRange(params) {
    const { startDate, endDate, period = 'last7days' } = params;
    
    // If specific dates are provided, validate them
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new Error('Invalid date format. Use YYYY-MM-DD format.');
      }
      
      if (start > end) {
        throw new Error('Start date cannot be later than end date.');
      }
      
      return {
        startDate: start.toISOString().split('T')[0],
        endDate: end.toISOString().split('T')[0]
      };
    }
    
    // Handle predefined periods
    return this.getPredefinedDateRange(period);
  }

  /**
   * Get predefined date ranges
   * @param {string} period - Period identifier
   * @returns {Object} startDate and endDate
   */
  getPredefinedDateRange(period) {
    const endDate = new Date();
    const startDate = new Date();
    
    switch (period) {
      case 'today':
        return {
          startDate: endDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0]
        };
      case 'yesterday':
        startDate.setDate(startDate.getDate() - 1);
        endDate.setDate(endDate.getDate() - 1);
        return {
          startDate: startDate.toISOString().split('T')[0],
          endDate: endDate.toISOString().split('T')[0]
        };
      case 'last7days':
        startDate.setDate(startDate.getDate() - 7);
        break;
      case 'last30days':
        startDate.setDate(startDate.getDate() - 30);
        break;
      case 'last90days':
        startDate.setDate(startDate.getDate() - 90);
        break;
      case 'thisweek':
        const today = endDate.getDay();
        startDate.setDate(endDate.getDate() - today);
        break;
      case 'lastweek':
        const lastWeekEnd = new Date(endDate);
        lastWeekEnd.setDate(endDate.getDate() - endDate.getDay() - 1);
        startDate.setDate(lastWeekEnd.getDate() - 6);
        return {
          startDate: startDate.toISOString().split('T')[0],
          endDate: lastWeekEnd.toISOString().split('T')[0]
        };
      case 'thismonth':
        startDate.setDate(1);
        break;
      case 'lastmonth':
        endDate.setDate(0); // Last day of previous month
        startDate.setMonth(endDate.getMonth(), 1);
        break;
      default:
        startDate.setDate(startDate.getDate() - 7);
    }
    
    return {
      startDate: startDate.toISOString().split('T')[0],
      endDate: endDate.toISOString().split('T')[0]
    };
  }

  /**
   * Get real-time active users
   * Returns count of users currently active on the website
   */
  async getRealTimeActiveUsers() {
    try {
      const [response] = await this.analyticsDataClient.runRealtimeReport({
        property: this.propertyId,
        dimensions: [],
        metrics: [{ name: 'activeUsers' }]
      });

      const activeUsers = response.rows?.[0]?.metricValues?.[0]?.value || 0;
      
      return {
        activeUsers: parseInt(activeUsers),
        timestamp: new Date().toISOString(),
        pre:  response.rows
      };
    } catch (error) {
      console.error('Error fetching real-time active users:', error);
      throw error;
    }
  }

  /**
   * Get real-time active users by page
   * Returns active users grouped by current page
   */
  async getRealTimeActiveUsersByPage() {
    try {
      const [response] = await this.analyticsDataClient.runRealtimeReport({
        property: this.propertyId,
        dimensions: [{ name: 'unifiedScreenName' }],
        metrics: [{ name: 'activeUsers' }],
        orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
        limit: 20
      });

      const pages = response.rows?.map(row => ({
        pageName: row.dimensionValues[0].value,
        activeUsers: parseInt(row.metricValues[0].value) || 0
      })) || [];

      const totalActiveUsers = pages.reduce((sum, page) => sum + page.activeUsers, 0);
      
      return {
        totalActiveUsers,
        pages,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching real-time active users by page:', error);
      throw error;
    }
  }

  /**
   * Get real-time active users by country
   * Returns active users grouped by country
   */
  async getRealTimeActiveUsersByCountry() {
    try {
      const [response] = await this.analyticsDataClient.runRealtimeReport({
        property: this.propertyId,
        dimensions: [{ name: 'country' }],
        metrics: [{ name: 'activeUsers' }],
        orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
        limit: 50
      });

      const countries = response.rows?.map(row => ({
        country: row.dimensionValues[0].value,
        activeUsers: parseInt(row.metricValues[0].value) || 0
      })) || [];

      const totalActiveUsers = countries.reduce((sum, country) => sum + country.activeUsers, 0);
      
      return {
        totalActiveUsers,
        countries,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('Error fetching real-time active users by country:', error);
      throw error;
    }
  }

  /**
   * Get overview analytics data
   * Returns key metrics for dashboard overview
   */
  async getOverview(params = {}) {
    try {
      const { startDate, endDate } = this.parseDateRange(params);

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [],
        metrics: [
          { name: 'totalUsers' },
          { name: 'activeUsers' },
          { name: 'newUsers' },
          { name: 'sessions' },
          { name: 'screenPageViews' },
          { name: 'averageSessionDuration' },
          { name: 'bounceRate' }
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
          averageSessionDuration: 0,
          bounceRate: 0,
          dateRange: { startDate, endDate }
        };
      }

      return {
        totalUsers: parseInt(row.metricValues[0].value) || 0,
        activeUsers: parseInt(row.metricValues[1].value) || 0,
        newUsers: parseInt(row.metricValues[2].value) || 0,
        sessions: parseInt(row.metricValues[3].value) || 0,
        screenPageViews: parseInt(row.metricValues[4].value) || 0,
        averageSessionDuration: parseFloat(row.metricValues[5].value) || 0,
        bounceRate: parseFloat(row.metricValues[6].value) || 0,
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
  async getDailyUsers(params = {}) {
    try {
      const { startDate, endDate } = this.parseDateRange(params.period ? params : { ...params, period: 'last30days' });

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [{ name: 'date' }],
        metrics: [
          { name: 'activeUsers' },
          { name: 'newUsers' },
          { name: 'sessions' },
          { name: 'screenPageViews' }
        ],
        orderBys: [{ dimension: { dimensionName: 'date' }, desc: false }]
      });

      // Format response
      const dailyData = response.rows?.map(row => ({
        date: this.formatDate(row.dimensionValues[0].value),
        activeUsers: parseInt(row.metricValues[0].value) || 0,
        newUsers: parseInt(row.metricValues[1].value) || 0,
        sessions: parseInt(row.metricValues[2].value) || 0,
        pageViews: parseInt(row.metricValues[3].value) || 0
      })) || [];

      return {
        dateRange: { startDate, endDate },
        totalDays: dailyData.length,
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
  async getTopPages(params = {}) {
    try {
      const { startDate, endDate } = this.parseDateRange(params);
      const { limit = 20 } = params;

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [
          { name: 'pagePath' },
          { name: 'pageTitle' }
        ],
        metrics: [
          { name: 'screenPageViews' },
          { name: 'activeUsers' },
          { name: 'averageSessionDuration' },
          { name: 'bounceRate' }
        ],
        orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        limit: parseInt(limit)
      });

      // Format response
      const pages = response.rows?.map(row => ({
        pagePath: row.dimensionValues[0].value,
        pageTitle: row.dimensionValues[1].value,
        screenPageViews: parseInt(row.metricValues[0].value) || 0,
        activeUsers: parseInt(row.metricValues[1].value) || 0,
        averageSessionDuration: parseFloat(row.metricValues[2].value) || 0,
        bounceRate: parseFloat(row.metricValues[3].value) || 0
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
  async getEvents(params = {}) {
    try {
      const { startDate, endDate } = this.parseDateRange(params);
      const { limit = 20, eventName } = params;

      const dimensions = [{ name: 'eventName' }];
      const dimensionFilter = eventName ? {
        filter: {
          fieldName: 'eventName',
          stringFilter: {
            matchType: 'CONTAINS',
            value: eventName
          }
        }
      } : undefined;

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions,
        dimensionFilter,
        metrics: [
          { name: 'eventCount' },
          { name: 'totalUsers' },
          { name: 'eventValue' }
        ],
        orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
        limit: parseInt(limit)
      });

      // Format response
      const events = response.rows?.map(row => ({
        eventName: row.dimensionValues[0].value,
        eventCount: parseInt(row.metricValues[0].value) || 0,
        totalUsers: parseInt(row.metricValues[1].value) || 0,
        eventValue: parseFloat(row.metricValues[2].value) || 0
      })) || [];

      return {
        dateRange: { startDate, endDate },
        filterApplied: eventName ? { eventName } : null,
        totalEvents: events.length,
        events
      };

    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  }

  /**
   * Get geographical analytics data
   * Returns user data grouped by country with optional date filtering
   */
  async getGeographicalAnalytics(params = {}) {
    try {
      const { startDate, endDate } = this.parseDateRange(params);

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions: [
          { name: 'country' },
          { name: 'countryId' }
        ],
        metrics: [
          { name: 'activeUsers' },
          { name: 'newUsers' },
          { name: 'sessions' },
          { name: 'screenPageViews' },
          { name: 'averageSessionDuration' }
        ],
        orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
        limit: 100
      });

      const countries = response.rows?.map(row => ({
        country: row.dimensionValues[0].value,
        countryCode: row.dimensionValues[1].value,
        activeUsers: parseInt(row.metricValues[0].value) || 0,
        newUsers: parseInt(row.metricValues[1].value) || 0,
        sessions: parseInt(row.metricValues[2].value) || 0,
        pageViews: parseInt(row.metricValues[3].value) || 0,
        avgSessionDuration: parseFloat(row.metricValues[4].value) || 0
      })) || [];

      const totals = countries.reduce((acc, country) => ({
        totalActiveUsers: acc.totalActiveUsers + country.activeUsers,
        totalNewUsers: acc.totalNewUsers + country.newUsers,
        totalSessions: acc.totalSessions + country.sessions,
        totalPageViews: acc.totalPageViews + country.pageViews
      }), {
        totalActiveUsers: 0,
        totalNewUsers: 0,
        totalSessions: 0,
        totalPageViews: 0
      });

      return {
        dateRange: { startDate, endDate },
        summary: {
          totalCountries: countries.length,
          ...totals
        },
        countries
      };
    } catch (error) {
      console.error('Error fetching geographical analytics:', error);
      throw error;
    }
  }

  /**
   * Get city-level geographical analytics
   * Returns user data grouped by city with optional date filtering
   */
  async getCityAnalytics(params = {}) {
    try {
      const { startDate, endDate } = this.parseDateRange(params);
      const { country } = params; // Optional country filter

      const dimensions = [
        { name: 'city' },
        { name: 'country' }
      ];

      const dimensionFilter = country ? {
        filter: {
          fieldName: 'country',
          stringFilter: {
            matchType: 'EXACT',
            value: country
          }
        }
      } : undefined;

      const [response] = await this.analyticsDataClient.runReport({
        property: this.propertyId,
        dateRanges: [{ startDate, endDate }],
        dimensions,
        dimensionFilter,
        metrics: [
          { name: 'activeUsers' },
          { name: 'newUsers' },
          { name: 'sessions' }
        ],
        orderBys: [{ metric: { metricName: 'activeUsers' }, desc: true }],
        limit: 100
      });

      const cities = response.rows?.map(row => ({
        city: row.dimensionValues[0].value,
        country: row.dimensionValues[1].value,
        activeUsers: parseInt(row.metricValues[0].value) || 0,
        newUsers: parseInt(row.metricValues[1].value) || 0,
        sessions: parseInt(row.metricValues[2].value) || 0
      })) || [];

      return {
        dateRange: { startDate, endDate },
        filterApplied: country ? { country } : null,
        totalCities: cities.length,
        cities
      };
    } catch (error) {
      console.error('Error fetching city analytics:', error);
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