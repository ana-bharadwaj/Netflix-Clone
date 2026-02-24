import React, { useEffect, useState } from 'react'
import './SearchPage.css'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMmM0NzcyMTUzZDFhMzFmNDc2MTkzY2JhZWE3N2EzMSIsIm5iZiI6MTc3MTQ1NTk0MC44NzgsInN1YiI6IjY5OTY0NWM0NjlmMGQwOTcxMjNjOGVjZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VMCeSAT9ldwjuvNsnwk9ZpMdiYJgMrdRjUDMJE2PSmY'
    }
  };

  useEffect(() => {
    if (query) {
      fetchResults();
    }
  }, [query]);

  const fetchResults = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?query=${query}&language=en-US`,
        options
      );
      const data = await res.json();
      setResults(data.results);
    } catch (err) {
      console.error('Search failed', err);
    }
    setLoading(false);
  };

  return (
    <div className='search-page'>
      <Navbar />
      <div className='search-results'>
        <h2>Results for "{query}"</h2>
        {loading ? (
          <p>Loading...</p>
        ) : results.length === 0 ? (
          <p>No results found for "{query}"</p>
        ) : (
          <div className='results-grid'>
            {results.map(movie => (
              movie.poster_path && (
                <div
                  key={movie.id}
                  className='result-card'
                  onClick={() => navigate(`/player/${movie.id}`)}
                >
                  <img
                    src={`https://image.tmdb.org/t/p/w300${movie.poster_path}`}
                    alt={movie.title}
                  />
                  <p>{movie.title}</p>
                </div>
              )
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchPage