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

module.exports = router;