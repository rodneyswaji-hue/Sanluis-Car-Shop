import React, { useState, useEffect } from 'react';

function Chat({ car, onClose }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatId, setChatId] = useState(null);

  useEffect(() => {
    // ✅ Use backticks for template literals
    fetch(`https://json-server-vercel-sand-two.vercel.app/chats?carId=${car.id}`)
      .then(response => response.json())
      .then(data => {
        if (data.length > 0) {
          const chat = data[0];
          setChatId(chat.id);
          setMessages(chat.messages);
        } else {
          const initialMessages = [
            {
              id: 1,
              sender: 'Seller',
              text: 'Hi! Interested in the car?',
              timestamp: new Date().toISOString(),
            },
          ];
          setMessages(initialMessages);
        }
      })
      .catch(error => {
        console.error('Error fetching chat:', error);
        alert('Failed to load chat. Please try again.');
      });
  }, [car.id]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      const message = {
        id: messages.length + 1,
        sender: 'You',
        text: newMessage,
        timestamp: new Date().toISOString(),
      };
      const updatedMessages = [...messages, message];
      setMessages(updatedMessages);
      setNewMessage('');

      if (chatId) {
        // ✅ Use backticks again
        fetch(`https://json-server-vercel-sand-two.vercel.app/chats/${chatId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ messages: updatedMessages }),
        }).catch(error => {
          console.error('Error updating chat:', error);
          alert('Failed to send message. Please try again.');
        });
      } else {
        fetch('https://json-server-vercel-sand-two.vercel.app/chats', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            carId: car.id,
            messages: updatedMessages,
          }),
        })
          .then(response => response.json())
          .then(data => setChatId(data.id))
          .catch(error => {
            console.error('Error creating chat:', error);
            alert('Failed to send message. Please try again.');
          });
      }
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 50
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        boxShadow: '0 10px 15px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '28rem',
        height: '75%',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '1rem',
          borderBottom: '1px solid #e5e7eb'
        }}>
          <h2 style={{ fontSize: '1.125rem', fontWeight: '600' }}>
            Chat with Seller - {car.brand} {car.model}
          </h2>
          <button onClick={onClose} style={{ color: '#6b7280', cursor: 'pointer' }}>
            &times;
          </button>
        </div>
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '1rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {messages.map(message => (
            <div key={message.id} style={{
              display: 'flex',
              justifyContent: message.sender === 'You' ? 'flex-end' : 'flex-start'
            }}>
              <div style={{
                maxWidth: '20rem',
                padding: '0.5rem 1rem',
                borderRadius: '8px',
                backgroundColor: message.sender === 'You' ? '#3b82f6' : '#e5e7eb',
                color: message.sender === 'You' ? 'white' : 'black'
              }}>
                <p style={{ fontSize: '0.875rem' }}>{message.text}</p>
                <p style={{ fontSize: '0.75rem', opacity: 0.75 }}>
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div style={{
          padding: '1rem',
          borderTop: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex' }}>
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              style={{
                flex: 1,
                padding: '0.5rem',
                border: '1px solid #d1d5db',
                borderTopLeftRadius: '8px',
                borderBottomLeftRadius: '8px',
                outline: 'none'
              }}
            />
            <button
              onClick={handleSendMessage}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#3b82f6',
                color: 'white',
                borderTopRightRadius: '8px',
                borderBottomRightRadius: '8px',
                cursor: 'pointer'
              }}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
