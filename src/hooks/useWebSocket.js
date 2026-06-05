import { useRef, useState } from "react";
import { io } from "socket.io-client";

const useWebSocket = () => {
  const socketRef = useRef(null);
  const [status, setStatus] = useState("DISCONNECTED");
  const [messages, setMessages] = useState([]);

  const connectWebSocket = (roomId, nickname) => {
    setStatus("RECONNECTING");

    socketRef.current = io("http://localhost:3001");

    socketRef.current.on("connect", () => {
      setStatus("OPEN");
      socketRef.current.emit("join_room", { roomId, nickname });
    });

    socketRef.current.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    socketRef.current.on("connect_error", () => {
      setStatus("RECONNECTING");
    });

    socketRef.current.on("disconnect", () => {
      setStatus("DISCONNECTED");
    });
  };

  const sendMessage = (roomId, message, nickname) => {
    if (socketRef.current) {
      socketRef.current.emit("send_message", { roomId, message, nickname });
    }
  };

  const disconnect = () => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      setStatus("DISCONNECTED");
    }
  };

  return { status, messages, connectWebSocket, sendMessage, disconnect };
};

export default useWebSocket;