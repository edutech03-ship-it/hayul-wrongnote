export default function Header() {
  return (
    <header className="text-center py-10 mb-2">
      <div className="float-animation inline-block">
        <span className="text-7xl">⚔️</span>
      </div>
      <h1 className="text-4xl md:text-5xl font-black mt-3 gradient-text tracking-tight">
        하율이의 오답노트
      </h1>
      <p className="mt-3 text-lg font-medium" style={{ color: '#93C5FD' }}>
        ✨ 문제 사진을 업로드하면 AI가 유사 문제를 만들어드려요! ✨
      </p>
      <div className="flex justify-center gap-3 mt-3">
        {['🛡️', '⭐', '👑', '⭐', '🛡️'].map((emoji, i) => (
          <span
            key={i}
            className="sparkle-animation text-2xl"
            style={{ animationDelay: `${i * 0.3}s` }}
          >
            {emoji}
          </span>
        ))}
      </div>
    </header>
  );
}
