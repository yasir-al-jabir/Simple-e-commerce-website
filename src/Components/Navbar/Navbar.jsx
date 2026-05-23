import React, { /*useRef*/ } from 'react'
import './Navbar.css';

import { useNavigate } from 'react-router-dom';
import { FaSearch, FaHeartbeat, FaUser, FaBook, FaBell, } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";

const Navbar = () => {
  const navigate = useNavigate();
  // const navRef= useRef();
  // const showNavbar= () => {
  //     navRef.current.classList.toggle("login-form");
  // }
  return (
    <div>
      <header className='header'>
        <div className='header_1'>
          <a href="\" className='logo'><FaBook />Bookly</a>
          <form className='search-form'>
            <input type="search" id='search-box' placeholder='Search here..' />
            <label htmlFor=""><FaSearch /></label>
          </form>
          <div className='icons'>
            <div id='search-btn'></div>
            <a href="/#"><FaHeartbeat style={{ color: '#e0442c' }}/></a>
            <a href="/cart"><FaCartShopping style={{ color: '#000000' }}/></a>
            <a href="/#"><FaBell style={{ color: '#d6d60a' }}/></a>
            <div id="login-btn" className='user-btn' onClick={() => navigate('/login')}><FaUser /></div>
            
            {/* <div className="auth-buttons">
              <button onClick={() => navigate('/login')} className="login-button">
                Login
              </button>
            </div> */}
          </div>
        </div>

        <div className="header_2">
          <div className="navbar">
            <a href="/home">Home</a>
            <a href="/Store">Store</a>
            <a href="/Blogs">Blogs</a>
            <a href="/reviews">Reviews</a>
            <a href="/About">About</a>
          </div>

        </div>

      </header>

    
      {/* <div className="login-form-container" ref={navRef}>
            <div id="close-login-btn" onClick={showNavbar}><FaTimes/></div>
            <form action="#">
                <h3>Sign in</h3>
                <span>Email</span>
                <input type="Email" className='box' placeholder='Enter your email'/>
                <span>Password</span>
                <input type="Password" className='box' placeholder='Enter your password'/>
                <div className="check-box">
                  <input type="checkbox" id="Remember-me" />
                  <label htmlFor="">Remember me</label>
                </div>
                <input type="submit" value="Sign in" className='btn'/>
                <p>Forgot password?<a href="/#">Click here</a></p>
                <p>Don't have an account? <a href="/#">Create new account</a></p>
            </form>
        </div> */}
        
    </div>
  )
}

export default Navbar;