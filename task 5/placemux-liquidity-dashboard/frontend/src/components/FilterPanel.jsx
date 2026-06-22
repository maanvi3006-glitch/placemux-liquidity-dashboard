import React, { useState } from 'react';
import './FilterPanel.css';

export default function FilterPanel({ onFilterChange }) {
  const [filters, setFilters] = useState({
    dateRange: 'week',
    market: 'all',
    liquidity: 'all'
  });

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <div className="filter-panel">
      <h3 className="filter-title">Filters</h3>
      <div className="filter-group">
        <label className="filter-label">Date Range</label>
        <select value={filters.dateRange} onChange={(e) => handleChange('dateRange', e.target.value)}>
          <option value="day">Last Day</option>
          <option value="week">Last Week</option>
          <option value="month">Last Month</option>
          <option value="year">Last Year</option>
        </select>
      </div>
      <div className="filter-group">
        <label className="filter-label">Market</label>
        <select value={filters.market} onChange={(e) => handleChange('market', e.target.value)}>
          <option value="all">All Markets</option>
          <option value="tech">Tech</option>
          <option value="finance">Finance</option>
          <option value="healthcare">Healthcare</option>
        </select>
      </div>
      <div className="filter-group">
        <label className="filter-label">Liquidity Level</label>
        <select value={filters.liquidity} onChange={(e) => handleChange('liquidity', e.target.value)}>
          <option value="all">All Levels</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>
    </div>
  );
}
