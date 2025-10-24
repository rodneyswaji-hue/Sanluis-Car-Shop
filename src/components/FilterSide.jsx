import React, { useState } from 'react';

const FilterSide = () => {
  const [filters, setFilters] = useState({
    make: '',
    model: '',
    year: '',
    priceRange: [0, 100000]
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
  };

  const applyFilters = () => {
    // Logic to apply filters
    console.log('Applying filters:', filters);
  };

  return (
    <div className="filter-side">
      <h3>Filters</h3>
      <div>
        <label>Make:</label>
        <input
          type="text"
          name="make"
          value={filters.make}
          onChange={handleChange}
          placeholder="e.g., Toyota"
        />
      </div>
      <div>
        <label>Model:</label>
        <input
          type="text"
          name="model"
          value={filters.model}
          onChange={handleChange}
          placeholder="e.g., Camry"
        />
      </div>
      <div>
        <label>Year:</label>
        <input
          type="number"
          name="year"
          value={filters.year}
          onChange={handleChange}
          placeholder="e.g., 2020"
        />
      </div>
      <div>
        <label>Price Range:</label>
        <input
          type="range"
          min="0"
          max="100000"
          value={filters.priceRange[1]}
          onChange={(e) => setFilters({ ...filters, priceRange: [0, e.target.value] })}
        />
        <span>${filters.priceRange[0]} - ${filters.priceRange[1]}</span>
      </div>
      <button onClick={applyFilters}>Apply Filters</button>
    </div>
  );
};

export default FilterSide;
