import React from 'react';
import DishCard from './DishCard';
import './DishList.css';

const DishList = ({ dishes, onToggle }) => {
  if (!dishes || dishes.length === 0) {
    return <div className="empty-state">No dishes found.</div>;
  }

  return (
    <div className="dish-grid">
      {dishes.map((dish) => (
        <DishCard 
          key={dish.dishId} 
          dish={dish} 
          onToggle={onToggle} 
        />
      ))}
    </div>
  );
};

export default DishList;
