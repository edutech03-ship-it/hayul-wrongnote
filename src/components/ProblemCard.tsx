'use client';

import { useState } from 'react';
import { Problem } from '@/types';

interface ProblemCardProps {
  problem: Problem;
  index: number;
}

export default function ProblemCard({ problem, index }: ProblemCardProps) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const optionLabel = ['①', '②', '③', '④', '⑤'];

  return (
    <div className="rounded-2xl p-6 space-y-4 transition-colors"
      style={{ background: 'rgba(255,255,255,0.05)', border: '1.5px solid rgba(147,197,253,0.15)' }}>
      {/* Question */}
      <div className="flex items-start gap-3">
        <span
          className="text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm flex-shrink-0 mt-0.5"
          style={{ background: 'linear-gradient(135deg, #1D4ED8, #7C3AED)', border: '1px solid rgba(251,191,36,0.3)' }}
        >
          {index}
        </span>
        <p className="font-medium leading-relaxed" style={{ color: '#E2E8F0' }}>{problem.question}</p>
      </div>

      {/* Options */}
      <div className="space-y-2 ml-11">
        {problem.options.map((option, idx) => {
          const num = idx + 1;
          const isSelected = selectedOption === num;
          const isCorrect = num === problem.answer;

          let bg = 'rgba(255,255,255,0.04)';
          let borderColor = 'rgba(147,197,253,0.15)';
          let textColor = '#94A3B8';

          if (showAnswer) {
            if (isCorrect) { bg = 'rgba(34,197,94,0.15)'; borderColor = 'rgba(34,197,94,0.5)'; textColor = '#86EFAC'; }
            else if (isSelected) { bg = 'rgba(239,68,68,0.15)'; borderColor = 'rgba(239,68,68,0.4)'; textColor = '#FCA5A5'; }
          } else if (isSelected) {
            bg = 'rgba(29,78,216,0.2)'; borderColor = 'rgba(147,197,253,0.5)'; textColor = '#93C5FD';
          }

          return (
            <button
              key={idx}
              onClick={() => !showAnswer && setSelectedOption(num)}
              className="w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-200"
              style={{ background: bg, borderColor, color: textColor }}
            >
              {option}
              {showAnswer && isCorrect && <span className="ml-2" style={{ color: '#4ADE80' }}>✓</span>}
            </button>
          );
        })}
      </div>

      {/* Answer Toggle */}
      <div className="ml-11">
        <button
          onClick={() => setShowAnswer(!showAnswer)}
          className="text-sm px-5 py-2 rounded-full font-medium transition-all hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #1D4ED8, #7C3AED)',
            color: 'white',
            border: '1px solid rgba(251,191,36,0.3)',
          }}
        >
          {showAnswer ? '정답 숨기기 🙈' : '정답 확인하기 ✨'}
        </button>

        {showAnswer && (
          <div className="mt-3 p-4 rounded-xl border"
            style={{ background: 'rgba(29,78,216,0.15)', borderColor: 'rgba(147,197,253,0.25)' }}>
            <p className="font-bold mb-1" style={{ color: '#FBBF24' }}>
              정답: {optionLabel[problem.answer - 1]}번
            </p>
            <p className="text-sm leading-relaxed" style={{ color: '#CBD5E1' }}>{problem.explanation}</p>
          </div>
        )}
      </div>
    </div>
  );
}
