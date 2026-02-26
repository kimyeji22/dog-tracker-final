import { useState, useEffect } from 'react';

function Login({ onLogin }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  // 마우스 추적 (기존 동일)
  useEffect(() => {
    const handleMouseMove = (event) => {
      if (isInputFocused) return; 
      
      const x = (event.clientX / window.innerWidth - 0.5) * 15;
      const y = (event.clientY / window.innerHeight - 0.5) * 15;
      setMousePos({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isInputFocused]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 이 부분을 "yeji"와 "hodu123"이 완벽히 일치할 때만 통과하도록 수정합니다!
    if (id === "yeji" && password === "hodu123") {
      onLogin();
    } else {
      // 틀렸을 때 나오는 경고창 메시지
      alert("누구시죠? 아이디나 비밀번호가 틀렸습니다! 왈왈! 🐶");
    }
  };
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center', 
      justifyContent: 'center', minHeight: '80vh', width: '100%', backgroundColor: '#fdf6e3'
    }}>
      
      {/* 🐾 푸들 일러스트 */}
      <div style={{ marginBottom: '20px' }}>
        <svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          {/* 귀와 얼굴 (기존 동일) */}
          <ellipse cx="20" cy="60" rx="15" ry="35" fill="#bc6c25" />
          <ellipse cx="100" cy="60" rx="15" ry="35" fill="#bc6c25" />
          <circle cx="60" cy="60" r="40" fill="#d4a373" />
          <circle cx="60" cy="30" r="25" fill="#d4a373" />
          <circle cx="35" cy="45" r="20" fill="#d4a373" />
          <circle cx="85" cy="45" r="20" fill="#d4a373" />

          {/* 2. 눈 부분 조건부 렌더링: 입력 중이면 (> <) 눈, 아니면 뜬 눈 */}
          {isInputFocused ? (
            // 😆 찡긋 감은 눈 (> <) - 이 부분이 바뀌었습니다!
            <>
              {/* 왼쪽 눈 (>) */}
              <path d="M 40 50 L 50 58 L 40 66" stroke="black" strokeWidth="3" fill="transparent" strokeLinecap="round" strokeLinejoin="round" />
              {/* 오른쪽 눈 (<) */}
              <path d="M 80 50 L 70 58 L 80 66" stroke="black" strokeWidth="3" fill="transparent" strokeLinecap="round" strokeLinejoin="round" />
            </>
          ) : (
            // 👀 뜬 눈과 움직이는 눈동자 (기존 코드)
            <>
              <circle cx="45" cy="55" r="10" fill="white" />
              <circle cx="75" cy="55" r="10" fill="white" />
              <circle cx="45" cy="55" r="5" fill="black" 
                style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)`, transition: 'transform 0.1s' }} />
              <circle cx="75" cy="55" r="5" fill="black" 
                style={{ transform: `translate(${mousePos.x}px, ${mousePos.y}px)`, transition: 'transform 0.1s' }} />
            </>
          )}

          {/* 코와 입 (기존 동일) */}
          <ellipse cx="60" cy="75" rx="8" ry="6" fill="black" />
          <path d="M 50 85 Q 60 95 70 85" stroke="black" strokeWidth="2" fill="transparent" />
        </svg>
      </div>

      {/* 🔐 로그인 폼 (기존 동일) */}
      <form onSubmit={handleSubmit} style={{
        background: 'white', padding: '30px', borderRadius: '20px', 
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)', display: 'flex', 
        flexDirection: 'column', gap: '15px', width: '300px'
      }}>
        <h2 style={{ textAlign: 'center', margin: '0 0 10px 0', color: '#8c6239' }}>Login</h2>
        <input 
          type="text" 
          placeholder="아이디" 
          value={id}
          onChange={(e) => setId(e.target.value)}
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
          style={{ padding: '12px', borderRadius: '10px', border: '2px solid #eed7a1', outline: 'none' }}
        />
        <input 
          type="password" 
          placeholder="비밀번호" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onFocus={() => setIsInputFocused(true)}
          onBlur={() => setIsInputFocused(false)}
          style={{ padding: '12px', borderRadius: '10px', border: '2px solid #eed7a1', outline: 'none' }}
        />
        <button type="submit" style={{
          padding: '12px', background: '#d4a373', color: 'white', 
          fontWeight: 'bold', border: 'none', borderRadius: '10px', cursor: 'pointer', marginTop: '10px'
        }}>입장하기</button>
      </form>

    </div>
  );
}

export default Login;