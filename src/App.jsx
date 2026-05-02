import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [view, setView] = useState('year');
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  // 1. 저장소(LocalStorage)에서 데이터 불러오기, 없으면 빈 객체{}로 시작
  const [allData, setAllData] = useState(() => {
    const saved = localStorage.getItem('my-planner-data');
    return saved ? JSON.parse(saved) : {};
  });

  // 2. 데이터가 바뀔 때마다 자동으로 저장소에 보관하기
  useEffect(() => {
    localStorage.setItem('my-planner-data', JSON.stringify(allData));
  }, [allData]);

  const months = Array.from({ length: 12 }, (_, i) => i + 1);

  // 날짜별 고유 키 만들기 (예: "5-2" => 5월 2일)
  const dataKey = `${selectedMonth}-${selectedDate}`;

  // 입력값이 바뀔 때 호출되는 함수
  const handleInputChange = (field, value) => {
    setAllData({
      ...allData,
      [dataKey]: {
        ...allData[dataKey],
        [field]: value
      }
    });
  };

  const getRows = (daysCount) => {
    const days = Array.from({ length: daysCount }, (_, i) => i + 1);
    const rows = [];
    while (days.length) rows.push(days.splice(0, 7));
    return rows;
  };

  // 1. 연간 뷰 (Year View)
  if (view === 'year') {
    return (
      <div className="planner-container">
        <h1 className="year-title">2026</h1>
        <div className="month-grid">
          {months.map(m => (
            <div key={m} className="month-card" onClick={() => { setSelectedMonth(m); setView('month'); }}>
              <h3>{m}월</h3>
              <div className="mini-calendar">
                {getRows(31).map((week, i) => (
                  <div key={i} className="mini-week">
                    {week.map(d => {
                      // 해당 날짜에 기록이 있으면 점 색깔을 파란색으로!
                      const hasData = allData[`${m}-${d}`]?.todo;
                      return <div key={d} className={`mini-dot ${hasData ? 'has-data' : ''}`}></div>
                    })}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 2. 월간 뷰 (Month View)
  if (view === 'month') {
    return (
      <div className="planner-container">
        <button className="back-btn" onClick={() => setView('year')}>← 2026년 전체보기</button>
        <div className="month-layout">
          <div className="month-side">
            <h1>{selectedMonth}</h1>
            <p>MONTH</p>
          </div>
          <div className="calendar-board">
            <div className="weekday-header">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => <span key={d}>{d}</span>)}
            </div>
            {getRows(31).map((week, i) => (
              <div key={i} className="calendar-week">
                {week.map(d => (
                  <div key={d} className="calendar-day" onClick={() => { setSelectedDate(d); setView('day'); }}>
                    {d}
                    {/* 데이터가 있으면 작은 표시 */}
                    {allData[`${selectedMonth}-${d}`]?.todo && <div className="data-badge"></div>}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 3. 일간 페이지 (Day View)
  const currentData = allData[dataKey] || { todo: '', happy: '', inspiration: '' };

  return (
    <div className="planner-container">
      <button className="back-btn" onClick={() => setView('month')}>← {selectedMonth}월 달력</button>
      <h2 className="date-title">{selectedMonth}월 {selectedDate}일의 기록</h2>
      <div className="input-group">
        <label>✅ 오늘의 할 일</label>
        <input 
          type="text" 
          value={currentData.todo} 
          onChange={(e) => handleInputChange('todo', e.target.value)}
          placeholder="무엇을 할까요?" 
        />
      </div>
      <div className="input-group">
        <label>😊 행복했던 일</label>
        <input 
          type="text" 
          value={currentData.happy}
          onChange={(e) => handleInputChange('happy', e.target.value)}
          placeholder="어떤 기분이었나요?" 
        />
      </div>
      <div className="input-group">
        <label>💡 오늘의 영감</label>
        <textarea 
          value={currentData.inspiration}
          onChange={(e) => handleInputChange('inspiration', e.target.value)}
          placeholder="떠오르는 생각을 적어보세요"
        ></textarea>
      </div>
    </div>
  );
}


export default App;