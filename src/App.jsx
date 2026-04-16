import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MovieList from './components/MovieList';
import Filter from './components/Filter';
import AddMovie from './components/AddMovie';
import MovieDetails from './components/MovieDetails';
import './index.css';

const App = () => {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
      posterURL: "https://image.tmdb.org/t/p/original/oYuLEt6vSrn21vC0p9Ibi1lz6S8.jpg",
      rating: 8.8,
      trailerLink: "https://www.youtube.com/embed/YoHD9XEInc0"
    },
    {
      title: "Interstellar",
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      posterURL: "https://image.tmdb.org/t/p/original/gEU2QniE6EwfVDxCzs25vubp2Nv.jpg",
      rating: 8.6,
      trailerLink: "https://www.youtube.com/embed/zSWdZVtXT7E"
    },
    {
      title: "The Dark Knight",
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
      posterURL: "https://image.tmdb.org/t/p/original/qJ2tW6WMUDr9p1vmsZGbK2Sxyz6.jpg",
      rating: 9.0,
      trailerLink: "https://www.youtube.com/embed/EXeTwQWrcwY"
    },
    {
      title: "Pulp Fiction",
      description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
      posterURL: "https://image.tmdb.org/t/p/original/d5iIl9h9btztp9kdccUv09CunUc.jpg",
      rating: 8.9,
      trailerLink: "https://www.youtube.com/embed/s7EdQ4FqbhY"
    }
  ]);

  const [filterTitle, setFilterTitle] = useState('');
  const [filterRating, setFilterRating] = useState('');

  const addMovie = (newMovie) => {
    setMovies([...movies, newMovie]);
  };

  const filteredMovies = movies.filter(movie => {
    return (
      movie.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      (filterRating === '' || movie.rating >= parseFloat(filterRating))
    );
  });

  return (
    <Router>
      <div className="app-container">
        <header>
          <h1>CineWave</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Your Personal Movie Collection</p>
        </header>

        <Routes>
          <Route path="/" element={
            <>
              <Filter 
                filterTitle={filterTitle} 
                setFilterTitle={setFilterTitle} 
                filterRating={filterRating} 
                setFilterRating={setFilterRating} 
              />

              <AddMovie onAdd={addMovie} />

              <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h2 style={{ fontSize: '1.8rem' }}>Discover Movies</h2>
                  <span style={{ color: 'var(--text-secondary)' }}>{filteredMovies.length} results found</span>
                </div>
                <MovieList movies={filteredMovies} />
              </section>
            </>
          } />
          
          <Route path="/movie/:title" element={<MovieDetails movies={movies} />} />
        </Routes>

        <footer style={{ marginTop: '5rem', textAlign: 'center', padding: '2rem', borderTop: '1px solid var(--glass-border)', color: 'var(--text-secondary)' }}>
          <p>© 2026 CineWave App. Built with React Router and Hooks.</p>
        </footer>
      </div>
    </Router>
  );
};

export default App;
