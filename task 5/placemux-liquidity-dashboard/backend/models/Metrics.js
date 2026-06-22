export const metricsSchema = {
  id: String,
  date: Date,
  liquidity: Number,
  activeListings: Number,
  filledPositions: Number,
  marketParticipants: Number,
  avgFillRate: Number,
  segmentMetrics: [{
    segment: String,
    liquidity: Number,
    positions: Number
  }]
};

class Metrics {
  constructor(data) {
    Object.assign(this, data);
    this.date = new Date();
  }
}

export default Metrics;
