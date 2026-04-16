import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';

const MovieDetails = ({ movies }) => {
  const { title } = useParams();
  const movie = movies.find(m => m.title === decodeURIComponent(title));

  if (!movie) {
    return (
      <div className="movie-details" style={{ textAlign: 'center' }}>
        <h2 className="details-title">Movie Not Found</h2>
        <Link to="/" className="btn-secondary">
          <ArrowLeft size={18} style={{ marginRight: '8px' }} />
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="movie-details">
      <Link to="/" className="btn-secondary">
        <ArrowLeft size={18} style={{ marginRight: '8px' }} />
        Back to Home
      </Link>

      <div className="details-info">
        <h1 className="details-title">{movie.title}</h1>
        <div className="movie-rating" style={{ marginBottom: '1.5rem', fontSize: '1.2rem' }}>
          <Star size={24} fill="var(--rating-gold)" stroke="var(--rating-gold)" />
          <span>{movie.rating} / 10</span>
        </div>
        <p className="details-desc">{movie.description}</p>
      </div>

      {movie.trailerLink ? (
        <div className="trailer-container">
          <iframe
            src={movie.trailerLink}
            title={`${movie.title} Trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      ) : (
        <div style={{ padding: '3rem', textAlign: 'center', background: 'var(--bg-tertiary)', borderRadius: '16px' }}>
          <p style={{ color: 'var(--text-secondary)' }}>No trailer available for this movie.</p>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
