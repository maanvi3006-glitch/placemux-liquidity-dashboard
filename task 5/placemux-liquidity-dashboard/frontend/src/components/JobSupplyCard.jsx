import React from 'react';
import './JobSupplyCard.css';

export default function JobSupplyCard({ title, totalJobs, openPositions, filledPositions, companies }) {
  return (
    <div className="job-supply-card">
      <div className="job-card-header">
        <h3 className="job-card-title">{title}</h3>
        <span className="job-badge">{companies} Companies</span>
      </div>
      <div className="job-stats">
        <div className="job-stat">
          <span className="job-stat-label">Total Jobs</span>
          <span className="job-stat-value">{totalJobs}</span>
        </div>
        <div className="job-stat">
          <span className="job-stat-label">Open</span>
          <span className="job-stat-value open">{openPositions}</span>
        </div>
        <div className="job-stat">
          <span className="job-stat-label">Filled</span>
          <span className="job-stat-value filled">{filledPositions}</span>
        </div>
      </div>
    </div>
  );
}
