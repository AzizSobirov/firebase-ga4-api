const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analytics.controller');

/**
 * @swagger
 * tags:
 *   name: Analytics
 *   description: Firebase Analytics (GA4) API endpoints
 */

/**
 * @swagger
 * /api/analytics/health:
 *   get:
 *     summary: Health check endpoint
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: API is running successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 timestamp:
 *                   type: string
 *                 propertyId:
 *                   type: string
 */
router.get('/health', analyticsController.healthCheck);

/**
 * @swagger
 * /api/analytics/overview:
 *   get:
 *     summary: Get analytics overview (last 7 days)
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Successfully retrieved analytics overview
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalUsers:
 *                       type: integer
 *                       example: 1234
 *                     activeUsers:
 *                       type: integer
 *                       example: 567
 *                     newUsers:
 *                       type: integer
 *                       example: 123
 *                     sessions:
 *                       type: integer
 *                       example: 890
 *                     screenPageViews:
 *                       type: integer
 *                       example: 2345
 *                     dateRange:
 *                       type: object
 *                       properties:
 *                         startDate:
 *                           type: string
 *                           example: "2025-12-24"
 *                         endDate:
 *                           type: string
 *                           example: "2025-12-31"
 *       500:
 *         description: Internal server error
 */
router.get('/overview', analyticsController.getOverview);

/**
 * @swagger
 * /api/analytics/users:
 *   get:
 *     summary: Get daily users statistics (last 30 days)
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Successfully retrieved users statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     dateRange:
 *                       type: object
 *                       properties:
 *                         startDate:
 *                           type: string
 *                         endDate:
 *                           type: string
 *                     data:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           date:
 *                             type: string
 *                             example: "2025-12-31"
 *                           activeUsers:
 *                             type: integer
 *                             example: 123
 *                           newUsers:
 *                             type: integer
 *                             example: 45
 *                           sessions:
 *                             type: integer
 *                             example: 167
 *       500:
 *         description: Internal server error
 */
router.get('/users', analyticsController.getUsers);

/**
 * @swagger
 * /api/analytics/pages:
 *   get:
 *     summary: Get top pages statistics (last 7 days)
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Successfully retrieved pages statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     dateRange:
 *                       type: object
 *                       properties:
 *                         startDate:
 *                           type: string
 *                         endDate:
 *                           type: string
 *                     totalPages:
 *                       type: integer
 *                       example: 10
 *                     pages:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           pagePath:
 *                             type: string
 *                             example: "/"
 *                           pageTitle:
 *                             type: string
 *                             example: "Home Page"
 *                           screenPageViews:
 *                             type: integer
 *                             example: 456
 *                           activeUsers:
 *                             type: integer
 *                             example: 234
 *       500:
 *         description: Internal server error
 */
router.get('/pages', analyticsController.getPages);

/**
 * @swagger
 * /api/analytics/events:
 *   get:
 *     summary: Get events statistics (last 7 days)
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Successfully retrieved events statistics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     dateRange:
 *                       type: object
 *                       properties:
 *                         startDate:
 *                           type: string
 *                         endDate:
 *                           type: string
 *                     totalEvents:
 *                       type: integer
 *                       example: 5
 *                     events:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           eventName:
 *                             type: string
 *                             example: "page_view"
 *                           eventCount:
 *                             type: integer
 *                             example: 789
 *                           totalUsers:
 *                             type: integer
 *                             example: 345
 *       500:
 *         description: Internal server error
 */
router.get('/events', analyticsController.getEvents);

/**
 * @swagger
 * /api/analytics/realtime/active-users:
 *   get:
 *     summary: Get real-time active users count
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Successfully retrieved real-time active users
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     activeUsers:
 *                       type: integer
 *                     timestamp:
 *                       type: string
 *       500:
 *         description: Internal server error
 */
router.get('/realtime/active-users', analyticsController.getRealTimeActiveUsers);

