import React, { useState } from 'react';
import { PlusCircle } from 'lucide-react';

const AddMovie = ({ onAdd }) => {
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: '',
    trailerLink: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newMovie.title || !newMovie.posterURL) return;
    onAdd({ ...newMovie, rating: parseFloat(newMovie.rating) || 0 });
    setNewMovie({ title: '', description: '', posterURL: '', rating: '', trailerLink: '' });
  };

  return (
    <form className="add-movie-form" onSubmit={handleSubmit}>
      <div className="full-width" style={{ marginBottom: '0.5rem' }}>
        <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle color="var(--accent)" /> Add New Movie
        </h2>
      </div>
      <div>
        <input
          type="text"
          className="filter-input"
          placeholder="Movie Title"
          value={newMovie.title}
          onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
          required
        />
      </div>
      <div>
        <input
          type="number"
          className="filter-input"
          placeholder="Rating (0-10)"
          min="0"
          max="10"
          step="0.1"
          value={newMovie.rating}
          onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
        />
      </div>
      <div className="full-width">
        <input
          type="url"
          className="filter-input"
          placeholder="Poster Image URL"
          value={newMovie.posterURL}
          onChange={(e) => setNewMovie({ ...newMovie, posterURL: e.target.value })}
          required
        />
      </div>
      <div className="full-width">
        <input
          type="url"
          className="filter-input"
          placeholder="Trailer Embed Link (e.g., https://www.youtube.com/embed/dQw4w9WgXcQ)"
          value={newMovie.trailerLink}
          onChange={(e) => setNewMovie({ ...newMovie, trailerLink: e.target.value })}
        />
      </div>
      <div className="full-width">
        <textarea
          className="filter-input"
          placeholder="Description"
          rows="3"
          value={newMovie.description}
          onChange={(e) => setNewMovie({ ...newMovie, description: e.target.value })}
          style={{ resize: 'vertical' }}
        />
      </div>
      <div className="full-width">
        <button type="submit" className="btn-primary" style={{ width: '100%' }}>
          Add Movie to Collection
        </button>
      </div>
    </form>
  );
};

export default AddMovie;
