import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// 그래프 엔진 등록
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function DogCard({ name, onAdd, records, onDelete }) {
  // 1. 목표 체중 설정
  const targetWeight = name === "호두" ? 2.3 : 5.3;

  // 2. 그래프 옵션 (점선이 잘 보이도록 그래프 상하 여백을 만들어줍니다)
  const options = {
    responsive: true,
    scales: {
      y: {
        suggestedMin: targetWeight - 0.5,
        suggestedMax: targetWeight + 0.5,
      }
    }
  };

  // 3. 그래프용 데이터 설정
  const chartData = {
    labels: [...records].reverse().map(r => r.date), 
    datasets: [
      {
        label: `${name} 몸무게 변화`,
        data: [...records].reverse().map(r => r.weight), 
        borderColor: '#d4a373',
        backgroundColor: '#bc6c25',
        tension: 0.3,
      },
      // --- 목표 가이드라인(분홍 점선) ---
      {
        label: `목표 체중 (${targetWeight}kg)`,
        data: records.map(() => targetWeight), 
        borderColor: '#ff8e8e', 
        borderDash: [5, 5], 
        pointRadius: 0, 
        fill: false,
        borderWidth: 2,
      }
    ],
  };

  // 입력창 데이터 관리 (아까 이 줄이 중복되어서 에러가 났었어요!)
  const [weight, setWeight] = useState("");

  const handleSubmit = () => {
    if (!weight) return alert("몸무게를 입력해주세요!");
    onAdd(weight);
    setWeight("");
  };

  return (
    <div className="dog-section">
      <div className="dog-name" style={{ display: 'flex', alignItems: 'center', marginBottom: '15px' }}>
        {/* 강아지 이름에 맞춰서 public 폴더의 사진을 자동으로 불러옵니다 */}
        <img 
          src={name === "호두" ? "/hodu.png" : "/bori.png"} 
          alt={name} 
          style={{ 
            width: '35px', 
            height: '35px', 
            borderRadius: '50%', 
            objectFit: 'cover', 
            marginRight: '10px', 
            border: '2px solid #eed7a1' 
          }} 
        />
        {name}
      </div>

      <div style={{ 
        padding: '10px', 
        background: 'white', 
        borderRadius: '15px', 
        marginBottom: '20px',
        boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.05)' 
      }}>
        {/* 방금 만든 옵션(options)을 그래프에 적용합니다 */}
        <Line data={chartData} options={options} />
      </div>

      <div className="input-group">
        <input 
          type="number" 
          placeholder="kg" 
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
        <button onClick={handleSubmit}>기록</button>
      </div>

      <div className="history">
        {records.map((r) => (
          <div key={r.id} className="history-item">
            <span>📅 {r.date} <b>{r.weight}kg</b></span>
            <button 
              className="delete-btn" 
              onClick={() => onDelete(r.id)}
              style={{ background: 'none', color: '#ff8e8e', padding: 0, border: 'none', cursor: 'pointer', fontSize: '0.8rem' }}
            >
              ❌
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default DogCard;