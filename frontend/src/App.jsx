import React, { useState } from "react";

function App() {
  const [chat, setChat] = useState([]);
  const [message, setMessage] = useState("");

  // Function to send message to backend
  async function sendMessage(e) {
    e.preventDefault();
    if (!message.trim()) return;

    // Show user message immediately
    const newChat = [...chat, { role: "user", content: message }];
    setChat(newChat);
    setMessage("");

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      // Add AI response
      setChat([...newChat, { role: "ai", content: data.reply }]);
    } catch (error) {
      console.error("Error sending message:", error);
      setChat([...newChat, { role: "ai", content: "⚠️ Server error!" }]);
    }
  }

  return (
    <div style={styles.container}>
      <h2>🤖 AI Chat</h2>

      <div style={styles.chatBox}>
        {chat.map((msg, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
              backgroundColor: msg.role === "user" ? "#007bff" : "#f1f0f0",
              color: msg.role === "user" ? "white" : "black",
            }}
          >
            {msg.content}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} style={styles.form}>
        <input
          type="text"
          value={message}
          placeholder="Type your message..."
          onChange={(e) => setMessage(e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Send
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    width: "400px",
    margin: "40px auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    fontFamily: "sans-serif",
  },
  chatBox: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "10px",
    width: "100%",
    height: "400px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    background: "#fafafa",
  },
  message: {
    padding: "10px 15px",
    borderRadius: "15px",
    maxWidth: "75%",
  },
  form: {
    marginTop: "10px",
    width: "100%",
    display: "flex",
  },
  input: {
    flex: 1,
    padding: "10px",
    borderRadius: "20px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    marginLeft: "10px",
    padding: "10px 20px",
    borderRadius: "20px",
    border: "none",
    backgroundColor: "#007bff",
    color: "white",
    cursor: "pointer",
  },
};

export default App;
