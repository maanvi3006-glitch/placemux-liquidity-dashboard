import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <Link to="/" className="sidebar-link">
          <span className="icon">📊</span>
          Dashboard
        </Link>
        <Link to="/company-portal" className="sidebar-link">
          <span className="icon">🏢</span>
          Company Portal
        </Link>
        <Link to="/analytics" className="sidebar-link">
          <span className="icon">📈</span>
          Analytics
        </Link>
      </nav>
    </aside>
  );
}
