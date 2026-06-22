import React, { useState, useEffect } from 'react';
import DashboardCard from '../components/DashboardCard';
import LiquidityChart from '../components/LiquidityChart';
import HeatMap from '../components/HeatMap';
import FilterPanel from '../components/FilterPanel';
import CompanyStats from '../components/CompanyStats';
import useDashboard from '../hooks/useDashboard';
import './Dashboard.css';

export default function Dashboard() {
  const { data, loading, error } = useDashboard();
  const [filters, setFilters] = useState({});

  const mockChartData = [
    { name: 'Mon', liquidity: 65 },
    { name: 'Tue', liquidity: 78 },
    { name: 'Wed', liquidity: 72 },
    { name: 'Thu', liquidity: 85 },
    { name: 'Fri', liquidity: 90 },
    { name: 'Sat', liquidity: 88 },
    { name: 'Sun', liquidity: 82 }
  ];

  const mockHeatmapData = [
    { label: 'Tech', value: 85 },
    { label: 'Finance', value: 72 },
    { label: 'Healthcare', value: 68 },
    { label: 'Retail', value: 55 },
    { label: 'Manufacturing', value: 48 }
  ];

  if (loading) return <div className="dashboard"><p>Loading...</p></div>;
  if (error) return <div className="dashboard"><p>Error: {error}</p></div>;

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="dashboard-subtitle">Real-time marketplace liquidity metrics</p>
      </div>

      <div className="dashboard-layout">
        <div className="dashboard-sidebar">
          <FilterPanel onFilterChange={setFilters} />
        </div>

        <div className="dashboard-main">
          <CompanyStats totalCompanies={150} activeListings={287} avgLiquidity={76} />

          <div className="cards-grid">
            <DashboardCard
              title="Total Liquidity"
              value="76.5%"
              subtitle="Current market health"
              trend={{ direction: 'up', value: '+5.2% from last week' }}
              icon="💧"
            />
            <DashboardCard
              title="Active Positions"
              value="2,847"
              subtitle="Open job listings"
              trend={{ direction: 'up', value: '+12% from last week' }}
              icon="📢"
            />
            <DashboardCard
              title="Market Participants"
              value="150"
              subtitle="Active companies"
              trend={{ direction: 'up', value: '+8% from last month' }}
              icon="🏢"
            />
            <DashboardCard
              title="Avg Fill Rate"
              value="68%"
              subtitle="Position fill rate"
              trend={{ direction: 'down', value: '-2.1% from last week' }}
              icon="📊"
            />
          </div>

          <LiquidityChart data={mockChartData} type="line" />
          <HeatMap data={mockHeatmapData} />
        </div>
      </div>
    </div>
  );
}
