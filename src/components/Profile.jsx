
import React, { useState } from 'react';

function Profile() {
  const [user] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    listings: 5,
    chats: [
      { id: 1, car: 'Mercedes-AMG GT S', seller: 'Jane Smith', lastMessage: 'Is the car still available?' },
      { id: 2, car: 'Porsche 911 Turbo S', seller: 'Bob Johnson', lastMessage: 'Can we schedule a test drive?' },
    ]
  });

  return (
    <div className="container mx-auto px-4 py-8 h-screen">
      <h1 className="text-3xl font-bold mb-8">My Profile</h1>
      <div className="bg-white shadow-md rounded-lg p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Listings:</strong> {user.listings}</p>
      </div>
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Chat History</h2>
        {user.chats.map(chat => (
          <div key={chat.id} className="border-b border-gray-200 py-4 last:border-b-0">
            <h3 className="font-medium">{chat.car}</h3>
            <p className="text-sm text-gray-600">Seller: {chat.seller}</p>
            <p className="text-sm">{chat.lastMessage}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Profile;