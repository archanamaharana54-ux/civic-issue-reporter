import { CircleCheck, Clock } from "lucide-react";

function PotholeThumb() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="fcSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7a98b" />
          <stop offset="1" stopColor="#f5d0b5" />
        </linearGradient>
      </defs>
      <rect width="120" height="90" fill="url(#fcSky)" />
      <rect y="38" width="120" height="52" fill="#6b6f78" />
      <ellipse cx="60" cy="64" rx="34" ry="16" fill="#3a2e38" />
      <ellipse cx="60" cy="64" rx="37" ry="19" fill="none" stroke="#b8a9a0" strokeWidth="3" />
      <path d="M22 56 L8 46 M98 58 L114 48 M26 78 L12 88 M96 78 L110 88" stroke="#4a4f55" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

function MiniMap() {
  return (
    <svg viewBox="0 0 160 110" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="fcPin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f472b6" />
          <stop offset="1" stopColor="#a855f7" />
        </linearGradient>
      </defs>
      <rect width="160" height="110" fill="#1d3fa8" opacity="0.45" />
      <g stroke="#67e8f9" strokeWidth="1.2" opacity="0.55" fill="none">
        <path d="M0 30 L160 12 M0 62 L160 48 M0 92 L160 80" />
        <path d="M30 0 L48 110 M72 0 L86 110 M118 0 L130 110" />
        <path d="M0 8 L100 110" />
      </g>
      <g transform="translate(82 52)">
        <path
          d="M0 -26 C-14 -26 -20 -14 -20 -6 C-20 8 0 26 0 26 C0 26 20 8 20 -6 C20 -14 14 -26 0 -26 Z"
          fill="url(#fcPin)"
        />
        <circle cy="-8" r="7" fill="#fff" />
        <circle cy="-8" r="3.5" fill="#7c3aed" />
      </g>
    </svg>
  );
}

export default function FloatingIssueCard() {
  return (
    <div className="animate-float relative">
      <div className="absolute -top-6 right-6 z-10 flex items-center gap-2 rounded-xl border border-cyan-300/50 bg-[#0b1550]/85 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_25px_rgba(34,211,238,0.35)] backdrop-blur">
        <CircleCheck className="h-5 w-5 text-green-400" />
        Issue Reported
      </div>

      <div className="rounded-2xl border border-cyan-300/60 bg-[#101a6b]/60 p-4 shadow-[0_0_45px_rgba(59,130,246,0.45)] backdrop-blur">
        <div className="mb-3 h-1.5 w-24 rounded bg-cyan-300/60" />
        <div className="grid grid-cols-5 gap-3">
          <div className="col-span-3 overflow-hidden rounded-lg border border-cyan-300/40">
            <MiniMap />
          </div>
          <div className="col-span-2 overflow-hidden rounded-lg border border-white/60">
            <PotholeThumb />
          </div>
        </div>
      </div>

      <div className="absolute -bottom-6 right-8 z-10 flex items-center gap-2 rounded-xl border border-cyan-300/50 bg-[#0b1550]/85 px-4 py-2 text-sm font-semibold text-white shadow-[0_0_25px_rgba(34,211,238,0.35)] backdrop-blur">
        <Clock className="h-5 w-5 text-cyan-300" />
        In Progress
      </div>
    </div>
  );
}