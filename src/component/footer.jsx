import React from 'react';

import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-10 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-8 border-b border-gray-700 pb-10">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <img
              src="OIP.webp"
              alt="New Look Auto Design"
              className="w-32 h-32 rounded-full"
            />
          </div>

          <div className="space-y-2 text-sm">
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-red-600 mt-1" />
              SANLUIS AUTOSHOP<br />
              Car Dealer <br />
              NGONG ROAD, NAIROBI<br />
            </p>

            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-red-600" /> +254 7570 130 534
            </p>

            <p className="text-xs text-gray-400 ml-6">Mon–Fri 8:00 to 18:00</p>

            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-red-600" />{" "}
              contact@sanluisautoshop.co.ke
            </p>
          </div>
        </div>

        
        <div>
          <h3 className="font-semibold mb-3 text-white">INFORMATION</h3>
          <div className="grid text-white grid-cols-1 gap-6">
            <a href="#about-us" id="about-us" className="text-white hover:text-underline transition">
              About Us
            </a>
            <a href="#contact" id="contact" className="text-white hover:text-underline transition">
              Contact
            </a>
            <a href="#services" id="services" className="text-white hover:text-underline transition">
              Services
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-white">DELIVERIES & RETURNS</h3>
          <ul className="space-y-2 text-sm">
            <li>FAQ</li>
            <li>Refund and Returns Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-white">MY ACCOUNT</h3>
          <ul className="space-y-2 text-sm">
            <li>My account</li>
            <li>Checkout</li>
            <li>Cart</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-3 text-white">ACCESSORIES</h3>
          <ul className="space-y-2 text-sm">
            <li>4x4/SUV/MPV Accessories</li>
            <li>VAN Accessories</li>
            <li>Truck Accessories</li>
            <li>Other Accessories</li>
            <li>Car Care Products</li>
          </ul>
        </div>
      </div>

      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between mt-6 text-sm text-gray-400">
        <p>Copyright © 2025 SANLUIS AUTOSHOP. All Rights Reserved.</p>

        <div className="flex items-center gap-3 mt-4 md:mt-0 opacity-80">
          <img src="/maestro.png" alt="Maestro" className="h-6" />
          <img src="/mastercard.png" alt="MasterCard" className="h-6" />
          <img src="/paypal.png" alt="PayPal" className="h-6" />
          <img src="/visa.jpeg" alt="Visa" className="h-6" />
        </div>
      </div>
    </footer>
  );
}