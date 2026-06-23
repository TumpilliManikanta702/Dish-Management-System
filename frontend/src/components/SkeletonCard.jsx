import React from 'react';
import './SkeletonCard.css';

/**
 * SkeletonCard Component
 * Provides a visual placeholder while data is being fetched.
 * Enhances perceived performance and UX (better than a spinner).
 */
const SkeletonCard = () => {
  return (
    <div className="dish-card skeleton-card">
      <div className="skeleton-image-container"></div>
      
      <div className="dish-content skeleton-content">
        <div className="dish-header-row">
          <div className="skeleton-title"></div>
          <div className="skeleton-id"></div>
        </div>
        
        <div className="skeleton-text"></div>
        
        <div className="skeleton-button"></div>
      </div>
    </div>
  );
};

export default SkeletonCard;
