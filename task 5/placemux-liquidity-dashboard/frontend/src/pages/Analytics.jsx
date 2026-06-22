import React, { useState } from 'react';
import LiquidityChart from '../components/LiquidityChart';
import './Analytics.css';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('week');

  const analyticsData = [
    { name: 'Week 1', liquidity: 65, volume: 1200 },
    { name: 'Week 2', liquidity: 78, volume: 1900 },
    { name: 'Week 3', liquidity: 72, volume: 1600 },
    { name: 'Week 4', liquidity: 85, volume: 2100 }
  ];

  const marketSegments = [
    { segment: 'Tech', liquidity: 85, companies: 45, positions: 512 },
    { segment: 'Finance', liquidity: 72, companies: 32, positions: 287 },
    { segment: 'Healthcare', liquidity: 68, companies: 28, positions: 198 },
    { segment: 'Retail', liquidity: 55, companies: 22, positions: 145 },
    { segment: 'Manufacturing', liquidity: 48, companies: 18, positions: 89 }
  ];

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h1>Analytics & Insights</h1>
        <p className="analytics-subtitle">Deep dive into marketplace metrics</p>
      </div>

      <div className="time-range-selector">
        <button
          className={`range-btn ${timeRange === 'week' ? 'active' : ''}`}
          onClick={() => setTimeRange('week')}
        >
          Week
        </button>
        <button
          className={`range-btn ${timeRange === 'month' ? 'active' : ''}`}
          onClick={() => setTimeRange('month')}
        >
          Month
        </button>
        <button
          className={`range-btn ${timeRange === 'quarter' ? 'active' : ''}`}
          onClick={() => setTimeRange('quarter')}
        >
          Quarter
        </button>
        <button
          className={`range-btn ${timeRange === 'year' ? 'active' : ''}`}
          onClick={() => setTimeRange('year')}
        >
          Year
        </button>
      </div>

      <LiquidityChart data={analyticsData} type="line" />

      <div className="analytics-section">
        <h2>Market Segments Performance</h2>
        <div className="segments-table">
          <table>
            <thead>
              <tr>
                <th>Segment</th>
                <th>Liquidity</th>
                <th>Companies</th>
                <th>Positions</th>
                <th>Avg Fill Rate</th>
              </tr>
            </thead>
            <tbody>
              {marketSegments.map((seg, idx) => (
                <tr key={idx}>
                  <td className="segment-name">{seg.segment}</td>
                  <td>
                    <div className="liquidity-bar">
                      <div className="liquidity-fill" style={{ width: `${seg.liquidity}%` }}></div>
                      <span className="liquidity-text">{seg.liquidity}%</span>
                    </div>
                  </td>
                  <td>{seg.companies}</td>
                  <td>{seg.positions}</td>
                  <td className="fill-rate">{Math.round(seg.positions / (seg.companies * 10))}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="analytics-cards">
        <div className="analytics-card">
          <h3>Total Market Volume</h3>
          <p className="large-number">7,012</p>
          <p className="card-footnote">Active job positions</p>
        </div>
        <div className="analytics-card">
          <h3>Market Health Score</h3>
          <p className="large-number">76/100</p>
          <p className="card-footnote">Overall liquidity index</p>
        </div>
        <div className="analytics-card">
          <h3>Week-over-Week</h3>
          <p className="large-number">+12%</p>
          <p className="card-footnote">Growth in active listings</p>
        </div>
      </div>
    </div>
  );
}
