// src/components/books/CategoryFilter.js
import React from 'react';
// import './CategoryFilter.css';

const CategoryFilter = ({ categories, onFilterChange }) => {
  return (
    <div className="category-filter">
      {categories.map(category => (
        <button key={category} onClick={() => onFilterChange(category)}>
          {category}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;