export class MarketService {
  async getMarketData() {
    // Fetch from external APIs or database
    return {
      totalCompanies: 150,
      totalPositions: 7012,
      avgLiquidity: 76
    };
  }

  async getSegmentData(segment) {
    const segmentMap = {
      tech: { liquidity: 85, companies: 45, positions: 512 },
      finance: { liquidity: 72, companies: 32, positions: 287 },
      healthcare: { liquidity: 68, companies: 28, positions: 198 }
    };
    return segmentMap[segment.toLowerCase()] || null;
  }

  async calculateMarketTrend(historicalData) {
    if (historicalData.length < 2) return null;

    const current = historicalData[historicalData.length - 1];
    const previous = historicalData[historicalData.length - 2];

    return {
      direction: current > previous ? 'up' : 'down',
      change: current - previous,
      percentChange: ((current - previous) / previous * 100).toFixed(2)
    };
  }
}

export default new MarketService();
