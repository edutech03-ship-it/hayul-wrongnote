'use client';

interface ProblemCountSelectorProps {
  selected: number;
  onSelect: (count: number) => void;
}

const counts = [5, 10, 15, 20];

export default function ProblemCountSelector({ selected, onSelect }: ProblemCountSelectorProps) {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {counts.map((count) => (
        <button
          key={count}
          onClick={() => onSelect(count)}
          className={`w-24 h-24 rounded-full font-black text-xl transition-all duration-300 ${
            selected === count
              ? 'bg-gradient-to-br from-blue-600 to-violet-700 text-white shadow-lg scale-110 border border-amber-400/50'
              : 'text-blue-200 hover:scale-105 hover:text-white'
          }`}
          style={
            selected !== count
              ? { background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(147,197,253,0.25)' }
              : {}
          }
        >
          {count}개
        </button>
      ))}
    </div>
  );
}
