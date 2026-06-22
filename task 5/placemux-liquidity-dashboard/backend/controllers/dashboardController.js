export async function getLiquidityMetrics(req, res) {
  try {
    const { market, dateRange } = req.query;
    // Mock data
    const metrics = {
      totalLiquidity: 76.5,
      activePositions: 2847,
      marketParticipants: 150,
      avgFillRate: 68,
      trends: {
        liquidity: 5.2,
        positions: 12,
        participants: 8,
        fillRate: -2.1
      }
    };
    res.json(metrics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getLiquidityById(req, res) {
  try {
    const { id } = req.params;
    const metric = {
      id,
      name: 'Market A',
      liquidity: 75.5,
      volume: 1200,
      timestamp: new Date()
    };
    res.json(metric);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getCompanyStats(req, res) {
  try {
    const stats = {
      totalCompanies: 150,
      activeListings: 287,
      avgLiquidity: 76,
      totalPositions: 7012
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getMarketHeatmap(req, res) {
  try {
    const heatmap = [
      { label: 'Tech', value: 85 },
      { label: 'Finance', value: 72 },
      { label: 'Healthcare', value: 68 },
      { label: 'Retail', value: 55 },
      { label: 'Manufacturing', value: 48 }
    ];
    res.json(heatmap);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getTrendData(req, res) {
  try {
    const { range } = req.query;
    const trends = [
      { name: 'Week 1', liquidity: 65, volume: 1200 },
      { name: 'Week 2', liquidity: 78, volume: 1900 },
      { name: 'Week 3', liquidity: 72, volume: 1600 },
      { name: 'Week 4', liquidity: 85, volume: 2100 }
    ];
    res.json(trends);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getCompanyListings(req, res) {
  try {
    const { companyId } = req.params;
    const listings = [
      { id: 1, title: 'Senior Developer', status: 'open', created: new Date() },
      { id: 2, title: 'Product Manager', status: 'filled', created: new Date() }
    ];
    res.json(listings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
