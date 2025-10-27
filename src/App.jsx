import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Login from './components/Login.jsx';
import Signup from './components/Signup.jsx';
import Profile from './components/Profile.jsx';
import Browse from './components/CarDetails.jsx';
import CarDetails from './components/CarItem.jsx';
import AddCarForm from './components/AddCarForm.jsx';
import SellCarForm from './components/SellCarForm.jsx';
import Chat from './components/Chat.jsx';
import AuthModal from './components/AuthModal.jsx';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showSellCarForm, setShowSellCarForm] = useState(false);
  const [cars, setCars] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [showChat, setShowChat] = useState(false);

  const handleLoginClick = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const handleSignupClick = () => {
    setAuthMode('signup');
    setShowAuthModal(true);
  };

  const handleLogin = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    setShowAuthModal(false);
  };

  const handleSignup = (userData) => {
    setIsLoggedIn(true);
    setUser(userData);
    setShowAuthModal(false);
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
    setCars([...cars, { ...newCar, id: cars.length + 1 }]);
  };

  const handleSelectCar = (car) => {
    setSelectedCar(car);
    setShowChat(true);
  };

  return (
    <Router>
      <div className="App">
        <Header
          isLoggedIn={isLoggedIn}
          user={user}
          onLoginClick={handleLoginClick}
          onSignupClick={handleSignupClick}
          onLogout={handleLogout}
          onSellCarClick={handleSellCarClick}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/car/:id" element={<CarDetails />} />
          <Route path="/add-car" element={<AddCarForm onAddCar={handleAddCar} />} />
        </Routes>
        {showAuthModal && (
          <AuthModal
            isOpen={showAuthModal}
            onClose={() => setShowAuthModal(false)}
            mode={authMode}
            onSwitchMode={setAuthMode}
            onLogin={handleLogin}
            onSignup={handleSignup}
          />
        )}
        {showSellCarForm && (
          <SellCarForm onClose={handleCloseSellCarForm} />
        )}
        {showChat && selectedCar && (
          <Chat car={selectedCar} onClose={() => setShowChat(false)} />
        )}
      </div>
    </Router>
  );
}

export default App;
