interface Balloon { x: number; y: number; size: number; tone: 'gold' | 'pearl' | 'night'; delay: number }

const balloons: Balloon[] = [
  { x: 92, y: 150, size: 62, tone: 'night', delay: -1.2 },
  { x: 176, y: 84, size: 66, tone: 'gold', delay: 0 },
  { x: 424, y: 92, size: 64, tone: 'pearl', delay: -2.4 },
  { x: 506, y: 168, size: 60, tone: 'gold', delay: -3.4 },
  { x: 58, y: 292, size: 50, tone: 'pearl', delay: -4 },
  { x: 548, y: 312, size: 48, tone: 'night', delay: -0.6 },
]

const candles = [228, 300, 372]

const BalloonShape = ({ x, y, size, tone, delay }: Balloon) => (
  <g className="balloon" style={{ animationDelay: `${delay}s` }}>
    <path d={`M${x} ${y + size * 1.22} C${x - 14} ${y + 170} ${x + 22} ${y + 230} ${300 + (x - 300) * 0.55} 520`} fill="none" stroke="#c6a15b" strokeOpacity="0.45" strokeWidth="1.5" />
    <path d={`M${x} ${y + size * 1.12}l-7 11h14z`} fill={`url(#balloon-${tone})`} />
    <ellipse cx={x} cy={y} rx={size} ry={size * 1.16} fill={`url(#balloon-${tone})`} />
    <ellipse cx={x - size * 0.36} cy={y - size * 0.5} rx={size * 0.15} ry={size * 0.28} transform={`rotate(28 ${x - size * 0.36} ${y - size * 0.5})`} fill="#fff" fillOpacity={tone === 'night' ? 0.35 : 0.65} />
  </g>
)

const Candle = ({ x, lit }: { x: number; lit: boolean }) => (
  <g>
    <rect x={x - 7} y="236" width="14" height="74" rx="3" fill="url(#candle)" />
    <path d={`M${x} 236v-9`} stroke="#8f6a2a" strokeWidth="2.5" strokeLinecap="round" />
    {lit
      ? <g className="flame">
          <circle cx={x} cy="206" r="40" fill="url(#glow)" />
          <path d={`M${x} 176c13 17 15 27 15 35a15 16 0 0 1-30 0c0-8 2-18 15-35z`} fill="#f3b94c" />
          <path d={`M${x} 197c6 8 7 13 7 17a7 8 0 0 1-14 0c0-4 1-9 7-17z`} fill="#fff6dd" />
        </g>
      : <path className="smoke" d={`M${x} 222c-9-13 9-21 0-36s7-20 0-32`} fill="none" stroke="#aea595" strokeWidth="3" strokeLinecap="round" />}
  </g>
)

const drips = 'M160 312h280v22c0 16-20 16-20 0s-20-10-20 8c0 22-24 22-24 0 0-16-22-14-22 2 0 14-20 14-20 0 0-20-24-18-24 4 0 24-24 24-24 0 0-16-22-16-22-2 0 14-20 14-20 0 0-18-24-14-24 0 0 24-24 20-24-2 0-14-16-12-16-2 0 12-20 10-20-8z'

export const BirthdayCake = ({ lit }: { lit: boolean }) => (
  <svg viewBox="0 0 600 600" aria-hidden="true" className="h-auto w-full overflow-visible">
    <defs>
      <radialGradient id="balloon-gold" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#fbe3a6" /><stop offset="0.45" stopColor="#c6a15b" /><stop offset="1" stopColor="#6d4e1c" /></radialGradient>
      <radialGradient id="balloon-pearl" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#fffdf8" /><stop offset="0.5" stopColor="#e8dcc4" /><stop offset="1" stopColor="#9c8c6c" /></radialGradient>
      <radialGradient id="balloon-night" cx="35%" cy="28%" r="80%"><stop offset="0" stopColor="#5a5348" /><stop offset="0.45" stopColor="#26231e" /><stop offset="1" stopColor="#100f0d" /></radialGradient>
      <radialGradient id="glow"><stop offset="0" stopColor="#ffd98a" stopOpacity="0.6" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
      <linearGradient id="candle" x1="0" x2="0" y1="0" y2="0.24" spreadMethod="repeat"><stop offset="0.5" stopColor="#f7f2e9" /><stop offset="0.5" stopColor="#c6a15b" /></linearGradient>
      <linearGradient id="tier"><stop offset="0" stopColor="#191713" /><stop offset="0.32" stopColor="#3d372d" /><stop offset="1" stopColor="#12110f" /></linearGradient>
      <linearGradient id="foil"><stop offset="0" stopColor="#8f6a2a" /><stop offset="0.35" stopColor="#f6dc9c" /><stop offset="0.7" stopColor="#c6a15b" /><stop offset="1" stopColor="#7a5820" /></linearGradient>
    </defs>
    {balloons.map((balloon) => <BalloonShape key={`${balloon.x}`} {...balloon} />)}
    <ellipse cx="300" cy="562" rx="246" ry="20" fill="#000" fillOpacity="0.7" />
    <rect x="96" y="544" width="408" height="14" rx="7" fill="url(#foil)" />
    <rect x="112" y="424" width="376" height="120" rx="8" fill="url(#tier)" />
    <rect x="112" y="526" width="376" height="18" fill="url(#foil)" />
    {Array.from({ length: 19 }, (_, index) => <circle key={index} cx={120 + index * 20} cy="426" r="10" fill="#e8dcc4" />)}
    {candles.map((x) => <Candle key={x} x={x} lit={lit} />)}
    <rect x="160" y="308" width="280" height="110" rx="8" fill="url(#tier)" />
    <path d={drips} fill="url(#foil)" />
    <rect x="156" y="304" width="288" height="14" rx="7" fill="url(#foil)" />
    {[150, 200, 250, 300, 350, 400, 450].map((x) => <path key={x} d={`M${x} 466l4 12 12 4-12 4-4 12-4-12-12-4 12-4z`} fill="#e8c67c" />)}
  </svg>
)
