import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import MovieModal from '../MovieModal/MovieModal'

const TitleCards = ({title, category}) => {
  const [apiData, setApiData] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const cardsRef = useRef(null);

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMmM0NzcyMTUzZDFhMzFmNDc2MTkzY2JhZWE3N2EzMSIsIm5iZiI6MTc3MTQ1NTk0MC44NzgsInN1YiI6IjY5OTY0NWM0NjlmMGQwOTcxMjNjOGVjZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VMCeSAT9ldwjuvNsnwk9ZpMdiYJgMrdRjUDMJE2PSmY'
    }
  };

  const handleWheel = (event) => {
    event.preventDefault();
    cardsRef.current.scrollLeft += event.deltaY;
  };

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${category ? category : "now_playing"}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApiData(res.results))
      .catch(err => console.error(err));

    const ref = cardsRef.current;
    if (!ref) return;
    ref.addEventListener('wheel', handleWheel);
    return () => ref.removeEventListener('wheel', handleWheel);
  }, []);

  return (
    <div className="title-cards">
      <h2>{title ? title : "Popular on Netflix"}</h2>

      <div className="cards-list" ref={cardsRef}>
        {apiData.map((card, index) => (
          <div
            className="card"
            key={index}
            onClick={() => setSelectedMovie(card)}
          >
            <img
              src={'https://image.tmdb.org/t/p/w500' + card.backdrop_path}
              alt=""
            />
            <p>{card.original_title}</p>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
};

export default TitleCards;