 
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Chat from './Chat.jsx';

function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:3001/cars/${id}`)
      .then(response => response.json())
      .then(data => setCar(data));
  }, [id]);

  if (!car) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 h-screen">
      <h1 className="text-3xl font-bold mb-8">{car.brand} {car.model}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <img src={car.image_url} alt={car.model} className="w-full h-96 object-cover rounded-lg" />
        </div>
        <div>
          <p className="text-2xl font-bold mb-4">${car.price.toLocaleString()}</p>
          <p className="mb-2"><strong>Year:</strong> {car.year}</p>
          <p className="mb-2"><strong>Condition:</strong> {car.condition}</p>
          <p className="mb-2"><strong>Engine:</strong> {car.engine}</p>
          <p className="mb-2"><strong>Mileage:</strong> {car.mileage}</p>
          <p className="mb-2"><strong>Transmission:</strong> {car.transmission}</p>
          <p className="mb-2"><strong>Fuel:</strong> {car.fuel}</p>
          <p className="mb-4"><strong>Description:</strong> {car.description}</p>
          <div className="mb-4">
            <h3 className="text-xl font-bold mb-2">Seller Information</h3>
            <p><strong>Name:</strong> {car.seller.name}</p>
            <p><strong>Contact:</strong> {car.seller.contact}</p>
            <p><strong>Location:</strong> {car.seller.location}</p>
          </div>
          <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={() => setShowChat(true)}>Contact Seller</button>
        </div>
      </div>
      {showChat && <Chat car={car} onClose={() => setShowChat(false)} />}
    </div>
  );
}

export default CarDetails;