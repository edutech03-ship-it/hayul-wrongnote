import { Analysis } from '@/types';

interface ConceptCardProps {
  analysis: Analysis;
  conceptSummary: string;
}

const difficultyStyle: Record<string, string> = {
  '상': 'background:rgba(239,68,68,0.15);color:#FCA5A5;border-color:rgba(239,68,68,0.3)',
  '중': 'background:rgba(251,191,36,0.15);color:#FCD34D;border-color:rgba(251,191,36,0.3)',
  '하': 'background:rgba(34,197,94,0.15);color:#86EFAC;border-color:rgba(34,197,94,0.3)',
};

export default function ConceptCard({ analysis, conceptSummary }: ConceptCardProps) {
  return (
    <div className="prince-card p-6 md:p-8">
      <h2 className="text-2xl font-black mb-6 flex items-center gap-2 gradient-text">
        🛡️ 문제 분석 & 개념 요약
      </h2>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-6">
        <span className="px-4 py-1.5 rounded-full font-semibold border text-sm"
          style={{ background: 'rgba(29,78,216,0.2)', color: '#93C5FD', borderColor: 'rgba(147,197,253,0.3)' }}>
          📌 {analysis.topic}
        </span>
        <span className="px-4 py-1.5 rounded-full font-semibold border text-sm"
          style={{ background: 'rgba(124,58,237,0.2)', color: '#C4B5FD', borderColor: 'rgba(196,181,253,0.3)' }}>
          📚 {analysis.unit}
        </span>
        <span
          className="px-4 py-1.5 rounded-full font-semibold border text-sm"
          style={{ ...(Object.fromEntries((difficultyStyle[analysis.difficulty] ?? 'background:rgba(100,116,139,0.2);color:#94A3B8;border-color:rgba(148,163,184,0.3)').split(';').map(s => s.split(':')))) }}
        >
          난이도: {analysis.difficulty}
        </span>
        <span className="px-4 py-1.5 rounded-full font-semibold border text-sm"
          style={{ background: 'rgba(6,182,212,0.15)', color: '#67E8F9', borderColor: 'rgba(103,232,249,0.3)' }}>
          {analysis.problemType}
        </span>
      </div>

      {/* Key Concepts */}
      <div className="mb-6">
        <h3 className="font-bold mb-3 text-lg" style={{ color: '#FBBF24' }}>💡 핵심 개념</h3>
        <div className="flex flex-wrap gap-2">
          {analysis.concepts.map((concept, idx) => (
            <span
              key={idx}
              className="px-3 py-1.5 rounded-full text-sm font-medium border"
              style={{
                background: 'rgba(29,78,216,0.15)',
                color: '#93C5FD',
                borderColor: 'rgba(147,197,253,0.25)',
              }}
            >
              ✦ {concept}
            </span>
          ))}
        </div>
      </div>

      {/* Description */}
      {analysis.description && (
        <div className="mb-6 p-4 rounded-2xl border"
          style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(147,197,253,0.15)' }}>
          <p className="leading-relaxed text-sm" style={{ color: '#CBD5E1' }}>{analysis.description}</p>
        </div>
      )}

      {/* Concept Summary */}
      <div className="rounded-2xl p-6 border"
        style={{ background: 'rgba(29,78,216,0.1)', borderColor: 'rgba(147,197,253,0.2)' }}>
        <h3 className="font-bold mb-4 text-lg" style={{ color: '#FBBF24' }}>📖 단원 핵심 개념 요약</h3>
        <div className="whitespace-pre-wrap leading-relaxed text-sm md:text-base" style={{ color: '#CBD5E1' }}>
          {conceptSummary}
        </div>
      </div>
    </div>
  );
}
