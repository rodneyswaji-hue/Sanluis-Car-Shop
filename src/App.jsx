import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import Browse from './components/Browse';
import CarDetails from './components/CarDetails.jsx';
import About from './components/About';
import Contact from './components/Contact';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import Profile from './components/Profile.jsx';
import AddCarForm from './components/AddCarForm.jsx';
import SellCarForm from './components/SellCarForm.jsx';
import Footer from './components/Footer.jsx';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showSellCarForm, setShowSellCarForm] = useState(false);
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  const handleSellCarClick = () => {
    setShowSellCarForm(true);
  };

  const handleCloseSellCarForm = () => {
    setShowSellCarForm(false);
  };

  const handleAddCar = (newCar) => {
    setCars(prevCars => [...prevCars, { ...newCar, id: Date.now().toString() }]);
  };

  const handleSelectCar = (car) => {
    setSelectedCar(car);
  };

  return (
    <Router>
      <div className="App">
        <Header
          isLoggedIn={isLoggedIn}
          user={user}
          onLogout={handleLogout}
          onSellCarClick={handleSellCarClick}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/car/:id" element={<CarDetails car={selectedCar} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-car" element={<AddCarForm onAddCar={handleAddCar} />} />
        </Routes>
        <Footer />
        {showSellCarForm && (
          <SellCarForm onClose={handleCloseSellCarForm} />
        )}
      </div>
    </Router>
  );
}

export default App;
