'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import ImageUpload from '@/components/ImageUpload';
import SubjectSelector from '@/components/SubjectSelector';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import ConceptCard from '@/components/ConceptCard';
import ProblemCard from '@/components/ProblemCard';
import FillInBlankSection from '@/components/FillInBlankSection';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Subject, ProcessResult } from '@/types';

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [subject, setSubject] = useState<Subject>('국어');
  const [count, setCount] = useState<number>(5);
  const [result, setResult] = useState<ProcessResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!image) {
      setError('📸 문제 사진을 먼저 업로드해주세요!');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch('/api/process', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, subject, count }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error ?? '문제 생성에 실패했어요');
      }

      const data: ProcessResult = await res.json();
      setResult(data);

      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : '오류가 발생했어요. 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen py-6 px-4">
      <div className="max-w-3xl mx-auto">
        <Header />

        <div className="space-y-5">
          {/* Upload */}
          <section className="prince-card p-6">
            <h2 className="text-xl font-black mb-4 gradient-text">📸 문제 사진 업로드</h2>
            <ImageUpload onImageUpload={setImage} currentImage={image} />
          </section>

          {/* Subject */}
          <section className="prince-card p-6">
            <h2 className="text-xl font-black mb-4 gradient-text">📚 과목 선택</h2>
            <SubjectSelector selected={subject} onSelect={setSubject} />
          </section>

          {/* Count */}
          <section className="prince-card p-6">
            <h2 className="text-xl font-black mb-4 gradient-text">🔢 문제 개수 선택</h2>
            <ProblemCountSelector selected={count} onSelect={setCount} />
          </section>

          {/* Error */}
          {error && (
            <div className="rounded-2xl p-4 text-center font-medium border"
              style={{ background: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.3)', color: '#FCA5A5' }}>
              {error}
            </div>
          )}

          {/* Generate Button */}
          <div className="text-center py-2">
            <button
              onClick={handleGenerate}
              disabled={loading || !image}
              className="prince-btn text-xl px-14 py-4 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? '⚔️ 문제를 만드는 중...' : '⚔️ 문제 생성하기 ⚔️'}
            </button>
            {!image && (
              <p className="text-sm mt-2" style={{ color: '#6B7280' }}>사진을 먼저 업로드해야 해요 📸</p>
            )}
          </div>

          {/* Loading */}
          {loading && <LoadingSpinner />}

          {/* Results */}
          {result && !loading && (
            <div id="results" className="space-y-5">
              <div className="text-center py-4">
                <p className="text-2xl font-black gradient-text">
                  🎉 문제가 완성되었어요! 🎉
                </p>
              </div>

              <ConceptCard analysis={result.analysis} conceptSummary={result.conceptSummary} />

              <section className="prince-card p-6 md:p-8">
                <h2 className="text-2xl font-black mb-6 gradient-text">
                  📝 유사 문제
                  <span className="text-base font-medium ml-2" style={{ color: '#93C5FD' }}>
                    ({result.problems.length}개)
                  </span>
                </h2>
                <div className="space-y-4">
                  {result.problems.map((problem, idx) => (
                    <ProblemCard key={idx} problem={problem} index={idx + 1} />
                  ))}
                </div>
              </section>

              <FillInBlankSection fillInBlanks={result.fillInBlanks} />

              <div className="text-center py-6">
                <button
                  onClick={() => {
                    setResult(null);
                    setImage(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-8 py-3 rounded-full font-bold transition-all hover:scale-105"
                  style={{
                    background: 'linear-gradient(135deg, #1D4ED8, #7C3AED)',
                    color: 'white',
                    border: '1px solid rgba(251,191,36,0.4)',
                  }}
                >
                  ⚔️ 새 문제 업로드하기
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
