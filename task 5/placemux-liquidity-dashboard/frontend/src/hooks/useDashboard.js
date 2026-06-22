import { useState, useEffect } from 'react';
import dashboardService from '../services/dashboardService';

export default function useDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const metrics = await dashboardService.getLiquidityMetrics();
        const stats = await dashboardService.getCompanyStats();
        setData({ metrics, stats });
      } catch (err) {
        setError(err.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
}
