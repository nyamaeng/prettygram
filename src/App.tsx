// src/App.tsx
import React, { useState } from 'react';
import './style.css';

const emotions = [
  { name: '울컥중', color: '#CB3F49' },
  { name: '몽글중', color: '#FFD1DC' },
  { name: '혼자서 자기 생각중', color: '#F9BAD4' },
  { name: '사랑중', color: '#FFAB91' },
  { name: '터지기 직전', color: '#FF5722' },
  { name: '눈물중', color: '#2979FF' }
];

export default function App() {
  const [selectedEmotion, setSelectedEmotion] = useState(emotions[0]);
  const [intensity, setIntensity] = useState(50);
  const [note, setNote] = useState('');

  const handleRecord = () => {
    console.log('[기록]', {
      감정: selectedEmotion.name,
      세기: intensity,
      메모: note
    });
  };

  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold text-center">💗 지금의 감정 기록하기</h1>

      <div className="flex flex-wrap gap-2 justify-center">
        {emotions.map((e) => (
          <button
            key={e.name}
            onClick={() => setSelectedEmotion(e)}
            className={`px-4 py-2 rounded-xl text-white ${
              selectedEmotion.name === e.name ? 'ring-2 ring-white' : ''
            }`}
            style={{ backgroundColor: e.color }}
          >
            {e.name}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <label>💫 세기: {intensity}</label>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={intensity}
          onChange={(e) => setIntensity(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="space-y-2">
        <label>📝 메모</label>
        <textarea
          className="w-full p-2 border rounded-md"
          placeholder="지금 이 감정을 짧게 남겨보자!"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <button
        onClick={handleRecord}
        className="w-full bg-black text-white py-2 rounded-lg"
      >
        ✨ 감정 기록하기
      </button>
    </div>
  );
}
