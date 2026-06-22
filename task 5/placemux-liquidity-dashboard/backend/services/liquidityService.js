export function calculateMarketLiquidity(metrics) {
  return metrics.filledPositions / metrics.totalPositions;
}

export function calculateTrendDirection(current, previous) {
  if (current > previous) return 'up';
  if (current < previous) return 'down';
  return 'stable';
}

export function formatLiquidityPercentage(value) {
  return `${(value * 100).toFixed(1)}%`;
}

export class LiquidityService {
  calculateLiquidity(filled, total) {
    if (total === 0) return 0;
    return Math.round((filled / total) * 100);
  }

  calculateMarketHealth(metrics) {
    const weights = {
      liquidity: 0.4,
      volume: 0.3,
      participation: 0.3
    };

    const score =
      (metrics.liquidity || 0) * weights.liquidity +
      (metrics.volume || 0) * weights.volume +
      (metrics.participation || 0) * weights.participation;

    return Math.min(100, Math.max(0, Math.round(score)));
  }
}

export default new LiquidityService();
