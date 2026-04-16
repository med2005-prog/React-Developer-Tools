import React from 'react';
import { Search, Star } from 'lucide-react';

const Filter = ({ filterTitle, setFilterTitle, filterRating, setFilterRating }) => {
  return (
    <div className="filter-container">
      <div className="filter-group">
        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
          Search by Title
        </label>
        <div style={{ position: 'relative' }}>
          <Search 
            size={18} 
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
          />
          <input
            type="text"
            className="filter-input"
            style={{ paddingLeft: '40px' }}
            placeholder="Type to search..."
            value={filterTitle}
            onChange={(e) => setFilterTitle(e.target.value)}
          />
        </div>
      </div>
      <div className="filter-group">
        <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
          Minimum Rating
        </label>
        <div style={{ position: 'relative' }}>
          <Star 
            size={18} 
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--rating-gold)' }} 
          />
          <input
            type="number"
            className="filter-input"
            style={{ paddingLeft: '40px' }}
            placeholder="Min Rating (0-10)"
            min="0"
            max="10"
            step="0.1"
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Filter;
