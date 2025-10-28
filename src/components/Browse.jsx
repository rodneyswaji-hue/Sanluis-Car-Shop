
import React, { useState, useEffect } from 'react';
import CarList from './Carlist';

function Browse() {
  const [cars, setCars] = useState([]);
  const [filters, setFilters] = useState({
    brand: '',
    minPrice: '',
    maxPrice: '',
    year: '',
  });
  const [selectedType, setSelectedType] = useState('used');

  useEffect(() => {
    fetch('http://localhost:3005/cars')
      .then(response => response.json())
      .then(data => setCars(data));
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const filteredCars = cars.filter(car => {
    const brandMatch = filters.brand === '' || car.brand.toLowerCase().includes(filters.brand.toLowerCase());
    const priceMatch = (filters.minPrice === '' || car.price >= parseInt(filters.minPrice)) &&
                       (filters.maxPrice === '' || car.price <= parseInt(filters.maxPrice));
    const yearMatch = filters.year === '' || car.year === parseInt(filters.year);
    const typeMatch = selectedType === 'used' ? car.condition === 'Used' : car.condition === 'New';
    return brandMatch && priceMatch && yearMatch && typeMatch;
  });

  return (
    <div className="container mx-auto px-4 py-8 h-screen">
import { useParams } from 'react-router-dom';

function CarDetails() {
  const { id } = useParams();
  const [car, setCar] = useState(null);

  useEffect(() => {
    fetch(`https://json-server-vercel-8pre.vercel.app/cars/${id}`)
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

      <h1 className="text-3xl font-bold mb-8">Browse Cars</h1>
      <div className="mb-8">
        <div className="mb-4">
          <label className="mr-4">
            <input
              type="radio"
              name="type"
              value="used"
              checked={selectedType === 'used'}
              onChange={(e) => setSelectedType(e.target.value)}
              className="mr-2"
            />
            Used Cars
          </label>
          <label>
            <input
              type="radio"
              name="type"
              value="auction"
              checked={selectedType === 'auction'}
              onChange={(e) => setSelectedType(e.target.value)}
              className="mr-2"
            />
            Auction Cars
          </label>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={filters.brand}
          onChange={handleFilterChange}
          className="p-2 border border-gray-300 rounded"
        />
        <input
          type="number"
          name="minPrice"
          placeholder="Min Price"
          value={filters.minPrice}
          onChange={handleFilterChange}
          className="p-2 border border-gray-300 rounded"
        />
        <input
          type="number"
          name="maxPrice"
          placeholder="Max Price"
          value={filters.maxPrice}
          onChange={handleFilterChange}
          className="p-2 border border-gray-300 rounded"
        />
        <input
          type="number"
          name="year"
          placeholder="Year"
          value={filters.year}
          onChange={handleFilterChange}
          className="p-2 border border-gray-300 rounded"
        />
        </div>
      </div>
      <CarList cars={filteredCars} />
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
          <button className="bg-blue-500 text-white px-4 py-2 rounded">Contact Seller</button>
        </div>
      </div>
    </div>
  );
}

export default Browse;
