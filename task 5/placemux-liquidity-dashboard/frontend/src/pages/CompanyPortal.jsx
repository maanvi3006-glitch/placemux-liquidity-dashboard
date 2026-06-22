import React, { useState } from 'react';
import JobSupplyCard from '../components/JobSupplyCard';
import './CompanyPortal.css';

export default function CompanyPortal() {
  const [companies, setCompanies] = useState([
    { id: 1, name: 'Tech Corp', totalJobs: 45, openPositions: 12, filledPositions: 33 },
    { id: 2, name: 'Finance Inc', totalJobs: 28, openPositions: 8, filledPositions: 20 },
    { id: 3, name: 'Health Solutions', totalJobs: 35, openPositions: 15, filledPositions: 20 }
  ]);

  return (
    <div className="company-portal">
      <div className="portal-header">
        <h1>Company Portal</h1>
        <p className="portal-subtitle">Manage job listings and view supply analytics</p>
        <button className="btn-primary">Add New Company</button>
      </div>

      <div className="companies-list">
        {companies.map((company) => (
          <JobSupplyCard
            key={company.id}
            title={company.name}
            totalJobs={company.totalJobs}
            openPositions={company.openPositions}
            filledPositions={company.filledPositions}
            companies={1}
          />
        ))}
      </div>

      <div className="portal-section">
        <h2>Company Management</h2>
        <div className="management-table">
          <table>
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Total Listings</th>
                <th>Open Positions</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company) => (
                <tr key={company.id}>
                  <td>{company.name}</td>
                  <td>{company.totalJobs}</td>
                  <td>{company.openPositions}</td>
                  <td>
                    <button className="btn-small">Edit</button>
                    <button className="btn-small btn-danger">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
