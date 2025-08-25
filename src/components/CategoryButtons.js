import React from 'react';
import './CategoryButtons.css';

const categories = [
  { key: 'general', label: '🗞 General' },
  { key: 'business', label: '💼 Business' },
  { key: 'entertainment', label: '🎭 Entertainment' },
  { key: 'health', label: '🩺 Health' },
  { key: 'science', label: '🔬 Science' },
  { key: 'sports', label: '⚽ Sports' },
  { key: 'technology', label: '💻 Technology' }
];

function CategoryButtons({ onCategoryChange }) {
  return (
    <div className="category-buttons">
      {categories.map(cat => (
        <button key={cat.key} onClick={() => onCategoryChange(cat.key)}>
          {cat.label}
        </button>
      ))}
    </div>
  );
}

export default CategoryButtons;
