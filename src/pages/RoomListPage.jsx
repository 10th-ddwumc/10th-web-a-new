import { useEffect, useState } from "react";

const RoomListPage = ({ nickname, onEnterRoom }) => {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/rooms")
      .then((res) => res.json())
      .then((data) => setRooms(data));
  }, []);

  return (
    <div className="roomlist-container">
      <div className="roomlist-box">
        <h2>👋 안녕하세요, {nickname}님!</h2>
        <h3>채팅방 목록</h3>
        <ul>
          {rooms.map((room) => (
            <li key={room.id} onClick={() => onEnterRoom(room)}>
              <span>{room.name}</span>
              <button>입장 →</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RoomListPage;