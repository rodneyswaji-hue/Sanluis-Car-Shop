
import React, { useState, useEffect } from 'react';
import CarList from './CarList';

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
    fetch(` https://phase-2-final-project-my2p4ufzf-collins-alphas-projects.vercel.app$(id`)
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
  );
}

export default Browse;
