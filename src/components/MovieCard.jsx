import React from 'react';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  const { title, description, posterURL, rating } = movie;
  
  return (
    <Link to={`/movie/${encodeURIComponent(title)}`} className="movie-card">
      <img src={posterURL} alt={title} className="movie-poster" />
      <div className="movie-info">
        <h3 className="movie-title">{title}</h3>
        <p className="movie-desc">{description}</p>
        <div className="movie-rating">
          <Star size={18} fill="var(--rating-gold)" stroke="var(--rating-gold)" />
          <span>{rating} / 10</span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
