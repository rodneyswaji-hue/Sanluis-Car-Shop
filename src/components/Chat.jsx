
import React, { useState, useEffect, useRef } from "react";

function Chat({ car, onClose }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [chatId, setChatId] = useState(null);
  const [loading, setLoading] = useState(true);
  const endRef = useRef(null);

  
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


  
  useEffect(() => {
    if (!car?.id) return;

    fetch(`http://localhost:3005/chats?carId=${car.id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.length > 0) {
          setChatId(data[0].id);
          setMessages(data[0].messages || []);
        } else {
          const initial = [
            {
              id: 1,
              sender: "Seller",
              text: "Hi! Interested in the car?",
              timestamp: new Date().toISOString(),
            },
          ];
          setMessages(initial);
        }
      })
      .catch((err) => {
        console.error("Chat fetch failed:", err);
        alert("Cannot load chat. Check JSON server.");
      })
      .finally(() => setLoading(false));
  }, [car.id]);

  
  const handleSend = () => {
    if (!newMessage.trim()) return;

    const msg = {
      id: messages.length + 1,
      sender: "You",
      text: newMessage.trim(),
      timestamp: new Date().toISOString(),
    };
    const updated = [...messages, msg];
    setMessages(updated);
    setNewMessage("");

    const url = chatId
      ? `http://localhost:3005/chats/${chatId}`
      : `http://localhost:3005/chats`;

    const method = chatId ? "PATCH" : "POST";
    const body = chatId
      ? { messages: updated }
      : { carId: car.id, messages: updated };

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
      .then((res) => res.json())
      .then((data) => !chatId && setChatId(data.id))
      .catch((err) => console.error("Message send failed:", err));
  };

  if (loading) {
    return (
      <div style={styles.overlay}>
        <div style={styles.chatBox}>
          <p style={{ padding: "2rem", textAlign: "center" }}>Loading chat...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.chatBox}>
        {}
        <div style={styles.header}>
          <h2>
            Chat – {car.brand} {car.model}
          </h2>
          <button onClick={onClose} style={styles.close}>
            &times;
          </button>
        </div>

        {}
        <div style={styles.messages}>
          {messages.map((m) => (
            <div
              key={m.id}
              style={{
                display: "flex",
                justifyContent: m.sender === "You" ? "flex-end" : "flex-start",
              }}
            >
              <div
                style={{
                  ...styles.bubble,
                  background: m.sender === "You" ? "#3b82f6" : "#e5e7eb",
                  color: m.sender === "You" ? "#fff" : "#000",
                }}
              >
                <p>{m.text}</p>
                <small style={{ opacity: 0.7 }}>
                  {new Date(m.timestamp).toLocaleTimeString()}
                </small>
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {}
        <div style={styles.footer}>
          <input
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            style={styles.input}
          />
          <button onClick={handleSend} style={styles.send}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 100,
  },
  chatBox: {
    background: "#fff",
    borderRadius: 8,
    width: "90%",
    maxWidth: 450,
    height: "80%",
    display: "flex",
    flexDirection: "column",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
    borderBottom: "1px solid #ddd",
  },
  close: {
    background: "none",
    border: "none",
    fontSize: "1.5rem",
    cursor: "pointer",
  },
  messages: {
    flex: 1,
    padding: "1rem",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  bubble: {
    maxWidth: "75%",
    padding: "0.5rem 0.75rem",
    borderRadius: 8,
  },
  footer: {
    borderTop: "1px solid #ddd",
    display: "flex",
    padding: "0.5rem",
  },
  input: {
    flex: 1,
    padding: "0.5rem",
    border: "1px solid #ccc",
    borderRadius: "6px 0 0 6px",
    outline: "none",
  },
  send: {
    background: "#3b82f6",
    color: "#fff",
    border: "none",
    padding: "0.5rem 1rem",
    borderRadius: "0 6px 6px 0",
    cursor: "pointer",
  },
};

export default Chat;