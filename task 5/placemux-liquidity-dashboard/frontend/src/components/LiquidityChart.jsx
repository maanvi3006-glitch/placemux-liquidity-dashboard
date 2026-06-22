import React from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './LiquidityChart.css';

export default function LiquidityChart({ data, type = 'line' }) {
  const chartProps = {
    width: 600,
    height: 300,
    data: data || [],
    margin: { top: 5, right: 30, left: 0, bottom: 5 }
  };

  return (
    <div className="liquidity-chart">
      <h3 className="chart-title">Liquidity Trend</h3>
      <ResponsiveContainer width="100%" height={400}>
        {type === 'line' ? (
          <LineChart {...chartProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="liquidity" stroke="#1e3a8a" />
          </LineChart>
        ) : (
          <BarChart {...chartProps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="liquidity" fill="#1e3a8a" />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
