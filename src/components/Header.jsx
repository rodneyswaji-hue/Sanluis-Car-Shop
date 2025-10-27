Header.jsx


import React from 'react';
import { Link } from 'react-router-dom';

function Header({ isLoggedIn, user, onLoginClick, onSignupClick, onLogout, onSellCarClick }) {
  return (
    <header style={{ backgroundColor: '#FFC107', color: 'black', padding: '15px 60px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold' }}>Sanluis AutoShop</h1>
        <nav style={{ display: 'flex', alignItems: 'center' }}>
          <ul style={{ display: 'flex', listStyle: 'none', gap: '20px', margin: 0, padding: 0, alignItems: 'center' }}>
            <li><Link to="/" style={{ textDecoration: 'none', color: 'black', fontWeight: 'bold' }}>Home</Link></li>
            <li><Link to="/browse" style={{ textDecoration: 'none', color: 'black', fontWeight: 'bold' }}>Cars</Link></li>
            <li><button onClick={onSellCarClick} style={{ background: 'none', border: 'none', color: 'black', fontWeight: 'bold', cursor: 'pointer' }}>Sell a Car</button></li>
            <li><Link to="/about" style={{ textDecoration: 'none', color: 'black', fontWeight: 'bold' }}>About</Link></li>
            <li><Link to="/contact" style={{ textDecoration: 'none', color: 'black', fontWeight: 'bold' }}>Contact Us</Link></li>
            {isLoggedIn ? (
              <>
                <li><span style={{ color: 'black', fontWeight: 'bold' }}>Welcome, {user?.name}!</span></li>
                <li>
                  <button
                    onClick={onLogout}
                    style={{ backgroundColor: 'black', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Log Out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/login" style={{ textDecoration: 'none' }}>
                    <button
                      style={{ backgroundColor: 'black', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Log in
                    </button>
                  </Link>
                </li>
                <li>
                  <Link to="/signup" style={{ textDecoration: 'none' }}>
                    <button
                      style={{ backgroundColor: 'black', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' }}
                    >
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