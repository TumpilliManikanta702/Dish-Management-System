import React from 'react';
import './StatisticsCards.css';

/**
 * StatisticsCards Component
 * Displays key metrics derived from the current dish state.
 * Important for a dashboard to give an at-a-glance summary.
 */
const StatisticsCards = ({ total, published, draft }) => {
  return (
    <div className="stats-container">
      <div className="stat-card">
        <div className="stat-icon total-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
        </div>
        <div className="stat-details">
          <p className="stat-label">Total Dishes</p>
          <h2 className="stat-value">{total}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon published-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
        </div>
        <div className="stat-details">
          <p className="stat-label">Published</p>
          <h2 className="stat-value">{published}</h2>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon draft-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle><line x1="1" y1="1" x2="23" y2="23"></line></svg>
        </div>
        <div className="stat-details">
          <p className="stat-label">Drafts</p>
          <h2 className="stat-value">{draft}</h2>
        </div>
      </div>
    </div>
  );
};

export default StatisticsCards;
