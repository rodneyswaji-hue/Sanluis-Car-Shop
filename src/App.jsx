import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './routes/Home'
import Browse from './routes/Browse'
import CarDetails from './routes/CarDetails'
import SellForm from './routes/SellForm'
import Profile from './routes/Profile'


export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="container mx-auto p-4">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/browse" element={<Browse/>} />
          <Route path="/car/:id" element={<CarDetails/>} />
          <Route path="/sell" element={<SellForm/>} />
          <Route path="/profile" element={<Profile/>} />
        </Routes>
      </main>
    </div>
  )
}

 