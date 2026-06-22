import apiClient from './api';

class DashboardService {
  async getLiquidityMetrics(filters = {}) {
    try {
      const response = await apiClient.get('/dashboard/liquidity', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching liquidity metrics:', error);
      throw error;
    }
  }

  async getCompanyStats() {
    try {
      const response = await apiClient.get('/dashboard/company-stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching company stats:', error);
      throw error;
    }
  }

  async getMarketHeatmap() {
    try {
      const response = await apiClient.get('/dashboard/heatmap');
      return response.data;
    } catch (error) {
      console.error('Error fetching heatmap:', error);
      throw error;
    }
  }

  async getTrendData(timeRange = 'week') {
    try {
      const response = await apiClient.get(`/dashboard/trends?range=${timeRange}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching trend data:', error);
      throw error;
    }
  }

  async getCompanyListings(companyId) {
    try {
      const response = await apiClient.get(`/dashboard/company/${companyId}/listings`);
      return response.data;
    } catch (error) {
      console.error('Error fetching company listings:', error);
      throw error;
    }
  }
}

export default new DashboardService();
