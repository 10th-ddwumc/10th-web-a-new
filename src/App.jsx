import { useState } from "react";
import LoginPage from "./pages/LoginPage";
import RoomListPage from "./pages/RoomListPage";
import ChatPage from "./pages/ChatPage";
import "./App.css";

const App = () => {
  const [nickname, setNickname] = useState("");
  const [currentRoom, setCurrentRoom] = useState(null);
  const [page, setPage] = useState("login");

  const handleLogin = (name) => {
    setNickname(name);
    setPage("roomlist");
  };

  const handleEnterRoom = (room) => {
    setCurrentRoom(room);
    setPage("chat");
  };

  const handleLeave = () => {
    setCurrentRoom(null);
    setPage("roomlist");
  };

  return (
    <>
      {page === "login" && <LoginPage onLogin={handleLogin} />}
      {page === "roomlist" && (
        <RoomListPage nickname={nickname} onEnterRoom={handleEnterRoom} />
      )}
      {page === "chat" && (
        <ChatPage nickname={nickname} room={currentRoom} onLeave={handleLeave} />
      )}
    </>
  );
};

export default App;