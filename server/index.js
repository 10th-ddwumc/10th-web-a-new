const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

// 채팅방 목록
const rooms = [
  { id: "room1", name: "일반 채팅" },
  { id: "room2", name: "자유 채팅" },
  { id: "room3", name: "공부 채팅" },
];

// 채팅방 목록 조회 API
app.get("/rooms", (req, res) => {
  res.json(rooms);
});

// WebSocket 연결
io.on("connection", (socket) => {
  console.log("유저 연결됨:", socket.id);

  // 채팅방 입장
  socket.on("join_room", ({ roomId, nickname }) => {
    socket.join(roomId);
    socket.nickname = nickname;
    socket.roomId = roomId;
    console.log(`${nickname}이 ${roomId}에 입장`);
  });

  // 메시지 수신 및 전송
  socket.on("send_message", ({ roomId, message, nickname }) => {
    io.to(roomId).emit("receive_message", {
      message,
      nickname,
      time: new Date().toLocaleTimeString(),
    });
  });

  // 연결 종료
  socket.on("disconnect", () => {
    console.log("유저 연결 종료:", socket.id);
  });
});

server.listen(3001, () => {
  console.log("서버 실행 중: http://localhost:3001");
});