import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
<<<<<<< HEAD:src/component/Sellcarform.jsx
import './Sellcarform.css';
=======
import './SellCarForm.css';
>>>>>>> 6e26a56e9a58ce6baa408f237a93c2b7bcc6a385:src/components/SellCarForm.jsx

const SellCarForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    price: '',
    description: '',
    photos: []
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, photos: Array.from(e.target.files) });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log('Submitting car details:', formData);

    alert('Car listing submitted!');
    navigate('/');
  };

  return (
    <div className="sell-car-form-page h-screen">
      <div className="sell-car-form">
        <h2>Sell a Car</h2>
        <form onSubmit={handleSubmit}>
          <label htmlFor="make">Make:</label>
          <input
            type="text"
            id="make"
            name="make"
            value={formData.make}
            onChange={handleChange}
            required
          />

          <label htmlFor="model">Model:</label>
          <input
            type="text"
            id="model"
            name="model"
            value={formData.model}
            onChange={handleChange}
            required
          />

          <label htmlFor="year">Year:</label>
          <input
            type="number"
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            required
          />

          <label htmlFor="price">Price:</label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          />

          <label htmlFor="photos">Upload Photos:</label>
          <input
            type="file"
            id="photos"
            name="photos"
            multiple
            accept="image/*"
            onChange={handleFileChange}
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default SellCarForm;