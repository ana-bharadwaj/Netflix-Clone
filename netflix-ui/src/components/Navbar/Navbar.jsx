import React from 'react'
import './Navbar.css'
import logo from "../../assets/logo.png"
import search_icon from "../../assets/search_icon.svg"
import bell_icon from "../../assets/bell_icon.svg"
import profile_icon from "../../assets/profile_img.png"
import caret_icon from "../../assets/caret_icon.svg"
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

const Navbar = () => {
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const handleSignOut = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="navbar">
      <div className='navbar-left'>
        <img src={logo} alt="" className="logo"/>
        <ul>
          <li onClick={() => navigate('/')} style={{cursor: 'pointer'}}>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li onClick={() => navigate('/mylist')} style={{cursor: 'pointer'}}>My List</li>
  
        </ul>
      </div>
      <div className='navbar-right'>
        <div className={`search-bar ${searchOpen ? 'open' : ''}`}>
          <img
            src={search_icon}
            alt=""
            className='icons'
            onClick={() => setSearchOpen(!searchOpen)}
          />
          {searchOpen && (
            <input
              type="text"
              placeholder='Search movies...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
              autoFocus
            />
          )}
        </div>
        <p>Children</p>
        <img src={bell_icon} alt="" className='icons' />
        <div className='navbar-profile'>
          <img src={profile_icon} alt="" className='profile' />
          <img src={caret_icon} alt="" className='caret' />
          <div className='dropdown'>
            <p onClick={handleSignOut}>Sign out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar