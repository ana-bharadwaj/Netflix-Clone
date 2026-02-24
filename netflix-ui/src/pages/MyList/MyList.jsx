import React, { useEffect, useState } from 'react'
import './MyList.css'
import Navbar from '../../components/Navbar/Navbar'
import MovieModal from '../../components/MovieModal/MovieModal'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const MyList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const navigate = useNavigate();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMmM0NzcyMTUzZDFhMzFmNDc2MTkzY2JhZWE3N2EzMSIsIm5iZiI6MTc3MTQ1NTk0MC44NzgsInN1YiI6IjY5OTY0NWM0NjlmMGQwOTcxMjNjOGVjZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VMCeSAT9ldwjuvNsnwk9ZpMdiYJgMrdRjUDMJE2PSmY'
    }
  };

  useEffect(() => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }
    fetchWatchlist();
  }, []);

  const fetchWatchlist = async () => {
    setLoading(true);
    try {
      // Step 1: Get movie IDs from your Java backend
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/watchlist/all', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const movieIds = res.data; // e.g. [123, 456, 789]

      if (movieIds.length === 0) {
        setMovies([]);
        setLoading(false);
        return;
      }

      // Step 2: Fetch each movie's details from TMDB
      const movieDetails = await Promise.all(
        movieIds.map(id =>
          fetch(`https://api.themoviedb.org/3/movie/${id}?language=en-US`, options)
            .then(res => res.json())
        )
      );

      setMovies(movieDetails);
    } catch (err) {
      console.error('Failed to fetch watchlist', err);
    }
    setLoading(false);
  };

  const handleRemove = async (movieId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete('http://localhost:8080/api/watchlist/remove', {
        headers: { Authorization: `Bearer ${token}` },
        data: { movieId: movieId }
      });
      // Remove from UI instantly without refetching
      setMovies(prev => prev.filter(m => m.id !== movieId));
    } catch (err) {
      console.error('Failed to remove', err);
    }
  };

  return (
    <div className='mylist-page'>
      <Navbar />
      <div className='mylist-content'>
        <h1>My List</h1>

        {loading ? (
          <p className='mylist-status'>Loading your list...</p>
        ) : movies.length === 0 ? (
          <p className='mylist-status'>
            You haven't added anything yet. Browse movies and click + My List!
          </p>
        ) : (
          <div className='mylist-grid'>
            {movies.map(movie => (
              <div key={movie.id} className='mylist-card'>
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path || movie.poster_path}`}
                  alt={movie.title}
                  onClick={() => setSelectedMovie(movie)}
                />
                <div className='mylist-card-info'>
                  <p>{movie.title}</p>
                  <div className='mylist-card-buttons'>
                    <button
                      className='mylist-play'
                      onClick={() => navigate(`/player/${movie.id}`)}
                    >
                      ▶ Play
                    </button>
                    <button
                      className='mylist-remove'
                      onClick={() => handleRemove(movie.id)}
                    >
                      ✕ Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => {
            setSelectedMovie(null);
            fetchWatchlist(); // Refresh list if they remove from modal
          }}
        />
      )}
    </div>
  )
}

export default MyList