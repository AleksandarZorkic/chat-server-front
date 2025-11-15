import { useEffect, useState } from "react";
import { createChatConnection } from "./chatConnection";

function randomUsername() {
  return Math.random().toString(36).substring(2, 6);
}

export default function Chat() {
  const [connection, setConnection] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [username] = useState(randomUsername);

  useEffect(() => {
    const conn = createChatConnection();
    setConnection(conn);

    conn.on("ReceiveMessage", (user, msg) => {
      setMessages((prev) => [...prev, { user, msg }]);
    });

    conn
      .start()
      .then(() => console.log("Connected as", username))
      .catch((err) => console.error("SignalR error:", err));

    return () => {
      conn.stop();
    };
  }, [username]);

  const handleSend = async () => {
    if (!text.trim() || !connection) return;

    try {
      await connection.invoke("SendMessage", username, text);
      setText("");
    } catch (err) {
      console.error("Send error:", err);
    }
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-header">
        <span>Čet (korisnik: {username})</span>
      </div>

      <div className="chat-messages">
        {messages.map((m, i) => (
          <div
            key={i}
            className={
              m.user === username
                ? "message my-message"
                : "message other-message"
            }
          >
            <div className="message-user">{m.user}</div>
            <div className="message-text">{m.msg}</div>
          </div>
        ))}
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ukucaj poruku..."
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button className="chat-send-btn" onClick={handleSend}>
          Pošalji
        </button>
      </div>
    </div>
  );
}
