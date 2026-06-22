export class ThresholdService {
  constructor() {
    this.thresholds = {
      highLiquidity: 80,
      mediumLiquidity: 50,
      lowLiquidity: 0,
      alertThreshold: 30
    };
  }

  getLiquidityLevel(liquidity) {
    if (liquidity >= this.thresholds.highLiquidity) return 'high';
    if (liquidity >= this.thresholds.mediumLiquidity) return 'medium';
    return 'low';
  }

  isAlert(liquidity) {
    return liquidity <= this.thresholds.alertThreshold;
  }

  setThreshold(key, value) {
    if (this.thresholds.hasOwnProperty(key)) {
      this.thresholds[key] = value;
      return true;
    }
    return false;
  }
}

export default new ThresholdService();
