import React from 'react';
import { Link } from 'react-router-dom';
import Chat from './Chart.jsx';

function CarItem({ car }) {
  return (
    <div style={{ backgroundColor: 'white', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', borderRadius: '0.5rem', overflow: 'hidden', transition: 'box-shadow 0.15s ease-in-out' }}>
      <img src={car.image_url} alt={car.model} style={{ width: '100%', height: '192px', objectFit: 'cover' }} />
      <div style={{ padding: '1rem' }}>
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>{car.brand} {car.model}</h3>
        <p style={{ color: '#4B5563' }}>${car.price.toLocaleString()}</p>
        <p style={{ fontSize: '0.875rem', color: '#6B7280' }}>Year: {car.year} | Condition: {car.condition}</p>
        <Link
          to={`/car/${car.id}`}
          style={{ marginTop: '0.5rem', display: 'inline-block', backgroundColor: '#3B82F6', color: 'white', padding: '0.5rem 1rem', borderRadius: '0.25rem', textDecoration: 'none' }}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default CarItem;