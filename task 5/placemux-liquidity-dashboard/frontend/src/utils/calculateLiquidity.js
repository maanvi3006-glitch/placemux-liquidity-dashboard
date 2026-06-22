/**
 * Calculate liquidity percentage based on filled vs open positions
 */
export function calculateLiquidity(filled, total) {
  if (total === 0) return 0;
  return Math.round((filled / total) * 100);
}

/**
 * Calculate liquidity trend
 */
export function calculateLiquidityTrend(currentLiquidity, previousLiquidity) {
  const diff = currentLiquidity - previousLiquidity;
  return {
    direction: diff > 0 ? 'up' : diff < 0 ? 'down' : 'stable',
    value: Math.abs(diff),
    percentage: previousLiquidity > 0 ? Math.round((diff / previousLiquidity) * 100) : 0
  };
}

/**
 * Categorize liquidity level
 */
export function getLiquidityLevel(liquidity) {
  if (liquidity >= 80) return 'high';
  if (liquidity >= 50) return 'medium';
  return 'low';
}

/**
 * Calculate market health score
 */
export function calculateMarketHealthScore(metrics) {
  const weights = {
    liquidity: 0.4,
    volume: 0.3,
    participation: 0.3
  };

  const score =
    (metrics.avgLiquidity || 0) * weights.liquidity +
    (metrics.volumeIndex || 0) * weights.volume +
    (metrics.participationIndex || 0) * weights.participation;

  return Math.min(100, Math.max(0, Math.round(score)));
}
