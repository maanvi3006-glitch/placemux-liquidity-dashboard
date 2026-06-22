import React from 'react';
import './CompanyStats.css';

export default function CompanyStats({ totalCompanies, activeListings, avgLiquidity }) {
  return (
    <div className="company-stats">
      <h3 className="stats-title">Market Overview</h3>
      <div className="stats-grid">
        <div className="stat-box">
          <span className="stat-icon">🏢</span>
          <span className="stat-label">Companies</span>
          <span className="stat-number">{totalCompanies}</span>
        </div>
        <div className="stat-box">
          <span className="stat-icon">📢</span>
          <span className="stat-label">Active Listings</span>
          <span className="stat-number">{activeListings}</span>
        </div>
        <div className="stat-box">
          <span className="stat-icon">💧</span>
          <span className="stat-label">Avg Liquidity</span>
          <span className="stat-number">{avgLiquidity}%</span>
        </div>
      </div>
    </div>
  );
}
