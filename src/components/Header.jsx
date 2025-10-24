import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header({ isLoggedIn, user, onLogout, onSellCarClick }) {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="header-title">Sanluis AutoShop</h1>
        <nav className="header-nav">
          <ul className="header-nav-list">
            <li><Link to="/" className="header-nav-link">Home</Link></li>
            <li><Link to="/browse" className="header-nav-link">Cars</Link></li>
            <li><button onClick={onSellCarClick} className="header-sell-button">Sell a Car</button></li>
            <li><Link to="/about" className="header-nav-link">About</Link></li>
            <li><Link to="/contact" className="header-nav-link">Contact Us</Link></li>
            {isLoggedIn ? (
              <>
                <li><span className="header-user-info">Welcome, {user?.name}!</span></li>
                <li>
                  <button
                    onClick={onLogout}
                    className="header-logout-button"
                  >
                    Log Out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" className="header-nav-link">
                    <button className="header-login-button">
                      Log in
                    </button>
                  </Link>
                </li>
                <li>
                  <Link to="/signup" className="header-nav-link">
                    <button className="header-signup-button">
                      Sign Up
                    </button>
                  </Link>
                </li>
              </>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
