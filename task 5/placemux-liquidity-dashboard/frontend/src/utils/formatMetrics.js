/**
 * Format number with commas and decimal places
 */
export function formatNumber(num, decimals = 0) {
  if (typeof num !== 'number') return '0';
  return num.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

/**
 * Format percentage
 */
export function formatPercentage(value, decimals = 1) {
  return `${formatNumber(value, decimals)}%`;
}

/**
 * Format currency
 */
export function formatCurrency(value, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(value);
}

/**
 * Format date
 */
export function formatDate(date, format = 'short') {
  if (!date) return '';
  const d = new Date(date);
  if (format === 'short') {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/**
 * Format time
 */
export function formatTime(date) {
  if (!date) return '';
  return new Date(date).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

/**
 * Format metric with appropriate unit
 */
export function formatMetric(value, type) {
  switch (type) {
    case 'liquidity':
      return formatPercentage(value);
    case 'currency':
      return formatCurrency(value);
    case 'number':
      return formatNumber(value);
    default:
      return value;
  }
}
