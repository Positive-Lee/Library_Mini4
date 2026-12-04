const API_URL = "http://localhost:3000/users";

// 로그인
export async function login(userId, pw) {
    const response = await fetch(
        `${API_URL}?userId=${encodeURIComponent(userId)}`
    );

    if (!response.ok) {
        throw new Error("로그인 요청 실패");
    }

    const users = await response.json();
    const user = users.find(u => u.pw === pw);

    if (!user) {
        throw new Error("아이디 또는 비밀번호가 일치하지 않습니다.");
    }

    // 로그인 성공 시 사용자 정보 반환
    const {pw: password, ...userInfo} = user; // 비밀번호 제외
    return userInfo;
}