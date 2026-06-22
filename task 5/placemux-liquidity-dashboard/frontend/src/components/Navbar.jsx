import React from 'react';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h1 className="navbar-logo">PlaceMux</h1>
        <span className="navbar-subtitle">Liquidity Dashboard</span>
      </div>
      <div className="navbar-right">
        <button className="navbar-btn">Profile</button>
        <button className="navbar-btn">Logout</button>
      </div>
    </nav>
  );
}
