export default function CivicAILogo({ size = 44 }) {
  return (
    <div className="flex items-center gap-3">
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
        <defs>
          <linearGradient id="caiBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22d3ee" />
            <stop offset="1" stopColor="#6366f1" />
          </linearGradient>
          <linearGradient id="caiGreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#86efac" />
            <stop offset="1" stopColor="#16a34a" />
          </linearGradient>
        </defs>
        <rect x="6" y="16" width="10" height="24" rx="2" fill="url(#caiBlue)" />
        <rect x="18" y="6" width="12" height="34" rx="2" fill="url(#caiBlue)" />
        <rect x="32" y="20" width="9" height="20" rx="2" fill="url(#caiBlue)" opacity="0.8" />
        {[10, 18, 26].map((y) => (
          <rect key={y} x="22" y={y} width="4" height="3" rx="1" fill="#e0f2fe" opacity="0.9" />
        ))}
        <path d="M14 45 C20 35 34 35 45 30 C43 41 31 47 14 45 Z" fill="url(#caiGreen)" />
      </svg>
      <span className="text-xl font-bold tracking-tight text-white">Civic AI</span>
    </div>
  );
}