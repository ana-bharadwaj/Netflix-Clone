import React, { useState } from 'react'
import './Login.css'
import logo from '../../assets/logo.png'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const [signState, setSignState] = useState('Sign In');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

 const handleAuth = async (e) => {
    e.preventDefault();
    const endpoint = signState === 'Sign In' ? 'login' : 'signup';

    try {
        const response = await axios.post(`http://localhost:8080/api/auth/${endpoint}`, {
            name: name,
            email: email,
            password: password
        });

        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            navigate('/');
        } else {
            alert(response.data.error);
        }
    } catch (err) {
        alert('Something went wrong. Is your Java server running?');
        console.error(err);
    }
};

  return (
    <div className="login">
      <img src={logo} className='login-logo' alt=''/>
      <div className="login-form">
        <h1>{signState}</h1>
        <form onSubmit={handleAuth}>
          {signState === 'Sign Up' 
            ? <input type="text" placeholder='Your Name' value={name} onChange={(e) => setName(e.target.value)}/> 
            : <></>}
          <input type="email" placeholder='Email' value={email} onChange={(e) => setEmail(e.target.value)}/>
          <input type="password" placeholder='Password' value={password} onChange={(e) => setPassword(e.target.value)}/>
          <button type="submit">{signState}</button>
          <div className='form-help'>
            <div className='remember'>
              <input type="checkbox"/>
              <label htmlFor="">Remember me</label>
            </div>
            <p>Need help?</p>
          </div>
        </form>
        <div className='form-switch'>
          {signState === 'Sign In' ? 
            <p>New to Netflix? <span onClick={() => setSignState('Sign Up')}>Sign Up Now</span></p> : 
            <p>Already have an account? <span onClick={() => setSignState('Sign In')}>Sign In</span></p>}
        </div>
      </div>
    </div>
  )
}

export default Login