import React from 'react';
import './DishCard.css';

const DishCard = ({ dish, onToggle }) => {
  return (
    <div className="dish-card">
      <div className="dish-image-container">
        <img src={dish.imageUrl} alt={dish.dishName} className="dish-image" />
        <div className={`status-badge ${dish.isPublished ? 'published' : 'unpublished'}`}>
          {dish.isPublished ? 'Published' : 'Draft'}
        </div>
      </div>
      
      <div className="dish-content">
        <div className="dish-header-row">
          <h3 className="dish-name">{dish.dishName}</h3>
          <span className="dish-id">#{dish.dishId}</span>
        </div>
        
        <p className="dish-status-text">
          <span className={`status-dot ${dish.isPublished ? 'published' : 'unpublished'}`}></span>
          {dish.isPublished ? 'Currently live on menu' : 'Hidden from customers'}
        </p>

        <button 
          className={`toggle-btn ${dish.isPublished ? 'btn-unpublish' : 'btn-publish'}`}
          onClick={() => onToggle(dish.dishId)}
        >
          {dish.isPublished ? (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>
              Unpublish Dish
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
              Publish Dish
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default DishCard;
