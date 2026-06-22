import React from 'react';
import './HeatMap.css';

export default function HeatMap({ data }) {
  const generateHeatmapColor = (value) => {
    if (value > 80) return '#10b981';
    if (value > 60) return '#84cc16';
    if (value > 40) return '#eab308';
    if (value > 20) return '#f97316';
    return '#ef4444';
  };

  return (
    <div className="heatmap">
      <h3 className="heatmap-title">Market Liquidity Heatmap</h3>
      <div className="heatmap-container">
        {data && data.map((item, index) => (
          <div
            key={index}
            className="heatmap-cell"
            style={{ backgroundColor: generateHeatmapColor(item.value) }}
            title={`${item.label}: ${item.value}%`}
          >
            <span className="heatmap-label">{item.label}</span>
            <span className="heatmap-value">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
