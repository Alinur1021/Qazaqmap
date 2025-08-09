import React, { useState } from "react";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;

    const newMessage = {
      text: input,
      time: new Date().toLocaleTimeString(),
    };

    setMessages([...messages, newMessage]);
    setInput("");
  };

  return (
    <div style={{
      maxWidth: "500px",
      margin: "auto",
      padding: "20px",
      background: "#f4f4f4",
      borderRadius: "10px"
    }}>
      <h2 style={{ textAlign: "center" }}>Общий чат</h2>

      <div style={{
        height: "300px",
        overflowY: "auto",
        background: "white",
        padding: "10px",
        borderRadius: "5px",
        marginBottom: "10px"
      }}>
        {messages.length === 0 ? (
          <p style={{ color: "#777", textAlign: "center" }}>Сообщений пока нет</p>
        ) : (
          messages.map((msg, index) => (
            <div key={index} style={{
              marginBottom: "8px",
              background: "#e6e6e6",
              padding: "5px",
              borderRadius: "4px"
            }}>
              <strong>{msg.time}</strong>: {msg.text}
            </div>
          ))
        )}
      </div>

      <div style={{ display: "flex", gap: "5px" }}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Введите сообщение..."
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={sendMessage} style={{
          padding: "8px 12px",
          background: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer"
        }}>
          Отправить
        </button>
      </div>
    </div>
  );
}
