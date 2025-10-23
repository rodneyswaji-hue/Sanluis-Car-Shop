import React from 'react';
import CarItem from './CarItem.jsx';

function CarList({ cars }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', gridAutoFlow: 'dense' }}>
      {cars.map((car) => (
        <CarItem key={car.id} car={car} />
      ))}
    </div>
  );
}

export default CarList;
