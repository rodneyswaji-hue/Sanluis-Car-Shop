import React from 'react';

const CarCard = ({ car }) => {
  return (
    <div className="car-card">
      <h3>{car.name}</h3>
      <p>Model: {car.model}</p>
      <p>Year: {car.year}</p>
      <p>Price: ${car.price}</p>
      <button>View Details</button>
    </div>
  );
};

export default CarCard;
