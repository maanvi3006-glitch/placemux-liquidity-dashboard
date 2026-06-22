export function calculateLiquidity(filled, total) {
  if (total === 0) return 0;
  return Math.round((filled / total) * 100);
}

export function calculateMetrics(companies) {
  let totalPositions = 0;
  let filledPositions = 0;

  companies.forEach((company) => {
    totalPositions += company.totalJobs || 0;
    filledPositions += company.filledPositions || 0;
  });

  return {
    totalPositions,
    filledPositions,
    liquidity: calculateLiquidity(filledPositions, totalPositions),
    fillRate: companies.length > 0
      ? Math.round((filledPositions / (companies.length * 10)) * 100)
      : 0
  };
}

export function getSegmentMetrics(companies, segment) {
  const filtered = companies.filter((c) => c.industry === segment);
  return calculateMetrics(filtered);
}
