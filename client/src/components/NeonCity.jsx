const GROUND = 470;

const BACK = [
  { x: 10, w: 56, h: 200 },
  { x: 70, w: 44, h: 150 },
  { x: 120, w: 60, h: 250 },
  { x: 190, w: 48, h: 190 },
  { x: 250, w: 62, h: 300 },
  { x: 322, w: 50, h: 220 },
  { x: 380, w: 66, h: 340 },
  { x: 456, w: 52, h: 260 },
  { x: 518, w: 70, h: 380 },
  { x: 598, w: 54, h: 290 },
  { x: 662, w: 64, h: 330 },
  { x: 736, w: 56, h: 250 },
];

const FRONT = [
  { x: 40, w: 58, h: 130 },
  { x: 150, w: 70, h: 170 },
  { x: 290, w: 64, h: 210 },
  { x: 420, w: 72, h: 250 },
  { x: 560, w: 66, h: 220 },
  { x: 690, w: 70, h: 190 },
];

const WINDOW_COLORS = ["#f9a8d4", "#fde68a", "#67e8f9", "#c4b5fd", "#fdba74"];
const TREES = [90, 210, 340, 480, 620, 745];
const PILLARS = [130, 310, 490, 670];

function Windows({ b, bright }) {
  const cols = Math.max(Math.floor((b.w - 10) / 11), 1);
  const rows = Math.max(Math.floor((b.h - 14) / 16), 1);
  const out = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Kuch windows band rakhte hain taaki natural dikhe (har baar same pattern)
      if ((r * 7 + c * 13 + b.x) % 11 < 4) continue;
      out.push(
        <rect
          key={`${r}-${c}`}
          x={b.x + 6 + c * 11}
          y={GROUND - b.h + 8 + r * 16}
          width="6"
          height="8"
          rx="1"
          fill={WINDOW_COLORS[(r + c + b.x) % WINDOW_COLORS.length]}
          opacity={bright ? 0.95 : 0.5}
        />
      );
    }
  }
  return <g>{out}</g>;
}

export default function NeonCity({ className = "", style }) {
  return (
    <svg
      viewBox="0 0 800 520"
      preserveAspectRatio="xMidYMax slice"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ncBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5b46c8" />
          <stop offset="1" stopColor="#1b1560" />
        </linearGradient>
        <linearGradient id="ncFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b5bdb" />
          <stop offset="1" stopColor="#1a1a6e" />
        </linearGradient>
        <linearGradient id="ncBridge" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6d28d9" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
        <radialGradient id="ncLamp">
          <stop offset="0" stopColor="#fbbf24" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fbbf24" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* peeche ki buildings */}
      {BACK.map((b) => (
        <g key={`back-${b.x}`}>
          <rect x={b.x} y={GROUND - b.h} width={b.w} height={b.h} fill="url(#ncBack)" />
          <Windows b={b} bright={false} />
        </g>
      ))}

      {/* aage ki buildings */}
      {FRONT.map((b) => (
        <g key={`front-${b.x}`}>
          <rect x={b.x} y={GROUND - b.h} width={b.w} height={b.h} fill="url(#ncFront)" />
          <Windows b={b} bright />
        </g>
      ))}

      {/* overpass (curved pul) */}
      {PILLARS.map((x) => (
        <rect
          key={`pillar-${x}`}
          x={x}
          y={440 - x * 0.05}
          width="12"
          height="90"
          fill="#1e1b6e"
        />
      ))}
      <path d="M0 470 Q330 400 800 372 L800 402 Q330 432 0 504 Z" fill="url(#ncBridge)" />
      <path d="M0 470 Q330 400 800 372" fill="none" stroke="#a78bfa" strokeWidth="3" />

      {/* ped */}
      {TREES.map((x) => (
        <g key={`tree-${x}`}>
          <circle cx={x} cy="458" r="24" fill="#14532d" />
          <circle cx={x - 6} cy="452" r="14" fill="#0f766e" opacity="0.6" />
          <circle cx={x + 10} cy="462" r="12" fill="#166534" />
        </g>
      ))}

      {/* street lamp */}
      <circle cx="178" cy="352" r="26" fill="url(#ncLamp)" />
      <rect x="164" y="352" width="3" height="120" fill="#4338ca" />
      <rect x="164" y="350" width="16" height="3" fill="#4338ca" />
      <circle cx="180" cy="353" r="4" fill="#fde68a" />

      <rect x="0" y="498" width="800" height="22" fill="#0a0d3a" />
    </svg>
  );
}