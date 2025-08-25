import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="app-header">
      <Link to = "/" className="logo">ChatBot</Link>
      <nav>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/signup">SignUp</NavLink>
      </nav>
    </header>
  );
}

export default Header;