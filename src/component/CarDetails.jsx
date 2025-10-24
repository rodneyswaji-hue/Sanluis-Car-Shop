import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';

function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/cars/${id}`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Car not found');
        }
        return response.json();
      })
      .then(data => {
        setCar(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div className="container mx-auto px-4 py-8">Loading...</div>;
  if (error) return <div className="container mx-auto px-4 py-8">Error: {error}</div>;
  if (!car) return <div className="container mx-auto px-4 py-8">Car not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <img src={car.image} alt={car.model} className="w-full h-96 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-4">{car.brand} {car.model}</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-2xl font-semibold text-blue-600 mb-4">${car.price.toLocaleString()}</p>
              <div className="space-y-2">
                <p><strong>Year:</strong> {car.year}</p>
                <p><strong>Condition:</strong> {car.condition}</p>
                <p><strong>Fuel Type:</strong> {car.fuel_type}</p>
                <p><strong>Color:</strong> {car.color}</p>
              </div>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4">Seller Information</h2>
              <div className="space-y-2">
                <p><strong>Name:</strong> {car.seller.name}</p>
                <p><strong>Phone:</strong> {car.seller.phone}</p>
                <p><strong>Email:</strong> {car.seller.email}</p>
                <p><strong>Location:</strong> {car.seller.location}</p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Contact Seller
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CarDetails;
