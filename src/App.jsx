import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './component/Header';
import Home from './component/Home';
import Browse from './component/Browse';
import CarDetails from './component/Cardetails.jsx';
import About from './component/About';
import Contact from './component/Contact';
import Login from './component/Login.jsx';
import Signup from './component/Signup.jsx';
import Profile from './component/Profile.jsx';
import AddCarForm from './component/Addcarform.jsx';
import SellCarForm from './component/Sellcarform.jsx';
import Footer from './component/footer.jsx';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return (
    <Router>
      <div className="App">
        <Header
          isLoggedIn={isLoggedIn}
          user={user}
          onLogout={handleLogout}
        />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/car/:id" element={<CarDetails />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/add-car" element={<AddCarForm />} />
          <Route path="/sell-car" element={<SellCarForm />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;