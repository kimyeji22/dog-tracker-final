import { useState, useEffect } from 'react'
import './App.css'
import DogCard from './DogCard'
import Login from './Login' // 1. 새로 만든 Login 컴포넌트 불러오기

function App() {
  // 2. 로그인 상태를 관리하는 데이터 (초기값은 false: 로그인 안 됨)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // 1. 초기값을 가져올 때 로컬 스토리지 확인
  const [hoduRecords, setHoduRecords] = useState(() => {
    const saved = localStorage.getItem('hodu_data');
    return saved ? JSON.parse(saved) : [];
  });

  const [boriRecords, setBoriRecords] = useState(() => {
    const saved = localStorage.getItem('bori_data');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. 데이터가 바뀔 때마다 로컬 스토리지에 자동 저장
  useEffect(() => {
    localStorage.setItem('hodu_data', JSON.stringify(hoduRecords));
  }, [hoduRecords]);

  useEffect(() => {
    localStorage.setItem('bori_data', JSON.stringify(boriRecords));
  }, [boriRecords]);

  const handleAdd = (dog, weight) => {
    const newRecord = { 
      id: Date.now(), // 삭제 기능을 위해 고유 ID 추가
      weight, 
      date: new Date().toLocaleDateString() 
    };
    if (dog === 'hodu') setHoduRecords([newRecord, ...hoduRecords]);
    else setBoriRecords([newRecord, ...boriRecords]);
  };

  // 3. 삭제 기능 추가
  const handleDelete = (dog, id) => {
    if (dog === 'hodu') setHoduRecords(hoduRecords.filter(r => r.id !== id));
    else setBoriRecords(boriRecords.filter(r => r.id !== id));
  };

  // 3. 만약 로그인이 안 되어 있다면? -> Login 화면을 먼저 보여줍니다.
  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  // 4. 로그인이 완료되었다면? -> 원래의 기록장 화면을 보여줍니다.
  return (
    <div className="container">
      {/* 기록장 우측 상단에 로그아웃 버튼 추가 */}
      <div style={{ textAlign: 'right', marginBottom: '10px' }}>
        <button 
          onClick={() => setIsLoggedIn(false)} 
          style={{ 
            background: 'transparent', 
            color: '#888', 
            padding: '5px 10px', 
            fontSize: '0.8rem',
            border: '1px solid #ddd',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          로그아웃
        </button>
      </div>

      <h1>🐾 우리 강아지 몸무게 기록장</h1>

      <DogCard 
        name="호두" 
        records={hoduRecords} 
        onAdd={(w) => handleAdd('hodu', w)} 
        onDelete={(id) => handleDelete('hodu', id)} 
      />

      <DogCard 
        name="보리" 
        records={boriRecords} 
        onAdd={(w) => handleAdd('bori', w)} 
        onDelete={(id) => handleDelete('bori', id)} 
      />
    </div>
  )
}

export default App