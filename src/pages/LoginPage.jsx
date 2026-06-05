 import { useState } from "react";
 
const LoginPage = ({ onLogin }) => {
  const [nickname, setNickname] = useState("");

  const handleLogin = () => {
    if (nickname.trim()) {
      onLogin(nickname.trim());
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>💬 채팅 앱</h1>
        <p>닉네임을 입력하고 입장하세요</p>
        <input
          type="text"
          placeholder="닉네임 입력"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />
        <button onClick={handleLogin}>입장하기</button>
      </div>
    </div>
  );
};

export default LoginPage;