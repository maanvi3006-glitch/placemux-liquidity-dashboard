import express from 'express';
import * as analyticsController from '../controllers/analyticsController.js';

const router = express.Router();

// Market overview
router.get('/overview', analyticsController.getMarketOverview);

// Segment performance
router.get('/segments', analyticsController.getSegmentPerformance);

// Liquidity trends
router.get('/trends', analyticsController.getLiquidityTrends);

// Market statistics
router.get('/statistics', analyticsController.getMarketStatistics);

export default router;
