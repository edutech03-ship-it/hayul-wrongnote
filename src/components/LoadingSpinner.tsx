export default function LoadingSpinner() {
  return (
    <div className="text-center py-16">
      <div className="inline-block relative">
        <div
          className="w-24 h-24 rounded-full animate-spin mx-auto"
          style={{
            border: '4px solid rgba(147,197,253,0.15)',
            borderTopColor: '#FBBF24',
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl animate-bounce">⚔️</span>
        </div>
      </div>
      <p className="font-bold mt-6 text-xl" style={{ color: '#FBBF24' }}>
        AI가 문제를 열심히 만들고 있어요...
      </p>
      <p className="mt-2" style={{ color: '#93C5FD' }}>잠시만 기다려주세요 🛡️</p>
    </div>
  );
}
