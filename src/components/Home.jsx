import React, { useState } from 'react';

function Home() {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <section style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '100px 120px', background: 'linear-gradient(90deg, #FFF8E1 0%, #FFE082 100%)' }}>
      <div style={{ maxWidth: '45%' }}>
        <h1 style={{ fontSize: '42px', fontWeight: '700', marginBottom: '20px', color: '#111' }}>Welcome to Sanluis Autoshop</h1>
        <p style={{ fontSize: '18px', color: '#333', lineHeight: '1.6' }}>Buy & Sell Cars with Fast & Affordable Financing. Get access to trusted vehicles and smooth transactions every day.</p>
      </div>
      <div style={{ width: '450px' }}>
        {!imageError ? (
          <img
            src="https://th.bing.com/th/id/OIP.zzwNOnOqju2ddUsNrE-yagHaE8?w=259&h=180&c=7&r=0&o=7&cb=12&dpr=1.1&pid=1.7&rm=3"
            alt="Sanluis Autoshop"
            style={{ width: '100%', borderRadius: '16px', boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)', transition: 'transform 0.4s ease, box-shadow 0.4s ease' }}
            onError={handleImageError}
            onMouseOver={(e) => { e.target.style.transform = 'scale(1.03)'; e.target.style.boxShadow = '0 12px 35px rgba(0, 0, 0, 0.25)'; }}
            onMouseOut={(e) => { e.target.style.transform = 'scale(1)'; e.target.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)'; }}
          />
        ) : (
          <div style={{ width: '100%', height: '300px', backgroundColor: '#gray-200', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#gray-500', borderRadius: '16px' }}>
            Image not available
          </div>
        )}
      </div>
    </section>
  );
}

export default Home;
