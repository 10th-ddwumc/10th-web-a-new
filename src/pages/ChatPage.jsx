import { useEffect, useRef, useState } from "react";
import useWebSocket from "../hooks/useWebSocket";

const ChatPage = ({ nickname, room, onLeave }) => {
  const [input, setInput] = useState("");
  const { status, messages, connectWebSocket, sendMessage, disconnect } = useWebSocket();
  const bottomRef = useRef(null);

  useEffect(() => {
    connectWebSocket(room.id, nickname);
    return () => disconnect();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (input.trim()) {
      sendMessage(room.id, input.trim(), nickname);
      setInput("");
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button onClick={onLeave}>← 나가기</button>
        <h2>{room.name}</h2>
        <span className={`status ${status.toLowerCase()}`}>{status}</span>
      </div>
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`message ${msg.nickname === nickname ? "mine" : "other"}`}
          >
            <span className="msg-nickname">{msg.nickname}</span>
            <span className="msg-text">{msg.message}</span>
            <span className="msg-time">{msg.time}</span>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="메시지 입력"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>전송</button>
      </div>
    </div>
  );
};

export default ChatPage;