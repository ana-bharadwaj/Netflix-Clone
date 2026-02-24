import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'

const Player = () => {

  const [apiData, setApiData] = useState({
    name: "",
    key: "",
    published_at: "",
    type: ""
  });

  const { id } = useParams();
  const navigate = useNavigate();

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJjMmM0NzcyMTUzZDFhMzFmNDc2MTkzY2JhZWE3N2EzMSIsIm5iZiI6MTc3MTQ1NTk0MC44NzgsInN1YiI6IjY5OTY0NWM0NjlmMGQwOTcxMjNjOGVjZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.VMCeSAT9ldwjuvNsnwk9ZpMdiYJgMrdRjUDMJE2PSmY'
    }
  };

  useEffect(() => {

    if (!id) return;

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => {
        if (res.results && res.results.length > 0) {
          setApiData(res.results[0]);
        }
      })
      .catch(err => console.error(err));

  }, [id]);

  return (
    <div className='player'>

      <img
        src={back_arrow_icon}
        alt=''
        className='back-arrow'
        onClick={() => navigate(-1)}
      />

      {apiData.key && (
        <iframe
          width='90%'
          height='90%'
          src={`https://www.youtube.com/embed/${apiData.key}`}
          title='Trailer'
          frameBorder='0'
          allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
          allowFullScreen
        ></iframe>
      )}

      <div className='player-info'>
        <p>{apiData.published_at?.slice(0,10)}</p>
        <p>{apiData.name}</p>
        <p>{apiData.type}</p>
      </div>

    </div>
  )
}

export default Player