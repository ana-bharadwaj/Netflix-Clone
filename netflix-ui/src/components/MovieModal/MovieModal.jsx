import React, { useEffect, useState } from 'react'
import './MovieModal.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const MovieModal = ({ movie, onClose }) => {

  const [inWatchlist, setInWatchlist] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMmM0NzcyMTUzZDFhMzFmNDc2MTkzY2JhZWE3N2EzMSIsIm5iZiI6MTc3MTQ1NTk0MC44NzgsInN1YiI6IjY5OTY0NWM0NjlmMGQwOTcxMjNjOGVjZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VMCeSAT9ldwjuvNsnwk9ZpMdiYJgMrdRjUDMJE2PSmY'
    }
  };

  useEffect(() => {
    checkWatchlist();
  }, [movie]);

  const checkWatchlist = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:8080/api/watchlist/all', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInWatchlist(res.data.includes(movie.id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleWatchlist = async () => {
    const token = localStorage.getItem('token');
    const config = {
      headers: { Authorization: `Bearer ${token}` }
    };

    try {
      if (inWatchlist) {
        await axios.delete('http://localhost:8080/api/watchlist/remove',
          { ...config, data: { movieId: movie.id } }
        );
        setInWatchlist(false);
        setMessage('Removed from My List');
      } else {
        await axios.post('http://localhost:8080/api/watchlist/add',
          { movieId: movie.id },
          config
        );
        setInWatchlist(true);
        setMessage('Added to My List!');
      }
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePlayTrailer = () => {
    onClose(); // Close the modal first
    navigate(`/player/${movie.id}`); // Then go to Player
  };

  return (
    <div className='modal-overlay' onClick={onClose}>
      <div className='modal-content' onClick={e => e.stopPropagation()}>
        <button className='modal-close' onClick={onClose}>✕</button>

        <div className='modal-banner'>
          <img
            src={`https://image.tmdb.org/t/p/w780${movie.backdrop_path || movie.poster_path}`}
            alt={movie.title}
          />
          <div className='modal-banner-overlay'>
            <h1>{movie.title}</h1>
            <div className='modal-buttons'>

              {/* Now goes to Player.jsx instead of YouTube */}
              <button
                className='modal-btn play'
                onClick={handlePlayTrailer}
              >
                ▶ Play Trailer
              </button>

              <button
                className={`modal-btn ${inWatchlist ? 'remove' : 'add'}`}
                onClick={handleWatchlist}
              >
                {inWatchlist ? '✓ In My List' : '+ My List'}
              </button>
            </div>
            {message && <p className='modal-message'>{message}</p>}
          </div>
        </div>

        <div className='modal-info'>
          <div className='modal-meta'>
            <span className='modal-rating'>⭐ {movie.vote_average?.toFixed(1)}</span>
            <span>{movie.release_date?.slice(0, 4)}</span>
          </div>
          <p className='modal-overview'>{movie.overview}</p>
        </div>

      </div>
    </div>
  )
}

export default MovieModal