/**
 * @swagger
 * /api/analytics/realtime/active-users/pages:
 *   get:
 *     summary: Get real-time active users by page
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Successfully retrieved real-time active users by page
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalActiveUsers:
 *                       type: integer
 *                     pages:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           pageName:
 *                             type: string
 *                           activeUsers:
 *                             type: integer
 *                     timestamp:
 *                       type: string
 *       500:
 *         description: Internal server error
 */
router.get('/realtime/active-users/pages', analyticsController.getRealTimeActiveUsersByPage);

/**
 * @swagger
 * /api/analytics/realtime/active-users/countries:
 *   get:
 *     summary: Get real-time active users by country
 *     tags: [Analytics]
 *     responses:
 *       200:
 *         description: Successfully retrieved real-time active users by country
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalActiveUsers:
 *                       type: integer
 *                     countries:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           country:
 *                             type: string
 *                           activeUsers:
 *                             type: integer
 *                     timestamp:
 *                       type: string
 *       500:
 *         description: Internal server error
 */
router.get('/realtime/active-users/countries', analyticsController.getRealTimeActiveUsersByCountry);

/**
 * @swagger
 * /api/analytics/geographical:
 *   get:
 *     summary: Get geographical analytics by country
 *     tags: [Analytics]
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *         description: Start date (YYYY-MM-DD)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *         description: End date (YYYY-MM-DD)
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *         description: Predefined period (e.g. last7days, last30days)
 *     responses:
 *       200:
 *         description: Successfully retrieved geographical analytics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     dateRange:
 *                       type: object
 *                       properties:
 *                         startDate:
 *                           type: string
 *                         endDate:
 *                           type: string
 *                     summary:
 *                       type: object
 *                       properties:
 *                         totalCountries:
 *                           type: integer
 *                         totalActiveUsers:
 *                           type: integer
 *                         totalNewUsers:
 *                           type: integer
 *                         totalSessions:
 *                           type: integer
 *                         totalPageViews:
 *                           type: integer
 *                     countries:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           country:
 *                             type: string
 *                           countryCode:
 *                             type: string
 *                           activeUsers:
 *                             type: integer
 *                           newUsers:
 *                             type: integer
 *                           sessions:
 *                             type: integer
 *                           pageViews:
 *                             type: integer
 *                           avgSessionDuration:
 *                             type: number
 *       500:
 *         description: Internal server error
 */
router.get('/geographical', analyticsController.getGeographicalAnalytics);

/**
 * @swagger
 * /api/analytics/geographical/cities:
 *   get:
 *     summary: Get city-level geographical analytics
 *     tags: [Analytics]
 *     parameters:
 *       - in: query
 *         name: startDate
 *         schema:
 *           type: string
 *         description: Start date (YYYY-MM-DD)
 *       - in: query
 *         name: endDate
 *         schema:
 *           type: string
 *         description: End date (YYYY-MM-DD)
 *       - in: query
 *         name: period
 *         schema:
 *           type: string
 *         description: Predefined period (e.g. last7days, last30days)
 *       - in: query
 *         name: country
 *         schema:
 *           type: string
 *         description: Country name filter
 *     responses:
 *       200:
 *         description: Successfully retrieved city analytics
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     dateRange:
 *                       type: object
 *                       properties:
 *                         startDate:
 *                           type: string
 *                         endDate:
 *                           type: string
 *                     filterApplied:
 *                       type: object
 *                       properties:
 *                         country:
 *                           type: string
 *                     totalCities:
 *                       type: integer
 *                     cities:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           city:
 *                             type: string
 *                           country:
 *                             type: string
 *                           activeUsers:
 *                             type: integer
 *                           newUsers:
 *                             type: integer
 *                           sessions:
 *                             type: integer
 *       500:
 *         description: Internal server error
 */
router.get('/geographical/cities', analyticsController.getCityAnalytics);

module.exports = router;