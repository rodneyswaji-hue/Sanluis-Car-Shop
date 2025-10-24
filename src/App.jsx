import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Header from './component/Header.jsx'
import Footer from './component/Footer.jsx'
import Home from './component/Home.jsx'
import Browse from './component/Browse.jsx'
import About from './component/About.jsx'
import Contact from './component/Contact.jsx'
import Login from './component/Login.jsx'
import Signup from './component/Signup.jsx'
import Profile from './component/Profile.jsx'
import SellCarForm from './component/SellCarForm.jsx'
import CarDetails from './component/CarDetails.jsx'
import './App.css'

function App() {
  const [showSellCarForm, setShowSellCarForm] = useState(false)

  const handleSellCarClick = () => {
    setShowSellCarForm(true)
  }

  const handleCloseSellCarForm = () => {
    setShowSellCarForm(false)
  }

  return (
    <div className="App">
      <Header onSellCarClick={handleSellCarClick} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/sell-car" element={<SellCarForm />} />
        <Route path="/car/:id" element={<CarDetails />} />
      </Routes>
      <Footer />
      {showSellCarForm && <SellCarForm onClose={handleCloseSellCarForm} />}
    </div>
  )
}

export default App
