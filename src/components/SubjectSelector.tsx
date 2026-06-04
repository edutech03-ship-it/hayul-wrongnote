'use client';

import { Subject } from '@/types';

interface SubjectSelectorProps {
  selected: Subject;
  onSelect: (subject: Subject) => void;
}

const subjects: { name: Subject; emoji: string; gradient: string }[] = [
  { name: '국어', emoji: '📖', gradient: 'from-blue-600 to-blue-800' },
  { name: '영어', emoji: '🌍', gradient: 'from-indigo-500 to-indigo-700' },
  { name: '수학', emoji: '📐', gradient: 'from-violet-600 to-purple-800' },
  { name: '과학', emoji: '🔬', gradient: 'from-cyan-600 to-teal-700' },
  { name: '역사', emoji: '🏛️', gradient: 'from-amber-500 to-orange-600' },
];

export default function SubjectSelector({ selected, onSelect }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {subjects.map(({ name, emoji, gradient }) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 ${
            selected === name
              ? `bg-gradient-to-r ${gradient} text-white shadow-lg scale-110 border border-amber-400/40`
              : 'text-blue-200 hover:scale-105 hover:text-white'
          }`}
          style={
            selected !== name
              ? { background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(147,197,253,0.25)' }
              : {}
          }
        >
          {emoji} {name}
        </button>
      ))}
    </div>
  );
}
