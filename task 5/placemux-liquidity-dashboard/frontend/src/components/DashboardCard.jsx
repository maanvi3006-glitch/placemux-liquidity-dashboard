import React from 'react';
import './DashboardCard.css';

export default function DashboardCard({ title, value, subtitle, trend, icon }) {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <h3 className="card-title">{title}</h3>
        {icon && <span className="card-icon">{icon}</span>}
      </div>
      <div className="card-content">
        <div className="card-value">{value}</div>
        {subtitle && <p className="card-subtitle">{subtitle}</p>}
        {trend && (
          <div className={`card-trend ${trend.direction}`}>
            {trend.direction === 'up' ? '📈' : '📉'} {trend.value}
          </div>
        )}
      </div>
    </div>
  );
}
