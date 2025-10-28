AuthModel.jsx

import React, { useState } from 'react';

function AddCarForm({ onAddCar }) {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    price: '',
    year: '',
    condition: '',
    description: '',
    image_url: '',
    source: '',
    seller: {
      name: '',
      contact: ''
    }
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'sellerName' || name === 'sellerContact') {
      setFormData(prev => ({
        ...prev,
        seller: {
          ...prev.seller,
          [name === 'sellerName' ? 'name' : 'contact']: value
        }
      }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.brand && formData.model && formData.price && formData.year && formData.condition && formData.image_url && formData.source && formData.seller.name && formData.seller.contact) {
      onAddCar({
        ...formData,
        price: parseInt(formData.price),
        year: parseInt(formData.year)
      });
      setFormData({
        brand: '',
        model: '',
        price: '',
        year: '',
        condition: '',
        description: '',
        image_url: '',
        source: '',
        seller: {
          name: '',
          contact: ''
        }
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Sell Your Car</h1>
      <form onSubmit={handleSubmit} className="bg-white shadow-md rounded-lg p-6 max-w-2xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={formData.brand}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="text"
            name="model"
            placeholder="Model"
            value={formData.model}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="number"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <select
            name="condition"
            value={formData.condition}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Used">Used</option>
          </select>
          <input
            type="text"
            name="sellerName"
            placeholder="Your Name"
            value={formData.seller.name}
            onChange={handleChange}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4"
          rows="3"
        />
        <input
          type="text"
          name="image_url"
          placeholder="Image URL"
          value={formData.image_url}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4"
          required
        />
        <input
          type="email"
          name="sellerContact"
          placeholder="Your Email"
          value={formData.seller.contact}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4"
          required
        />
        <input
          type="text"
          name="source"
          placeholder="Source URL (optional)"
          value={formData.source}
          onChange={handleChange}
          className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 mt-4"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition-colors mt-6"
        >
          Add Car Listing
        </button>
      </form>
    </div>
  );
}

export default AddCarForm;