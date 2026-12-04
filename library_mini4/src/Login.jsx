import {userState} from "react";

function Login() {
    const [userId, setUserId] = useState("");
    const [pw, setPw] = useState("");

    const handleLogin = () => {
        e.preventDefault();
    };
    return (
    <div className="login-page">
      <div className="login-container">
        <h1>로그인</h1>
        <p>Genie Library에 오신 것을 환영합니다.</p>

        <form onSubmit={handleLogin}>
          <label htmlFor="userId">아이디</label>
          <input
            id="userId"
            type="text"
            placeholder="아이디를 입력하세요"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            autoComplete="username"
            required
          />

          <label htmlFor="pw">비밀번호</label>
          <input
            id="pw"
            type="password"
            placeholder="비밀번호를 입력하세요"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            autoComplete="current-password"
            required
          />

          <button type="submit" className="login-button">
            로그인
          </button>
        </form>

        <div className="signup-link">
          아직 회원이 아니신가요?
          <button type="button">회원가입</button>
        </div>
      </div>
    </div>
  );
}

export default Login;