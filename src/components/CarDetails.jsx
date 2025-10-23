import React, { useState } from 'react';
import Chat from './Chat.jsx';

function CarDetails({ car }) {
  const [showChat, setShowChat] = useState(false);

  if (!car) return <div className="container mx-auto px-4 py-8">Select a car to view details</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <img src={car.image_url} alt={car.model} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{car.brand} {car.model}</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-2xl font-semibold text-blue-600 mb-2">${car.price.toLocaleString()}</p>
              <p className="mb-2"><strong>Year:</strong> {car.year}</p>
              <p className="mb-2"><strong>Condition:</strong> {car.condition}</p>
              <p className="mb-4"><strong>Description:</strong> {car.description}</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Seller Information</h3>
              <p className="mb-1"><strong>Name:</strong> {car.seller.name}</p>
              <p className="mb-4"><strong>Contact:</strong> {car.seller.contact}</p>
              <button
                onClick={() => setShowChat(true)}
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
              >
                Chat with Seller
              </button>
            </div>
          </div>
          <div className="mt-6">
            <p><strong>Source:</strong> <a href={car.source} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline">{car.source}</a></p>
          </div>
        </div>
      </div>
      {showChat && <Chat car={car} onClose={() => setShowChat(false)} />}
    </div>
  );
}

export default CarDetails;
