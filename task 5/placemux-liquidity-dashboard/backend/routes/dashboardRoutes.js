import express from 'express';
import * as dashboardController from '../controllers/dashboardController.js';

const router = express.Router();

// Liquidity metrics
router.get('/liquidity', dashboardController.getLiquidityMetrics);
router.get('/liquidity/:id', dashboardController.getLiquidityById);

// Company stats
router.get('/company-stats', dashboardController.getCompanyStats);

// Market heatmap
router.get('/heatmap', dashboardController.getMarketHeatmap);

// Trends
router.get('/trends', dashboardController.getTrendData);

// Company listings
router.get('/company/:companyId/listings', dashboardController.getCompanyListings);

export default router;
