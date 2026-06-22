export async function getMarketOverview(req, res) {
  try {
    const overview = {
      totalCompanies: 150,
      activeListings: 287,
      avgLiquidity: 76,
      marketHealthScore: 76,
      weekOverWeekGrowth: 12
    };
    res.json(overview);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSegmentPerformance(req, res) {
  try {
    const segments = [
      { segment: 'Tech', liquidity: 85, companies: 45, positions: 512 },
      { segment: 'Finance', liquidity: 72, companies: 32, positions: 287 },
      { segment: 'Healthcare', liquidity: 68, companies: 28, positions: 198 },
      { segment: 'Retail', liquidity: 55, companies: 22, positions: 145 },
      { segment: 'Manufacturing', liquidity: 48, companies: 18, positions: 89 }
    ];
    res.json(segments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getLiquidityTrends(req, res) {
  try {
    const { timeRange } = req.query;
    const trends = [
      { period: 'Week 1', liquidity: 65, volume: 1200 },
      { period: 'Week 2', liquidity: 78, volume: 1900 },
      { period: 'Week 3', liquidity: 72, volume: 1600 },
      { period: 'Week 4', liquidity: 85, volume: 2100 }
    ];
    res.json(trends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getMarketStatistics(req, res) {
  try {
    const stats = {
      totalMarketVolume: 7012,
      marketHealthScore: 76,
      weekOverWeekGrowth: 12,
      avgFillRate: 68,
      topSegment: 'Tech',
      topCompany: 'Tech Corp'
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
