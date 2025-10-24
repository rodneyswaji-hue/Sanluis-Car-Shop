import React, { useState } from 'react';
import './Home.css';

function Home() {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <section className="home-section h-screen">
      <div className="home-content">
        <h1 className="home-title">Welcome to Sanluis Autoshop</h1>
        <p className="home-description">Buy & Sell Cars with Fast & Affordable Financing. Get access to trusted vehicles and smooth transactions every day.</p>
      </div>
      <div className="home-image-container">
        {!imageError ? (
          <img
            src="https://th.bing.com/th/id/OIP.zzwNOnOqju2ddUsNrE-yagHaE8?w=259&h=180&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3"
            alt="Sanluis Autoshop"
            className="home-image"
            onError={handleImageError}
          />
        ) : (
          <div className="home-image-placeholder">
            Image not available
          </div>
        )}
      </div>
    </section>
  );
}

export default Home;
