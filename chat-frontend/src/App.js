import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io.connect("http://localhost:4000");

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  const sendMessage = () => {
    socket.emit("send_message", { message });
    setChat([...chat, { message, self: true }]);
    setMessage("");
  };

  // useEffect(() => {
  //   socket.on("receive_message", (data) => {
  //     setChat((prev) => [...prev, { message: data.message, self: false }]);
  //   });
  // }, []);

  useEffect(() => {
    const handleReceive = (data) => {
      if (data.senderId !== socket.id) {
        setChat((prev) => [...prev, { message: data.message, self: false }]);
      }
    };

    socket.on("receive_message", handleReceive);

    // 🧹 Cleanup when component unmounts or re-renders
    return () => {
      socket.off("receive_message", handleReceive);
    };
  }, []);
  
  return (
    <div style={{ width: "400px", margin: "auto", paddingTop: "50px" }}>
      <h2>💬 React Chat App</h2>
      <div
        style={{
          border: "1px solid gray",
          height: "300px",
          padding: "10px",
          overflowY: "auto",
        }}
      >
        {chat.map((msg, i) => (
          <div
            key={i}
            style={{
              textAlign: msg.self ? "right" : "left",
              margin: "5px 0",
              color: msg.self ? "blue" : "green",
            }}
          >
            {msg.message}
          </div>
        ))}
      </div>

      <input
        type="text"
        placeholder="Type message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "70%", marginRight: "10px" }}
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;
