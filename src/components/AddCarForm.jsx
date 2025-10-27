import React, { useState } from 'react';
import './AddCarForm.css';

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
    seller: { name: '', contact: '' },
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name.startsWith('seller') ? 'seller' : name]: name.startsWith('seller')
        ? { ...prev.seller, [name === 'sellerName' ? 'name' : 'contact']: value }
        : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { brand, model, price, year, condition, image_url, source, seller } = formData;
    if (brand && model && price && year && condition && image_url && seller.name && seller.contact) {
      onAddCar({ ...formData, price: Number(price), year: Number(year) });
      setFormData({
        brand: '', model: '', price: '', year: '', condition: '', description: '', image_url: '', source: '',
        seller: { name: '', contact: '' },
      });
    }
  };

  return (
    <div className="container">
      <h1 className="title">Sell Your Car</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="grid">
          <input type="text" name="brand" placeholder="Brand" value={formData.brand} onChange={handleChange} required />
          <input type="text" name="model" placeholder="Model" value={formData.model} onChange={handleChange} required />
          <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} required />
          <input type="number" name="year" placeholder="Year" value={formData.year} onChange={handleChange} required />
          <select name="condition" value={formData.condition} onChange={handleChange} required>
            <option value="">Select Condition</option>
            <option value="New">New</option>
            <option value="Used">Used</option>
          </select>
          <input type="text" name="sellerName" placeholder="Your Name" value={formData.seller.name} onChange={handleChange} required />
        </div>
        <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} rows="3" />
        <input type="text" name="image_url" placeholder="Image URL" value={formData.image_url} onChange={handleChange} required />
        <input type="email" name="sellerContact" placeholder="Your Email" value={formData.seller.contact} onChange={handleChange} required />
        <input type="text" name="source" placeholder="Source URL (optional)" value={formData.source} onChange={handleChange} />
        <button type="submit">Add Car Listing</button>
      </form>
    </div>
  );
}

export default AddCarForm;