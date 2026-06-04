'use client';

import { useState } from 'react';
import { FillInBlank } from '@/types';

interface FillInBlankSectionProps {
  fillInBlanks: FillInBlank[];
}

export default function FillInBlankSection({ fillInBlanks }: FillInBlankSectionProps) {
  const [answers, setAnswers] = useState<string[]>(new Array(fillInBlanks.length).fill(''));
  const [checked, setChecked] = useState(false);

  const score = fillInBlanks.filter((q, i) => q.answer.trim() === answers[i].trim()).length;

  const handleReset = () => {
    setAnswers(new Array(fillInBlanks.length).fill(''));
    setChecked(false);
  };

  return (
    <div className="prince-card p-6 md:p-8">
      <h2 className="text-2xl font-black mb-6 flex items-center gap-2 gradient-text">
        ✏️ 빈칸 뚫기 문제
        <span className="text-base font-medium" style={{ color: '#93C5FD' }}>(10개)</span>
      </h2>

      {/* Score Banner */}
      {checked && (
        <div className="mb-6 p-5 rounded-2xl text-center border"
          style={{ background: 'rgba(29,78,216,0.2)', borderColor: 'rgba(251,191,36,0.3)' }}>
          <p className="text-3xl font-black gradient-text">{score} / {fillInBlanks.length} 🎉</p>
          <p className="mt-1 font-medium" style={{ color: '#93C5FD' }}>
            {score === fillInBlanks.length
              ? '완벽해요! 진정한 왕자! 👑'
              : score >= fillInBlanks.length * 0.7
              ? '잘 했어요! 조금만 더! ⚔️'
              : '다시 도전해봐요! 화이팅! 🛡️'}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {fillInBlanks.map((item, idx) => {
          const isCorrect = checked && answers[idx].trim() === item.answer.trim();
          const isWrong = checked && answers[idx].trim() !== item.answer.trim();

          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border transition-all"
              style={{
                background: isCorrect
                  ? 'rgba(34,197,94,0.1)'
                  : isWrong
                  ? 'rgba(239,68,68,0.1)'
                  : 'rgba(255,255,255,0.04)',
                borderColor: isCorrect
                  ? 'rgba(34,197,94,0.4)'
                  : isWrong
                  ? 'rgba(239,68,68,0.35)'
                  : 'rgba(147,197,253,0.15)',
              }}
            >
              <div className="flex items-start gap-3 mb-3">
                <span
                  className="text-white rounded-full w-7 h-7 flex items-center justify-center font-bold text-sm flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #1D4ED8, #7C3AED)' }}
                >
                  {idx + 1}
                </span>
                <p className="font-medium leading-relaxed text-sm" style={{ color: '#CBD5E1' }}>
                  {item.sentence}
                </p>
              </div>

              <div className="flex flex-wrap gap-3 items-center ml-10">
                <input
                  type="text"
                  value={answers[idx]}
                  onChange={(e) => {
                    const next = [...answers];
                    next[idx] = e.target.value;
                    setAnswers(next);
                  }}
                  disabled={checked}
                  placeholder="정답 입력"
                  className="px-4 py-2 rounded-xl text-sm min-w-32 focus:outline-none"
                  style={{
                    background: 'rgba(255,255,255,0.08)',
                    border: '1.5px solid rgba(147,197,253,0.3)',
                    color: '#E2E8F0',
                  }}
                />
                {item.hint && !checked && (
                  <span className="text-xs italic px-3 py-1 rounded-full border"
                    style={{ color: '#C4B5FD', background: 'rgba(124,58,237,0.15)', borderColor: 'rgba(196,181,253,0.2)' }}>
                    힌트: {item.hint}
                  </span>
                )}
                {isCorrect && <span className="font-bold" style={{ color: '#4ADE80' }}>✓ 정답!</span>}
                {isWrong && (
                  <span className="font-semibold text-sm" style={{ color: '#FCA5A5' }}>
                    정답: <strong>{item.answer}</strong>
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-3 mt-8 justify-center">
        {!checked ? (
          <button onClick={() => setChecked(true)} className="prince-btn text-lg">
            채점하기 ⚔️
          </button>
        ) : (
          <button
            onClick={handleReset}
            className="px-8 py-3 rounded-full font-bold transition-all hover:scale-105"
            style={{ background: 'rgba(100,116,139,0.3)', color: '#CBD5E1', border: '1px solid rgba(148,163,184,0.3)' }}
          >
            다시 풀기 🔄
          </button>
        )}
      </div>
    </div>
  );
}
